import { ref } from 'vue'
import type { Conversation } from '@agent-jojo/shared'

/**
 * L4 简化版:用本地 mock 模拟 Server State
 * - 没有真后端会话列表端点时,用这个占位
 * - TanStack Query 模式保留,以后接真后端只改 queryFn
 */
const MOCK_CONVERSATIONS: Conversation[] = [
  {
    id: 'conv_1',
    title: 'Vue3 响应式原理',
    model: 'qwen2.5:3b',
    messages: [],
    createdAt: '2026-06-09T10:00:00Z',
    updatedAt: '2026-06-09T10:30:00Z'
  },
  {
    id: 'conv_2',
    title: 'Pinia vs Redux 选型',
    model: 'qwen2.5:3b',
    messages: [],
    createdAt: '2026-06-08T15:00:00Z',
    updatedAt: '2026-06-08T15:45:00Z'
  },
  {
    id: 'conv_3',
    title: 'Composition API 入门',
    model: 'qwen2.5:3b',
    messages: [],
    createdAt: '2026-06-07T09:00:00Z',
    updatedAt: '2026-06-07T09:20:00Z'
  }
]

export function useConversationsQuery() {
  const data = ref<Conversation[]>(MOCK_CONVERSATIONS)
  const isLoading = ref(false)
  const error = ref<Error | null>(null)

  // 模拟异步加载,展示 loading 态
  // 真接后端时换成 useQuery + fetch
  return { data, isLoading, error }
}
