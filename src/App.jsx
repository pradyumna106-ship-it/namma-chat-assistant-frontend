import { useState } from 'react'
import { Search } from 'lucide-react'
import 'katex/dist/katex.min.css'
import 'highlight.js/styles/github-dark.css'
import { sessionValue, useChat, writeSession } from './hooks/use-chat.js'
import { ChatLayout } from './layouts/ChatLayout.jsx'
import { ChatHeader } from './components/ChatHeader.jsx'
import { ChatHistory } from './components/ChatHistory.jsx'
import { ChatInput } from './components/ChatInput.jsx'
import { ChatMessages } from './components/ChatMessages.jsx'
import { Sidebar } from './components/Sidebar.jsx'
import { WelcomeScreen } from './components/WelcomeScreen.jsx'
import { Modal } from './components/ui.jsx'
import { menuItem } from './components/styles.js'

export default function App() {
  const chat = useChat()
  const [draft, setDraft] = useState('')
  const [filter, setFilter] = useState('')
  const [model, setModel] = useState('standard')
  const [dark, setDark] = useState(() => sessionValue('dark', false))
  const [name, setName] = useState(() => sessionValue('name', 'Alex Morgan'))
  const [sidebarOpen, setSidebarOpen] = useState(true)
  const [drawer, setDrawer] = useState(false)
  const [modal, setModal] = useState(null)
  const [field, setField] = useState('')
  const [attachmentOpen, setAttachmentOpen] = useState(false)
  const closeSidebar = () => { if (window.matchMedia('(min-width: 1024px)').matches) setSidebarOpen(false); else setDrawer(false) }
  const openSidebar = () => { if (window.matchMedia('(min-width: 1024px)').matches) setSidebarOpen(true); else setDrawer(true) }
  const switchChat = id => { chat.setActiveId(id); setDraft(''); setDrawer(false) }
  const theme = () => { setDark(!dark); writeSession('dark', !dark) }

  async function copy(text) {
    try { await navigator.clipboard.writeText(text); chat.setNotice('Response copied.') }
    catch { chat.setNotice('Could not copy. You can still select and copy the text.') }
  }
  const actions = { copy, vote: chat.vote, regenerate: id => chat.regenerate(id, model), share: text => {
    if (!navigator.share) { void copy(text); return }
    void navigator.share({ title: 'Chatbox response', text }).catch(error => { if (error.name !== 'AbortError') void copy(text) })
  } }
  const composer = <ChatInput draft={draft} change={setDraft} send={() => { if (chat.send(draft, model)) setDraft('') }}
    generating={!!chat.active && chat.generating === chat.active.id} stop={chat.stop} blocked={chat.loading || chat.historyError || Boolean(chat.generating)}
    attach={() => setAttachmentOpen(true)}/>
  const sidebar = <Sidebar name={name} newChat={() => switchChat(null)} close={closeSidebar}
    settings={() => { setDrawer(false); setField(name); setModal({ type: 'settings' }) }} logout={() => { setDrawer(false); setModal({ type: 'logout' }) }}>
    <label className="mt-3 flex min-h-11 shrink-0 items-center gap-2.5 rounded-xl border border-line bg-panel px-3 text-muted focus-within:border-accent">
      <Search size={17} className="shrink-0"/><input aria-label="Search conversations" placeholder="Search conversations" type="search" value={filter} onChange={event => setFilter(event.target.value)}
        className="min-h-11 w-full min-w-0 rounded-sm text-sm text-ink placeholder:text-muted"/>
    </label>
    <div className="mt-6 min-h-0 flex-1 overflow-y-auto overflow-x-hidden">
      {chat.loading ? <p role="status" className="px-2.5 text-sm text-muted">Loading conversations…</p>
        : chat.historyError ? <div role="alert" className="px-2.5 text-sm text-muted">Could not load history. <button className="block min-h-11 font-bold text-accent" onClick={() => void chat.refresh()}>Retry</button></div>
        : <ChatHistory chats={chat.chats} current={chat.active?.id} filter={filter} generating={chat.generating} open={switchChat}
            rename={item => { setDrawer(false); setField(item.title); setModal({ type: 'rename', chat: item }) }}
            remove={item => { setDrawer(false); setModal({ type: 'delete', chat: item }) }}/>}
    </div>
  </Sidebar>
  return <div data-theme={dark ? 'dark' : 'light'} className="flex h-dvh overflow-hidden bg-canvas text-ink">
    <ChatLayout sidebar={sidebar} sidebarOpen={sidebarOpen} drawer={drawer} closeDrawer={() => setDrawer(false)}
      header={<ChatHeader model={model} selectModel={setModel} dark={dark} toggleTheme={theme} openSidebar={openSidebar} sidebarOpen={sidebarOpen}/>}>
      {chat.active ? <>
        <ChatMessages key={chat.active.id} chat={chat.active} streaming={chat.generatingMessage} busy={Boolean(chat.generating)} actions={actions}/>
        <div className="mx-auto w-full max-w-[804px] shrink-0 px-4 sm:px-8">{composer}</div>
      </> : <WelcomeScreen composer={composer} choose={prompt => { setDraft(prompt); document.querySelector('#chat-draft')?.focus() }}/>}
      <footer className="shrink-0 px-4 py-3 text-center text-sm text-muted">Chatbox can make mistakes. Check important information.</footer>
    </ChatLayout>
    <div role="status" className={chat.notice ? 'fixed bottom-5 left-1/2 z-40 w-max max-w-[90vw] -translate-x-1/2 rounded-xl bg-ink px-4 py-3 text-sm text-canvas shadow-lg' : 'sr-only'}>{chat.notice}</div>
    {attachmentOpen && <Modal title="Attach a file" close={() => setAttachmentOpen(false)}>
      <p className="text-sm leading-6 text-muted">File uploads aren’t connected yet. You can paste text directly into the message box.</p>
    </Modal>}
    {modal && <Modal title={{ settings: 'Settings', rename: 'Rename conversation', delete: 'Delete conversation?', logout: 'Log out of this workspace?' }[modal.type]} close={() => setModal(null)}>
      <form onSubmit={event => {
        event.preventDefault()
        if (modal.type === 'settings' && field.trim()) { setName(field.trim()); writeSession('name', field.trim()) }
        if (modal.type === 'rename' && modal.chat && field.trim()) chat.rename(modal.chat, field.trim())
        if (modal.type === 'delete' && modal.chat) void chat.deleteChat(modal.chat.id)
        if (modal.type === 'logout') { chat.stop(); switchChat(null); setName('Guest'); writeSession('name', 'Guest'); chat.setNotice('Local profile switched to Guest.') }
        setModal(null)
      }}>
        {(modal.type === 'settings' || modal.type === 'rename') && <label className="block text-sm font-bold">
          {modal.type === 'settings' ? 'Display name' : 'Conversation title'}
          <input autoFocus required maxLength={80} value={field} onChange={event => setField(event.target.value)} className="mt-2 block min-h-11 w-full rounded-lg border border-line bg-canvas px-3 font-normal"/>
        </label>}
        {modal.type === 'settings' && <div className="mt-3 flex items-center justify-between text-sm"><span>Dark theme</span><button type="button" aria-pressed={dark} className={`${menuItem} w-auto border border-line`} onClick={theme}>{dark ? 'On' : 'Off'}</button></div>}
        {modal.type === 'delete' && <p className="text-sm leading-6 text-muted">“{modal.chat?.title}” will be removed from your history.</p>}
        {modal.type === 'logout' && <p className="text-sm leading-6 text-muted">There’s no account connected to this preview. Logging out switches the local profile to Guest without removing conversation history.</p>}
        <div className="mt-5 flex justify-end gap-2">
          <button type="button" onClick={() => setModal(null)} className={`${menuItem} w-auto`}>Cancel</button>
          <button type="submit" className="min-h-11 rounded-xl bg-brand px-4 text-sm font-bold text-white hover:bg-[#08684f]">
            {modal.type === 'delete' ? 'Delete' : modal.type === 'logout' ? 'Log out' : 'Save'}
          </button>
        </div>
      </form>
    </Modal>}
  </div>
}
