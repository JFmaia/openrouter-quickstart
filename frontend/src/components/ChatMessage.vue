<template>
  <div :class="['message-row', isUserMessage ? 'user-row' : 'assistant-row']">
    <div :class="['message-bubble', isUserMessage ? 'user-bubble' : 'assistant-bubble']">
      <span class="message-label">{{ isUserMessage ? 'Você' : 'IA' }}</span>
      <p class="message-content">{{ message.content }}</p>
    </div>
  </div>
</template>

<script setup>
import { computed } from 'vue'

const props = defineProps({
  message: {
    type: Object,
    required: true
  }
})

const isUserMessage = computed(() => props.message.role === 'user')
</script>

<style scoped>
.message-row {
  display: flex;
  width: 100%;
}

.user-row {
  justify-content: flex-start;
}

.assistant-row {
  justify-content: flex-end;
}

.message-bubble {
  max-width: 62%;
  padding: 12px 16px;
  border-radius: 12px;
  display: flex;
  flex-direction: column;
  gap: 6px;
}

.user-bubble {
  background-color: #21262d;
  border: 1px solid #30363d;
  border-bottom-left-radius: 4px;
}

.assistant-bubble {
  background-color: #1c2128;
  border: 1px solid #388bfd33;
  border-bottom-right-radius: 4px;
}

.message-label {
  font-size: 0.7rem;
  font-weight: 600;
  text-transform: uppercase;
  letter-spacing: 0.08em;
}

.user-bubble .message-label {
  color: #8b949e;
}

.assistant-bubble .message-label {
  color: #58a6ff;
}

.message-content {
  font-size: 0.9rem;
  line-height: 1.65;
  color: #e6edf3;
  white-space: pre-wrap;
  word-break: break-word;
}
</style>
