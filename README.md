# Agent JoJo Web

Vue3 + pnpm monorepo for AI Agent orchestration platform.

## 包结构

| 包 |职责 |
|---|---|
| `@agent-jojo/shared` | 类型 + composables +通用组件 +工具函数 |
| `@agent-jojo/playground` | LLM 对话 Playground(主路由 `/playground`) |
| `@agent-jojo/studio` | DAG/Agent编排器(主路由 `/studio`) |
| `@agent-jojo/web` | 主 SPA + 控制台 +展示站(主路由 `/`、`/admin`) |

##快速开始

```bash
nvm use # 自动切到 Node22
corepack enable
pnpm install
pnpm dev #启动所有子包
```

##4 层状态架构

```
L4 Server State → TanStack Query(Vue Query)
L3 全局状态 → Pinia(auth / llm-router / ws)
L2跨组件状态 → composables(useXxx)
L1组件实例状态 → ref / reactive
```

##边界规则

- 每个 package只能 import 自己 + `@agent-jojo/shared` +外部依赖
- ESLint flat config强制(`no-restricted-imports`规则)
-跨包类型走 `packages/shared/src/types/`
