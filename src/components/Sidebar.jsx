import { PanelLeft, Plus } from 'lucide-react'
import { Brand } from './ui.jsx'
import { UserProfile } from './UserProfile.jsx'
import { iconButton } from './styles.js'

export function Sidebar({ children, name, newChat, close, settings, logout }) {
  return <div className="flex h-full w-[268px] max-w-full flex-col px-4 pt-[18px]">
    <div className="mb-[22px] flex h-11 shrink-0 items-center gap-2.5 px-1">
      <Brand/><span className="flex-1 font-display text-xl font-extrabold tracking-[-0.055em]">Chatbox</span>
      <button className={iconButton} onClick={close} aria-label="Close sidebar" title="Close sidebar"><PanelLeft size={18}/></button>
    </div>
    <button onClick={newChat} className="flex min-h-11 shrink-0 items-center justify-center gap-2 rounded-xl bg-brand px-3 text-sm font-bold text-white shadow-[0_2px_4px_#07543d24] transition-colors hover:bg-[#08684f]">
      <Plus size={19}/> New chat
    </button>
    {children}
    <div className="mt-auto shrink-0 border-t border-line py-2.5"><UserProfile name={name} settings={settings} logout={logout}/></div>
  </div>
}