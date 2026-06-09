import { ref, computed } from 'vue'
import type { Message } from '@agent-jojo/shared'
import { shortId } from '@agent-jojo/shared'

/**
 * L2 层:当前 Playground 会话状态
 * -跨组件(消息列表 / 输入框 / 模型选择器)共享
 * - 通过 useWsStream订阅 'llm:stream'事件,把流式 token追加到消息
 */
export function usePlaygroundSession() {
  const messages = ref<Message[]>([])
  const isStreaming = ref(false)
  const currentModel = ref('gpt-4o-mini')

  const lastMessage = computed(() => messages.value[messages.value.length - 1])

  function addUserMessage(content: string) {
    messages.value.push({
      id: shortId('msg'),
      role: 'user',
      content,
      createdAt: new Date().toISOString()
    })
  }

  function startAssistantMessage(model: string) {
    const id = shortId('msg')
    messages.value.push({
      id,
      role: 'assistant',
      content: '',
      renderedLength: 0,
      createdAt: new Date().toISOString()
    })
    isStreaming.value = true
    currentModel.value = model
    return id
  }

  function appendToken(messageId: string, delta: string) {
    const msg = messages.value.find((m) => m.id === messageId)
    if (!msg) return
    msg.content += delta
    msg.renderedLength = msg.content.length
  }

  function finishMessage(messageId: string) {
    const msg = messages.value.find((m) => m.id === messageId)
    if (msg) msg.renderedLength = msg.content.length
    isStreaming.value = false
  }

  function clear() {
    messages.value = []
    isStreaming.value = false
  }

  return {
    messages,
    isStreaming,
    currentModel,
    lastMessage,
    addUserMessage,
    startAssistantMessage,
    appendToken,
    finishMessage,
    clear
  }
}
