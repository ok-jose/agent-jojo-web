<script setup lang="ts">
import { computed } from 'vue'
import { formatTokens } from '@agent-jojo/shared'
import type { Message } from '@agent-jojo/shared'

const props = defineProps<{ message: Message }>()

const isStreaming = computed(
  () =>
    props.message.renderedLength !== undefined &&
    props.message.renderedLength < props.message.content.length + 1
)
const tokens = computed(() => formatTokens(props.message.content.length))
</script>

<template>
  <div class="bubble" :class="message.role">
    <div class="role">{{ message.role === 'user' ? '你' : '助手' }}</div>
    <div class="content">{{ message.content }}<span v-if="isStreaming" class="caret">▍</span></div>
    <div class="meta">
      <span>{{ tokens }}</span>
    </div>
  </div>
</template>

<style scoped>
.bubble {
  max-width: 75%;
  padding: 12px 16px;
  border-radius: 14px;
  background: var(--paper);
  border: 1px solid var(--line);
  box-shadow: 0 2px 6px rgba(0, 0, 0, 0.03);
}
.bubble.user {
  align-self: flex-end;
  background: var(--primary);
  color: white;
  border-color: var(--primary);
}
.role {
  font-size: 11px;
  text-transform: uppercase;
  letter-spacing: 0.08em;
  opacity: 0.7;
  margin-bottom: 6px;
}
.content {
  font-size: 14px;
  line-height: 1.6;
  white-space: pre-wrap;
  word-wrap: break-word;
}
.caret {
  display: inline-block;
  color: var(--primary);
  animation: blink 1s infinite;
  margin-left: 2px;
}
.bubble.user .caret {
  color: white;
}
@keyframes blink {
  50% {
    opacity: 0.3;
  }
}
.meta {
  margin-top: 6px;
  font-size: 11px;
  opacity: 0.6;
  font-family: 'JetBrains Mono', monospace;
}
</style>
