<template>
  <div class="app">
    <header class="app-header">
      <h1 class="app-title">OpenRouter Chat</h1>
      <p class="app-subtitle">Powered by OpenRouter</p>
    </header>
    <ChatCard />
  </div>
</template>

<script setup>
import ChatCard from './components/ChatCard.vue'
</script>

<style>
* {
  margin: 0;
  padding: 0;
  box-sizing: border-box;
}

body {
  background-color: #0d1117;
  color: #e6edf3;
  font-family: 'Segoe UI', system-ui, -apple-system, sans-serif;
  min-height: 100vh;
}

.app {
  min-height: 100vh;
  display: flex;
  flex-direction: column;
  align-items: center;
  padding: 32px 16px;
  gap: 24px;
}

.app-header {
  text-align: center;
}

.app-title {
  font-size: 1.75rem;
  font-weight: 700;
  color: #58a6ff;
  letter-spacing: 0.02em;
}

.app-subtitle {
  font-size: 0.85rem;
  color: #8b949e;
  margin-top: 4px;
}
</style>
