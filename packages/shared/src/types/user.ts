/**
 * 用户与租户
 */
export interface User {
  id: string
  email: string
  displayName: string
  avatarUrl?: string
  tenantId: string
  roles: Role[]
  createdAt: string
}

export interface Tenant {
  id: string
  name: string
  plan: 'free' | 'pro' | 'enterprise'
}

export type Role = 'admin' | 'developer' | 'viewer'

/**
 * LLM路由策略 — 由 useLLMRouterStore (Pinia L3) 管理
 */
export interface LLMRouteStrategy {
  /** 主模型(纯模型名,不带 provider 前缀) */
  primary: string;
  /**兜底链(主模型失败时依次尝试) */
  fallbacks: string[];
  /**路由策略名(用于 UI切换) */
  label: string;
  /**provider:决定请求走哪个 OpenAI 兼容端点 */
  provider: 'openai' | 'ollama';
}
