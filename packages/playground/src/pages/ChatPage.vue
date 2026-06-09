<script setup lang="ts">
import { ref, nextTick, watch } from 'vue'
import { storeToRefs } from 'pinia'
import { useLLMRouterStore } from '@/stores/llmRouter'
import { usePlaygroundSession } from '@/composables/usePlaygroundSession'
import { useConversationsQuery } from '@/composables/useConversationsQuery'
import { useChatStream } from '@/composables/useChatStream'
import MessageBubble from '@/components/MessageBubble.vue'

const llmRouter = useLLMRouterStore()
const session = usePlaygroundSession()
const { messages, isStreaming } = session

const { current: currentStrategy } = storeToRefs(llmRouter)

// L4:TanStack Query 拉远端会话列表
const { data: remoteConvos, isLoading, error } = useConversationsQuery()

// L4 ↔ L2:SSE 流式聊天
const chatStream = useChatStream()

async function send() {
  const text = input.value.trim()
  if (!text || isStreaming.value) return

  session.addUserMessage(text)
  input.value = ''

  // 在 send 之前先建好空 assistant 消息,拿到 messageId
  // 这样 useChatStream 的 token 回调能直接 append 到这个消息
  const messageId = session.startAssistantMessage(currentStrategy.value.primary)

  const payload = {
    model: currentStrategy.value.primary,
    messages: messages.value.map((m) => ({ role: m.role, content: m.content }))
  }

  await chatStream.send(payload, {
    token: (delta) => session.appendToken(messageId, delta),
    done: () => session.finishMessage(messageId),
    error: (err) => {
      session.finishMessage(messageId)
      console.error('[chat stream error]', err)
    }
  })

  await nextTick()
  scrollToBottom()
}

const input = ref('')
const listEl = ref<HTMLElement | null>(null)

watch(() => messages.value.length, scrollToBottom)

function scrollToBottom() {
  if (listEl.value) listEl.value.scrollTop = listEl.value.scrollHeight
}
</script>

<template>
  <div class="chat-page">
    <!-- 左:会话列表 (L4 TanStack Query) -->
    <aside class="sidebar">
      <h3>会话历史</h3>
      <div v-if="isLoading" class="hint">加载中...</div>
      <div v-else-if="error" class="hint error">加载失败:{{ error.message }}</div>
      <ul v-else class="convo-list">
        <li v-for="c in remoteConvos" :key="c.id" class="convo-item">
          <div class="convo-title">{{ c.title }}</div>
          <div class="convo-meta">{{ c.messages.length }} 条 · {{ c.model }}</div>
        </li>
      </ul>
      <button class="new-btn" @click="session.clear()">+ 新对话</button>
    </aside>

    <!-- 中:消息流 -->
    <section class="chat-main">
      <div ref="listEl" class="message-list">
        <MessageBubble v-for="m in messages" :key="m.id" :message="m" />
        <div v-if="isStreaming" class="typing">▍</div>
      </div>
      <form class="composer" @submit.prevent="send">
        <textarea
          v-model="input"
          placeholder="输入消息... (Shift+Enter换行)"
          rows="3"
          @keydown.enter.exact.prevent="send"
        />
        <button type="submit" :disabled="isStreaming || !input.trim()">发送</button>
      </form>
    </section>
  </div>
</template>

<style scoped>
.chat-page {
  display: grid;
  grid-template-columns: 260px 1fr;
  height: calc(100vh - 64px);
}
.sidebar {
  border-right: 1px solid var(--line);
  padding: 20px 16px;
  background: var(--paper);
  overflow-y: auto;
}
.sidebar h3 {
  font-size: 11px;
  text-transform: uppercase;
  letter-spacing: 0.1em;
  color: var(--muted);
  margin-bottom: 12px;
}
.hint {
  color: var(--muted);
  font-size: 13px;
  padding: 10px 0;
}
.hint.error {
  color: var(--accent);
}
.convo-list {
  list-style: none;
}
.convo-item {
  padding: 10px 12px;
  border-radius: 8px;
  cursor: pointer;
  margin-bottom: 4px;
  transition: background 0.15s;
}
.convo-item:hover {
  background: rgba(201, 123, 63, 0.06);
}
.convo-title {
  font-size: 14px;
  font-weight: 500;
}
.convo-meta {
  font-size: 11px;
  color: var(--muted);
  margin-top: 2px;
}
.new-btn {
  width: 100%;
  margin-top: 14px;
  padding: 8px;
  background: transparent;
  border: 1px dashed var(--line);
  border-radius: 8px;
  color: var(--muted);
  cursor: pointer;
  font-size: 13px;
}
.new-btn:hover {
  border-color: var(--primary);
  color: var(--primary);
}
.chat-main {
  display: flex;
  flex-direction: column;
  background: var(--bg);
}
.message-list {
  flex: 1;
  overflow-y: auto;
  padding: 24px 32px;
  display: flex;
  flex-direction: column;
  gap: 16px;
}
.typing {
  font-size: 24px;
  color: var(--primary);
  padding-left: 8px;
  animation: blink 1s infinite;
}
@keyframes blink {
  50% {
    opacity: 0.3;
  }
}
.composer {
  border-top: 1px solid var(--line);
  background: var(--paper);
  padding: 14px 20px;
  display: flex;
  gap: 12px;
  align-items: flex-end;
}
.composer textarea {
  flex: 1;
  border: 1px solid var(--line);
  border-radius: 10px;
  padding: 10px 14px;
  font-family: inherit;
  font-size: 14px;
  resize: none;
  background: var(--bg);
  color: var(--ink);
}
.composer textarea:focus {
  outline: none;
  border-color: var(--primary);
}
.composer button {
  padding: 10px 20px;
  background: var(--primary);
  color: white;
  border: none;
  border-radius: 10px;
  font-size: 14px;
  font-weight: 500;
  cursor: pointer;
}
.composer button:disabled {
  background: var(--line);
  color: var(--muted);
  cursor: not-allowed;
}
</style>
