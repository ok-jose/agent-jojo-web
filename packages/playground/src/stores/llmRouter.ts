import { defineStore } from 'pinia'
import { ref, computed } from 'vue'
import type { LLMRouteStrategy } from '@agent-jojo/shared'

/**
 * L3 层:LLM路由策略 — 主路 +兜底链
 * Playground 模块在用户切换模型时调用此 store
 */
export const useLLMRouterStore = defineStore('llm-router', () => {
  const strategies = ref<LLMRouteStrategy[]>([
    {
      label: '均衡',
      primary: 'gpt-4o-mini',
      fallbacks: ['claude-haiku', 'qwen-plus'],
      provider: 'openai'
    },
    {
      label: '高质量',
      primary: 'gpt-4o',
      fallbacks: ['claude-sonnet', 'deepseek-v3'],
      provider: 'openai'
    },
    {
      label: '本地',
      primary: 'qwen2.5:3b',
      fallbacks: [],
      provider: 'ollama'
    }
  ])

  const currentLabel = ref<string>('本地')
  const current = computed(
    () => strategies.value.find((s) => s.label === currentLabel.value) ?? strategies.value[0]
  )

  function setStrategy(label: string) {
    if (strategies.value.some((s) => s.label === label)) {
      currentLabel.value = label
    }
  }

  return { strategies, currentLabel, current, setStrategy }
})
