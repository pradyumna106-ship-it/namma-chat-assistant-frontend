import { Moon, PanelLeft, Sun } from 'lucide-react'
import { connected } from '../API/chat-api.js'
import { ModelSelector } from './ModelSelector.jsx'
import { iconButton } from './styles.js'

export function ChatHeader({ model, selectModel, dark, toggleTheme, openSidebar, sidebarOpen }) {
  return <header className="flex h-[70px] shrink-0 items-center gap-1 border-b border-line/70 px-3 sm:px-6">
    <button aria-label="Open sidebar" title="Open sidebar" onClick={openSidebar} className={`${iconButton} ${sidebarOpen ? 'lg:hidden' : ''}`}><PanelLeft size={19}/></button>
    <ModelSelector model={model} change={selectModel}/>
    <div className="ml-auto flex items-center gap-1.5 sm:gap-3">
      <span className="flex items-center gap-1.5 whitespace-nowrap rounded-full border border-line bg-side px-2.5 py-1 text-xs font-bold text-muted">
        <span className="size-1.5 rounded-full bg-[#149270]"/>{connected ? 'API mode' : 'Demo mode'}
      </span>
      <button className={iconButton} aria-label={dark ? 'Switch to light theme' : 'Switch to dark theme'} title={dark ? 'Switch to light theme' : 'Switch to dark theme'} onClick={toggleTheme}>{dark ? <Sun size={19}/> : <Moon size={18}/>}</button>
    </div>
  </header>
}