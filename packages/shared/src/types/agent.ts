/**
 * Agent节点 — DAG编辑器核心类型
 */
export type AgentNodeKind =
  | 'llm' // LLM节点
  | 'tool' //工具调用
  | 'condition' //条件分支
  | 'loop' //循环
  | 'human' // Human-in-the-loop
  | 'output' // 最终输出

export interface AgentNode {
  id: string
  kind: AgentNodeKind
  name: string
  position: { x: number; y: number }
  /**节点参数(按 kind 不同) */
  params: Record<string, unknown>
}

export interface AgentEdge {
  id: string
  source: string // source node id
  target: string // target node id
  sourceHandle?: string
}

export interface AgentGraph {
  id: string
  name: string
  version: number
  nodes: AgentNode[]
  edges: AgentEdge[]
  createdAt: string
  updatedAt: string
}
