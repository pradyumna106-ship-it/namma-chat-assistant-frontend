
import axios from 'axios'

const base = import.meta.env.VITE_CHAT_API_BASE_URL?.replace(/\/+$/, '')

export const connected = Boolean(base)

const api = axios.create({
  baseURL: base || '',
  headers: {
    'Content-Type': 'application/json',
  },
})

export async function streamReply(chat, model, signal, onToken) {
  try {
    const message = [...chat.messages]
      .reverse()
      .find(item => item.role === 'user')?.text

    if (!message?.trim()) {
      throw new Error('Message is required')
    }

    const response = await api.post(
      '/api/chat/',
      { message },
      { signal }
    )

    const answer = response.data.response

    if (typeof answer !== 'string') {
      throw new Error('Invalid response from server')
    }

    onToken(answer)

    return answer
  } catch (error) {
    if (axios.isCancel(error) || error.code === 'ERR_CANCELED') {
      throw error
    }

    throw new Error(
      error.response?.data?.error ||
      error.response?.data?.detail ||
      error.message ||
      'Something went wrong',
      { cause: error }
    )
  }
}
