import Markdown from 'react-markdown'
import remarkGfm from 'remark-gfm'
import remarkMath from 'remark-math'
import rehypeKatex from 'rehype-katex'
import rehypeHighlight from 'rehype-highlight'
import { Brand } from './ui.jsx'
import { MessageActions } from './MessageActions.jsx'

function TypingIndicator() {
  return <div role="status" aria-label="Generating a response" className="flex h-9 items-center gap-1.5">
    {[0, 1, 2].map(i => <span key={i} className="size-2 rounded-full bg-accent [animation:chat-pulse_1.05s_infinite]" style={{ animationDelay: `${i * 130}ms` }}/>)}
  </div>
}

export function AssistantMessage({ message, streaming, busy, actions }) {
  return <article aria-label="Chatbox response" className="flex min-w-0 items-start gap-3 sm:gap-4">
    <Brand/>
    <div className="min-w-0 flex-1">
      <div className="flex h-9 items-center font-display text-sm font-extrabold">Chatbox</div>
      {streaming && !message.text ? <TypingIndicator/> : <div className="space-y-3 text-[15px] leading-7 break-words [&_.katex-display]:overflow-x-auto [&_a]:text-accent [&_a]:underline [&_blockquote]:border-l-2 [&_blockquote]:border-line [&_blockquote]:pl-4 [&_code]:rounded [&_code]:bg-hover [&_code]:px-1 [&_h1]:text-2xl [&_h2]:text-xl [&_h3]:text-lg [&_h4]:text-base [&_h1]:font-bold [&_h2]:font-bold [&_h3]:font-bold [&_h4]:font-bold [&_ol]:list-decimal [&_ol]:pl-6 [&_pre]:overflow-x-auto [&_pre]:rounded-xl [&_pre]:bg-[#0d1117] [&_pre]:p-4 [&_pre]:text-[#e6edf3] [&_pre_code]:bg-transparent [&_pre_code]:p-0 [&_td]:border [&_td]:border-line [&_td]:px-3 [&_th]:border [&_th]:border-line [&_th]:px-3 [&_ul]:list-disc [&_ul]:pl-6">
        <Markdown remarkPlugins={[remarkGfm, remarkMath]} rehypePlugins={[rehypeKatex, rehypeHighlight]}
          components={{ table: ({ children }) => <div className="max-w-full overflow-x-auto"><table>{children}</table></div> }}>{message.text}</Markdown>
      </div>}
      {message.error && <div role="alert" className="mt-3 flex flex-wrap items-center gap-2 rounded-xl border border-line bg-side px-3 py-1.5 text-sm">
        Couldn't finish the response. <button className="min-h-11 rounded-lg px-2 font-bold text-accent hover:bg-hover" disabled={busy} onClick={() => actions.regenerate(message.id)}>Retry</button>
      </div>}
      {!streaming && message.text && <MessageActions message={message} actions={actions} busy={busy}/>}
    </div>
  </article>
}
