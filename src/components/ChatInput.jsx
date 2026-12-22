
import { useLayoutEffect, useRef } from 'react'
import { ArrowUp, Paperclip, Square } from 'lucide-react'
import { iconButton } from './styles.js'

export function ChatInput({ draft, change, send, attach, generating, stop, blocked }) {
  const text = useRef(null)
  useLayoutEffect(() => {
    if (!text.current) return
    text.current.style.height = 'auto'
    text.current.style.height = `${Math.min(148, text.current.scrollHeight)}px`
  }, [draft])
  return <form onSubmit={event => { event.preventDefault(); if (!blocked && !generating && draft.trim()) send() }}
    className="relative rounded-[19px] border border-[#cddbd2] bg-panel px-3 pb-2.5 pt-3.5 text-left shadow-[0_5px_15px_#183f290a,0_1px_3px_#183f290a] focus-within:border-accent dark:border-line">
    <textarea id="chat-draft" ref={text} aria-label="Ask anything" value={draft} rows={1} onChange={event => change(event.target.value)}
      onKeyDown={event => {
        if (event.key === 'Enter' && !event.shiftKey && !event.nativeEvent.isComposing) {
          event.preventDefault(); if (!blocked && !generating && draft.trim()) send()
        }
      }} placeholder="Ask anything..." className="block min-h-8 w-full resize-none rounded-md px-2 py-1 text-base text-ink placeholder:text-muted"/>
    <div className="mt-1.5 flex items-center justify-between">
      <button type="button" className={iconButton} aria-label="Attach a file" title="Attach a file" onClick={attach}><Paperclip size={19}/></button>
      {generating ? <button type="button" onClick={stop} className="flex min-h-11 items-center gap-2 rounded-xl bg-brand px-3 text-sm font-bold text-white"><Square size={14} fill="currentColor"/> Stop generating</button>
        : <button type="submit" aria-label="Send message" title="Send message" disabled={blocked || !draft.trim()}
            className="grid size-11 place-items-center rounded-xl bg-brand text-white transition-colors hover:bg-[#08684f] disabled:bg-mint disabled:text-accent"><ArrowUp size={21}/></button>}
    </div>
  </form>
}