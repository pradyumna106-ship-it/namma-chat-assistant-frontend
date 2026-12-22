import { ChevronDown, Sparkles } from 'lucide-react'
import { Menu } from './ui.jsx'
import { menuItem } from './styles.js'

const models = [
  { id: 'standard', name: 'Chatbox 1.0', detail: 'Everyday chat' },
  { id: 'fast', name: 'Chatbox Fast', detail: 'Quick replies' },
]

export function ModelSelector({ model, change }) {
  return <Menu align="left" label="Select chat model" className="flex min-h-11 items-center gap-2 rounded-xl px-2.5 text-sm font-bold hover:bg-hover"
    trigger={<><Sparkles className="text-accent" size={16}/>{models.find(item => item.id === model)?.name ?? models[0].name}<ChevronDown className="text-muted" size={15}/></>}>
    {models.map(item => <button key={item.id} aria-pressed={model === item.id} className={`${menuItem} ${model === item.id ? 'bg-mint' : ''}`} onClick={() => change(item.id)}>
      <span><strong className="block">{item.name}</strong><span className="text-muted">{item.detail}</span></span>
    </button>)}
  </Menu>
}
