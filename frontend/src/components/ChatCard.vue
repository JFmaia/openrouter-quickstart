<template>
  <div class="chat-card">
    <div class="chat-messages" ref="messagesContainer">
      <div v-if="messages.length === 0" class="empty-state">
        <p>Faça uma pergunta para começar a conversa</p>
      </div>

      <ChatMessage
        v-for="(message, index) in messages"
        :key="index"
        :message="message"
      />

      <div v-if="isLoading" class="loading-indicator">
        <span class="loading-dot" />
        <span class="loading-dot" />
        <span class="loading-dot" />
      </div>
    </div>

    <div class="chat-input-area">
      <textarea
        v-model="inputText"
        :disabled="isLoading"
        placeholder="Digite sua pergunta... (Enter para enviar)"
        class="chat-input"
        rows="2"
        @keydown.enter.exact.prevent="sendMessage"
      />
      <button
        class="send-button"
        :disabled="isLoading || !inputText.trim() || !currentModel?.id"
        :title="!currentModel?.id ? 'Carregue um modelo antes de enviar' : ''"
        @click="sendMessage"
      >
        Enviar
      </button>
    </div>

    <footer class="chat-footer">
      <div class="model-info">
        <span class="footer-label">Modelo:</span>
        <span class="model-name">{{ modelLabel }}</span>
        <button
          class="load-button"
          :disabled="isLoadingModel"
          @click="loadModel"
        >
          {{ isLoadingModel ? 'Carregando...' : 'Carregar' }}
        </button>
      </div>
      <ModelSelector :selectedSort="selectedSort" @sort-changed="onSortChanged" />
    </footer>
  </div>
</template>

<script setup>
import { ref, computed, nextTick } from 'vue'
import ChatMessage from './ChatMessage.vue'
import ModelSelector from './ModelSelector.vue'
import { ChatService } from '../services/chat.service.js'

const chatService = new ChatService()

const messages = ref([])
const inputText = ref('')
const isLoading = ref(false)
const isLoadingModel = ref(false)
const selectedSort = ref('price')
const currentModel = ref(null)
const modelError = ref(null)
const messagesContainer = ref(null)

const modelLabel = computed(() => modelError.value ?? currentModel.value?.name ?? 'Nenhum modelo carregado')

async function loadModel() {
  isLoadingModel.value = true
  modelError.value = null
  try {
    const model = await chatService.loadModel(selectedSort.value)
    currentModel.value = { name: model, id: model }
  } catch (error) {
    currentModel.value = null
    modelError.value = error.response?.data?.error ?? 'Erro ao carregar modelo'
  } finally {
    isLoadingModel.value = false
  }
}

async function sendMessage() {
  const userMessage = inputText.value.trim()
  if (!userMessage || isLoading.value || !currentModel.value?.id) return

  inputText.value = ''
  messages.value.push({ role: 'user', content: userMessage })
  await scrollToBottom()

  isLoading.value = true

  try {
    const result = await chatService.sendMessage(userMessage, currentModel.value.id, selectedSort.value)
    messages.value.push({ role: 'assistant', content: result.response })
  } catch (error) {
    messages.value.push({
      role: 'assistant',
      content: `Erro ao obter resposta: ${error.message}`
    })
  } finally {
    isLoading.value = false
    await scrollToBottom()
  }
}

function onSortChanged(sort) {
  selectedSort.value = sort
  currentModel.value = null
  modelError.value = null
}

async function scrollToBottom() {
  await nextTick()
  if (messagesContainer.value) {
    messagesContainer.value.scrollTop = messagesContainer.value.scrollHeight
  }
}
</script>

<style scoped>
.chat-card {
  width: 100%;
  max-width: 920px;
  height: 72vh;
  background-color: #161b22;
  border: 1px solid #30363d;
  border-radius: 12px;
  display: flex;
  flex-direction: column;
  overflow: hidden;
  box-shadow: 0 8px 32px rgba(0, 0, 0, 0.4);
}

.chat-messages {
  flex: 1;
  overflow-y: auto;
  padding: 24px 20px;
  display: flex;
  flex-direction: column;
  gap: 16px;
  scrollbar-width: thin;
  scrollbar-color: #30363d transparent;
}

.chat-messages::-webkit-scrollbar {
  width: 6px;
}

.chat-messages::-webkit-scrollbar-thumb {
  background-color: #30363d;
  border-radius: 3px;
}

.empty-state {
  flex: 1;
  display: flex;
  align-items: center;
  justify-content: center;
  color: #484f58;
  font-size: 0.9rem;
}

.loading-indicator {
  display: flex;
  gap: 6px;
  justify-content: flex-end;
  align-items: center;
  padding: 4px 0;
}

.loading-dot {
  display: inline-block;
  width: 8px;
  height: 8px;
  background-color: #58a6ff;
  border-radius: 50%;
  animation: pulse 1.4s infinite ease-in-out;
}

.loading-dot:nth-child(2) {
  animation-delay: 0.2s;
}

.loading-dot:nth-child(3) {
  animation-delay: 0.4s;
}

@keyframes pulse {
  0%, 80%, 100% {
    opacity: 0.2;
    transform: scale(0.8);
  }
  40% {
    opacity: 1;
    transform: scale(1);
  }
}

.chat-input-area {
  display: flex;
  gap: 12px;
  padding: 14px 20px;
  border-top: 1px solid #30363d;
  background-color: #0d1117;
}

.chat-input {
  flex: 1;
  background-color: #21262d;
  border: 1px solid #30363d;
  border-radius: 8px;
  color: #e6edf3;
  padding: 10px 14px;
  font-size: 0.9rem;
  resize: none;
  font-family: inherit;
  line-height: 1.5;
  transition: border-color 0.2s;
}

.chat-input:focus {
  outline: none;
  border-color: #58a6ff;
}

.chat-input:disabled {
  opacity: 0.5;
  cursor: not-allowed;
}

.chat-input::placeholder {
  color: #484f58;
}

.send-button {
  background-color: #238636;
  color: #ffffff;
  border: none;
  border-radius: 8px;
  padding: 10px 22px;
  font-size: 0.9rem;
  font-weight: 600;
  cursor: pointer;
  transition: background-color 0.2s;
  white-space: nowrap;
}

.send-button:hover:not(:disabled) {
  background-color: #2ea043;
}

.send-button:disabled {
  opacity: 0.35;
  cursor: not-allowed;
}

.chat-footer {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 10px 20px;
  border-top: 1px solid #30363d;
  background-color: #0d1117;
}

.model-info {
  display: flex;
  align-items: center;
  gap: 8px;
}

.footer-label {
  font-size: 0.75rem;
  color: #8b949e;
}

.model-name {
  font-size: 0.75rem;
  color: #58a6ff;
  font-weight: 500;
  max-width: 260px;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}

.load-button {
  background-color: #21262d;
  border: 1px solid #30363d;
  border-radius: 6px;
  color: #e6edf3;
  padding: 4px 10px;
  font-size: 0.72rem;
  font-weight: 500;
  cursor: pointer;
  transition: all 0.2s ease;
}

.load-button:hover:not(:disabled) {
  border-color: #58a6ff;
  color: #58a6ff;
}

.load-button:disabled {
  opacity: 0.5;
  cursor: not-allowed;
}
</style>
