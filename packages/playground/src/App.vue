<script setup lang="ts">
import { useLLMRouterStore } from './stores/llmRouter'

const llmRouter = useLLMRouterStore()
</script>

<template>
  <div class="playground-app">
    <header class="topbar">
      <div class="brand">
        <span class="logo">⚡</span>
        <span class="name">Agent JoJo · Playground</span>
      </div>
      <div class="meta">
        <span class="hint">SSE · 流式对话</span>
        <select v-model="llmRouter.currentLabel" class="strategy-select">
          <option v-for="s in llmRouter.strategies" :key="s.label" :value="s.label">
            {{ s.label }} ({{ s.primary }})
          </option>
        </select>
      </div>
    </header>
    <main>
      <router-view />
    </main>
  </div>
</template>

<style>
:root {
  --bg: #f7f5f0;
  --paper: #fff;
  --ink: #14171e;
  --ink2: #3a4256;
  --muted: #7c7a72;
  --line: #e9e3d6;
  --primary: #c97b3f;
  --secondary: #2f6f5e;
  --accent: #b06367;
}
* {
  box-sizing: border-box;
  margin: 0;
  padding: 0;
}
body {
  font-family:
    'Outfit',
    -apple-system,
    'PingFang SC',
    'Microsoft YaHei',
    sans-serif;
  background: var(--bg);
  color: var(--ink);
  line-height: 1.55;
  font-size: 15px;
}
.playground-app {
  max-width: 920px;
  margin: 0 auto;
  min-height: 100vh;
  display: flex;
  flex-direction: column;
}
.topbar {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 18px 24px;
  border-bottom: 1px solid var(--line);
  background: var(--paper);
}
.brand {
  display: flex;
  align-items: center;
  gap: 10px;
  font-weight: 600;
}
.logo {
  font-size: 22px;
}
.meta {
  display: flex;
  align-items: center;
  gap: 16px;
  font-size: 13px;
}
.hint {
  color: var(--muted);
  font-size: 12px;
}
.strategy-select {
  padding: 6px 10px;
  border: 1px solid var(--line);
  border-radius: 6px;
  background: var(--paper);
  font-size: 13px;
  color: var(--ink);
  cursor: pointer;
}
main {
  flex: 1;
  padding: 0;
}
</style>
