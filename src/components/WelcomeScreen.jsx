import { ArrowRight, BookOpen, CodeXml, Lightbulb, PenLine } from 'lucide-react'
import { Brand } from './ui.jsx'

const defaultPrompts = [
  { title: 'Explain a complex topic', detail: 'Make the tricky stuff simple', value: 'Explain a complex topic: how does quantum computing work?', Icon: BookOpen, color: 'bg-[#e7f4ec] text-[#14644a]' },
  { title: 'Write something for me', detail: 'Draft, rewrite, or find the words', value: 'Help me write a short, friendly email asking for feedback.', Icon: PenLine, color: 'bg-[#f0ebfb] text-[#624395]' },
  { title: 'Help me with coding', detail: 'Build, debug, or learn to code', value: 'Help me with coding: show me a useful JavaScript example.', Icon: CodeXml, color: 'bg-[#e8f1fc] text-[#285784]' },
  { title: 'Brainstorm ideas', detail: 'Find a fresh angle to explore', value: 'Brainstorm ideas for a small creative project.', Icon: Lightbulb, color: 'bg-[#fbf1dc] text-[#845911]' },
]

export function WelcomeScreen({ composer, choose, prompts = defaultPrompts }) {
  return <div className="flex min-h-0 flex-1 overflow-y-auto px-4 sm:px-8">
    <div className="mx-auto my-auto w-full max-w-[664px] py-10 text-center sm:py-12">
      <div className="mb-6 flex justify-center"><Brand hero/></div>
      <p className="mb-2.5 text-xs font-bold tracking-[0.2em] text-accent">YOUR AI WORKSPACE</p>
      <h1 className="font-display text-[clamp(32px,5vw,50px)] leading-[1.13] font-extrabold tracking-[-0.055em]">What can I help you with?</h1>
      <p className="mt-3.5 text-base text-muted">Ask anything, explore ideas, or get things done.</p>
      <div className="mt-8">{composer}</div>
      <div className="my-[19px] flex items-center gap-3" aria-hidden="true">
        <div className="h-px flex-1 bg-line"/><span className="text-xs font-bold tracking-[0.15em] text-muted">TRY A PROMPT</span><div className="h-px flex-1 bg-line"/>
      </div>
      <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2">
        {prompts.map(({ title, detail, value, Icon, color }) => <button key={title} onClick={() => choose(value)}
          className="group flex min-h-[72px] min-w-0 items-center gap-3 rounded-[14px] border border-line bg-panel px-3 text-left transition-colors hover:border-accent hover:bg-side">
          <span className={`grid size-10 shrink-0 place-items-center rounded-[11px] ${color}`}><Icon size={19}/></span>
          <span className="min-w-0 flex-1"><span className="block text-sm leading-snug font-bold">{title}</span><span className="mt-0.5 block text-sm leading-snug text-muted">{detail}</span></span>
          <ArrowRight size={16} className="shrink-0 text-muted transition-transform group-hover:translate-x-0.5"/>
        </button>)}
      </div>
    </div>
  </div>
}