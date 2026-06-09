import { ref } from 'vue'

/**
 * L4 → L2 桥梁:用 fetch + ReadableStream 读 SSE
 *
 * FastAPI /chat/stream 协议:
 * data: {"content": "token", "trace_id": "..."}\n\n
 * data: {"content": "next"}\n\n
 * ...
 * data: {"done": true}\n\n
 *
 * 用法:
 * const stream = useChatStream()
 * stream.on('token', (t) => session.appendToken(...))
 * stream.on('done', () => session.finishMessage(...))
 * await stream.send({ messages, model })
 */
export interface StreamHandlers {
  token?: (delta: string) => void
  done?: () => void
  error?: (err: string) => void
}

export function useChatStream() {
  const isStreaming = ref(false)
  let abortController: AbortController | null = null

  async function send(
    payload: { messages: Array<{ role: string; content: string }>; model?: string },
    handlers: StreamHandlers
  ) {
    if (isStreaming.value) return

    abortController = new AbortController()
    isStreaming.value = true

    try {
      const resp = await fetch('/api/v1/chat/stream', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
        signal: abortController.signal
      })

      if (!resp.ok || !resp.body) {
        throw new Error(`HTTP ${resp.status}: ${await resp.text()}`)
      }

      // 解析 SSE
      const reader = resp.body.getReader()
      const decoder = new TextDecoder('utf-8')
      let buffer = ''

      // SSE 协议:每个事件以 \n\n 结束
      // 用 buffer 处理跨 chunk 的事件边界
      const flushEvent = (raw: string) => {
        const lines = raw.split('\n')
        for (const line of lines) {
          if (!line.startsWith('data: ')) continue
          const json = line.slice(6).trim()
          if (!json) continue
          try {
            const evt = JSON.parse(json)
            if (typeof evt.error === 'string') {
              handlers.error?.(evt.error)
            } else if (evt.done) {
              handlers.done?.()
            } else if (typeof evt.content === 'string' && evt.content) {
              handlers.token?.(evt.content)
            }
          } catch {
            // 忽略单行解析错误,继续
          }
        }
      }

      while (true) {
        const { done, value } = await reader.read()
        if (done) break
        buffer += decoder.decode(value, { stream: true })

        // 切分完整事件(\n\n 分隔)
        let idx
        while ((idx = buffer.indexOf('\n\n')) !== -1) {
          const event = buffer.slice(0, idx)
          buffer = buffer.slice(idx + 2)
          if (event.trim()) flushEvent(event)
        }
      }

      // 收尾
      if (buffer.trim()) flushEvent(buffer)
    } catch (err) {
      if ((err as Error).name === 'AbortError') {
        // 用户取消,不发 error
      } else {
        handlers.error?.(String((err as Error).message || err))
      }
    } finally {
      isStreaming.value = false
      abortController = null
    }
  }

  function abort() {
    abortController?.abort()
    isStreaming.value = false
  }

  return { isStreaming, send, abort }
}
