
import { ChevronsUpDown, LogOut, Settings } from 'lucide-react'
import { Menu } from './ui.jsx'
import { menuItem } from './styles.js'

export function UserProfile({ name, settings, logout }) {
  return <Menu label="Profile options" align="left" above className="flex min-h-14 w-full items-center gap-2.5 rounded-xl px-2 py-1 text-left hover:bg-hover"
    trigger={<><span className="grid size-9 shrink-0 place-items-center rounded-full bg-[#dbece2] text-sm font-bold text-[#265744]">{name.split(/\s+/).slice(0, 2).map(word => word[0]).join('').toUpperCase()}</span>
      <span className="min-w-0 flex-1"><span className="block truncate text-sm font-bold">{name}</span><span className="block truncate text-sm text-muted">Personal workspace</span></span>
      <ChevronsUpDown size={15} className="shrink-0 text-muted"/></>}>
    <button className={menuItem} onClick={settings}><Settings size={16}/> Settings</button>
    <button className={menuItem} onClick={logout}><LogOut size={16}/> Log out</button>
  </Menu>
}