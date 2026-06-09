/**
 * 对话消息 — LLM Playground核心领域类型
 */
export type MessageRole = 'user' | 'assistant' | 'system' | 'tool'

export interface Message {
  id: string
  role: MessageRole
  content: string
  /** 流式输出中已渲染的字符数 */
  renderedLength?: number
  /** 服务端创建时间(ISO) */
  createdAt: string
  /**工具调用(assistant消息可能携带) */
  toolCalls?: ToolCall[]
}

export interface ToolCall {
  id: string
  name: string
  arguments: Record<string, unknown>
}

/**
 * 流式事件 — WebSocket / SSE推送的最小事件协议
 */
export type StreamEvent =
  | { type: 'start'; messageId: string; model: string }
  | { type: 'token'; messageId: string; delta: string }
  | { type: 'tool_call'; messageId: string; toolCall: ToolCall }
  | { type: 'done'; messageId: string; usage: TokenUsage }
  | { type: 'error'; messageId: string; error: string }

export interface TokenUsage {
  promptTokens: number
  completionTokens: number
  totalTokens: number
}

/**
 * 会话 —一次完整对话的容器
 */
export interface Conversation {
  id: string
  title: string
  model: string
  messages: Message[]
  createdAt: string
  updatedAt: string
}
