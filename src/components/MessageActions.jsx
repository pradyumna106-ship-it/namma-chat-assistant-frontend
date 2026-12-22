import { ArrowDown, Copy, MoreHorizontal, RotateCcw, Share2, ThumbsDown, ThumbsUp } from 'lucide-react'
import { Menu } from './ui.jsx'
import { iconButton, menuItem } from './styles.js'

export function MessageActions({ message, actions, busy }) {
  const items = [
    { label: 'Copy response', Icon: Copy, run: () => actions.copy(message.text) },
    { label: 'Regenerate response', Icon: RotateCcw, run: () => actions.regenerate(message.id), disabled: busy },
    { label: 'Like response', Icon: ThumbsUp, run: () => actions.vote(message.id, 'up'), pressed: message.vote === 'up', disabled: busy },
    { label: 'Dislike response', Icon: ThumbsDown, run: () => actions.vote(message.id, 'down'), pressed: message.vote === 'down', disabled: busy },
    { label: 'Share response', Icon: Share2, run: () => actions.share(message.text) },
  ]
  return <div className="-ml-2 mt-2 flex flex-wrap items-center">
    {items.map(({ label, Icon, run, pressed, disabled }) => <button key={label} aria-label={label} title={label} aria-pressed={pressed} disabled={disabled}
      onClick={run} className={`${iconButton} ${pressed ? 'bg-mint text-accent' : ''}`}><Icon size={16}/></button>)}
    <Menu label="More response actions" align="left" trigger={<MoreHorizontal size={17}/>}>
      <button className={menuItem} onClick={() => {
        const url = URL.createObjectURL(new Blob([message.text], { type: 'text/markdown' }))
        const link = document.createElement('a'); link.href = url; link.download = 'chatbox-response.md'; link.click()
        setTimeout(() => URL.revokeObjectURL(url), 1000)
      }}><ArrowDown size={16}/> Download Markdown</button>
    </Menu>
  </div>
}
