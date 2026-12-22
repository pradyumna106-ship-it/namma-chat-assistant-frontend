
import { useEffect, useRef, useState } from 'react'
import { streamReply } from '../API/chat-api.js'

export function sessionValue(key, fallback) {
  try {
    return JSON.parse(
      sessionStorage.getItem(`chatbox:${key}`) ?? 'null'
    ) ?? fallback
  } catch {
    return fallback
  }
}

export function writeSession(key, data) {
  try {
    sessionStorage.setItem(`chatbox:${key}`, JSON.stringify(data))
  } catch {
    // Storage may be unavailable
  }
}

export function useChat() {
  const [chats, setChats] = useState(() =>
    sessionValue('conversations', [])
  )

  const [activeId, setActiveId] = useState(null)
  const [loading] = useState(false)
  const [historyError] = useState(false)
  const [notice, setNotice] = useState('')
  const [generating, setGenerating] = useState(null)
  const [generatingMessage, setGeneratingMessage] = useState(null)

  const running = useRef(null)

  const active = chats.find(chat => chat.id === activeId) ?? null

  // Save conversations in browser session storage
  useEffect(() => {
    writeSession('conversations', chats)
  }, [chats])

  useEffect(() => {
    if (!notice) return

    const timer = setTimeout(() => setNotice(''), 3200)

    return () => clearTimeout(timer)
  }, [notice])

  useEffect(() => {
    return () => running.current?.abort()
  }, [])

  function put(chat) {
    setChats(previous =>
      previous.some(item => item.id === chat.id)
        ? previous.map(item =>
            item.id === chat.id ? chat : item
          )
        : [chat, ...previous]
    )
  }

  async function generate(chat, model, index = chat.messages.length) {
    if (running.current) return

    const controller = new AbortController()
    running.current = controller

    setGenerating(chat.id)

    const context = chat.messages.slice(0, index)
    const later = chat.messages.slice(index + 1)

    const assistant = {
      id: crypto.randomUUID(),
      role: 'assistant',
      text: '',
    }

    setGeneratingMessage(assistant.id)

    const update = message => ({
      ...chat,
      updatedAt: new Date().toISOString(),
      messages: [...context, message, ...later],
    })

    let answer = ''

    put(update(assistant))

    try {
      await streamReply(
        { ...chat, messages: context },
        model,
        controller.signal,
        token => {
          answer += token
          put(update({ ...assistant, text: answer }))
        }
      )

      if (!answer.trim()) {
        throw new Error('Empty response from server')
      }

      put(update({ ...assistant, text: answer }))
    } catch (error) {
      if (!controller.signal.aborted) {
        setNotice(error.message || 'Unable to generate response.')

        put(update({
          ...assistant,
          text: answer || 'Unable to generate response.',
          error: true,
        }))
      }
    } finally {
      running.current = null
      setGenerating(null)
      setGeneratingMessage(null)
    }
  }

  function send(text, model) {
    if (!text.trim() || running.current) return false

    const id = active?.id ?? crypto.randomUUID()

    const message = {
      id: crypto.randomUUID(),
      role: 'user',
      text: text.trim(),
    }

    const chat = {
      id,
      title: active?.title ??
        text.trim().replace(/\s+/g, ' ').slice(0, 54),
      updatedAt: new Date().toISOString(),
      messages: [...(active?.messages ?? []), message],
    }

    setActiveId(id)
    put(chat)

    void generate(chat, model, chat.messages.length)

    return true
  }

  function newChat() {
    if (running.current) {
      running.current.abort()
      running.current = null
      setGenerating(null)
      setGeneratingMessage(null)
    }

    setActiveId(null)
  }

  function deleteChat(id) {
    setChats(previous =>
      previous.filter(chat => chat.id !== id)
    )

    setActiveId(previous =>
      previous === id ? null : previous
    )
  }

  function rename(chat, title) {
    put({
      ...chat,
      title,
      updatedAt: new Date().toISOString(),
    })
  }

  function regenerate(id, model) {
    if (!active || running.current) return

    const index = active.messages.findIndex(
      item => item.id === id
    )

    if (index >= 0) {
      void generate(active, model, index)
    }
  }

  function vote(id, vote) {
    if (!active) return

    put({
      ...active,
      messages: active.messages.map(item =>
        item.id === id
          ? {
              ...item,
              vote: item.vote === vote ? undefined : vote,
            }
          : item
      ),
    })
  }

  return {
    chats,
    active,
    activeId,
    setActiveId,
    loading,
    historyError,
    refresh: () => {},
    notice,
    setNotice,
    generating,
    generatingMessage,
    send,
    newChat,
    stop: () => running.current?.abort(),
    regenerate,
    rename,
    vote,
    deleteChat,
  }
}
