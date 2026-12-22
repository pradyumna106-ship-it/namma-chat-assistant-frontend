
import { MessageSquare, MoreHorizontal, Pencil, Trash2 } from 'lucide-react'
import { Menu } from './ui.jsx'
import { menuItem } from './styles.js'

export function ChatHistory({ chats, current, filter, open, rename, remove, generating }) {
  const today = new Date()
  today.setHours(0, 0, 0, 0)
  const yesterday = new Date(today)
  yesterday.setDate(today.getDate() - 1)
  const previous = new Date(today)
  previous.setDate(today.getDate() - 7)
  const groups = [
    { label: 'Today', start: +today, end: Infinity },
    { label: 'Yesterday', start: +yesterday, end: +today },
    { label: 'Previous 7 Days', start: +previous, end: +yesterday },
    { label: 'Older', start: -Infinity, end: +previous },
  ]
  const sorted = chats.filter(chat => chat.title.toLowerCase().includes(filter.trim().toLowerCase()))
    .sort((a, b) => +new Date(b.updatedAt) - +new Date(a.updatedAt))
  return <nav aria-label="Conversation history">
    {sorted.length === 0 && <p className="px-2 py-3 text-sm text-muted">{filter ? 'No matching conversations.' : 'No conversations yet.'}</p>}
    {groups.map(group => {
      const items = sorted.filter(chat => +new Date(chat.updatedAt) >= group.start && +new Date(chat.updatedAt) < group.end)
      return items.length > 0 && <section className="mb-[15px]" key={group.label}>
        <h2 className="mb-1 px-2.5 text-sm font-bold text-muted">{group.label}</h2>
        {items.map(chat => <div key={chat.id} className={`group/row relative flex min-h-11 items-center rounded-lg transition-colors ${current === chat.id ? 'bg-mint text-accent' : 'hover:bg-hover'}`}>
          <button title={chat.title} aria-current={current === chat.id ? 'true' : undefined} onClick={() => open(chat.id)}
            className="flex min-h-11 w-full min-w-0 items-center gap-2.5 rounded-lg pl-2.5 pr-10 text-left text-sm">
            <MessageSquare size={15} className="shrink-0 text-muted"/><span className="truncate">{chat.title}</span>
          </button>
          <div className="absolute right-0 top-0">
            <Menu floating label={`Actions for ${chat.title}`} trigger={<MoreHorizontal size={16}/>}
              className="grid size-11 place-items-center rounded-lg text-muted transition-colors hover:bg-hover">
              <button className={menuItem} disabled={generating === chat.id} onClick={() => rename(chat)}><Pencil size={15}/> Rename</button>
              <button className={menuItem} disabled={generating === chat.id} onClick={() => remove(chat)}><Trash2 size={15}/> Delete</button>
            </Menu>
          </div>
        </div>)}
      </section>
    })}
  </nav>
}