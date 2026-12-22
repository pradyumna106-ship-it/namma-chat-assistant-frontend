import { useLayoutEffect, useRef, useState } from 'react'
import { ArrowDown } from 'lucide-react'
import { AssistantMessage } from './AssistantMessage.jsx'
import { iconButton } from './styles.js'

function UserMessage({ text }) {
  return <div className="flex justify-end"><div aria-label="Your message" className="max-w-[90%] rounded-[18px] rounded-br-[6px] bg-mint px-4 py-3 text-[15px] leading-7 break-words whitespace-pre-wrap text-ink">{text}</div></div>
}

export function ChatMessages({ chat, streaming, busy, actions }) {
  const scroll = useRef(null)
  const pinned = useRef(true)
  const [jump, setJump] = useState(false)
  const latestUser = chat.messages.filter(message => message.role === 'user').at(-1)?.id
  const scrollKey = `${chat.id}:${latestUser ?? ''}`
  const [prevScrollKey, setPrevScrollKey] = useState(scrollKey)
  if (scrollKey !== prevScrollKey) {
    setPrevScrollKey(scrollKey)
    setJump(false)
  }
  useLayoutEffect(() => {
    pinned.current = true
  }, [scrollKey])
  useLayoutEffect(() => {
    if (pinned.current && scroll.current) scroll.current.scrollTop = scroll.current.scrollHeight
  }, [chat.messages])
  return <div className="relative min-h-0 flex-1">
    <div ref={scroll} tabIndex={0} aria-label="Messages" className="h-full overflow-y-auto px-4 sm:px-8" onScroll={() => {
      const el = scroll.current
      if (!el) return
      pinned.current = el.scrollHeight - el.clientHeight - el.scrollTop < 64
      setJump(!pinned.current)
    }}>
      <div className="mx-auto w-full max-w-[740px] space-y-8 py-8 sm:py-10">
        {chat.messages.map(message => message.role === 'user' ? <UserMessage key={message.id} text={message.text}/>
          : <AssistantMessage key={message.id} message={message} streaming={streaming === message.id} busy={busy} actions={actions}/>)}
      </div>
    </div>
    {jump && <button className={`${iconButton} absolute bottom-3 left-1/2 -translate-x-1/2 border border-line bg-panel shadow-md`} aria-label="Jump to latest message" onClick={() => { if (scroll.current) scroll.current.scrollTop = scroll.current.scrollHeight }}><ArrowDown size={19}/></button>}
  </div>
}