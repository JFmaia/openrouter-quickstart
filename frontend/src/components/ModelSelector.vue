<template>
  <div class="mode-selector">
    <button
      v-for="option in SORT_OPTIONS"
      :key="option.value"
      :class="['mode-button', { active: selectedSort === option.value }]"
      :title="option.description"
      @click="$emit('sort-changed', option.value)"
    >
      {{ option.label }}
    </button>
  </div>
</template>

<script setup>
defineProps({
  selectedSort: {
    type: String,
    required: true
  }
})

defineEmits(['sort-changed'])

const SORT_OPTIONS = [
  {
    value: 'price',
    label: 'Menor preço',
    description: 'OpenRouter ordena os providers pelo menor preço'
  },
  {
    value: 'throughput',
    label: 'Tokens gerados',
    description: 'OpenRouter ordena os providers pela maior taxa de geração de tokens'
  },
  {
    value: 'latency',
    label: 'Menor Latência',
    description: 'OpenRouter ordena os providers pelo menor tempo de resposta'
  }
]
</script>

<style scoped>
.mode-selector {
  display: flex;
  gap: 6px;
}

.mode-button {
  background-color: #21262d;
  border: 1px solid #30363d;
  border-radius: 6px;
  color: #8b949e;
  padding: 5px 12px;
  font-size: 0.72rem;
  font-weight: 500;
  cursor: pointer;
  transition: all 0.2s ease;
}

.mode-button:hover {
  border-color: #58a6ff;
  color: #e6edf3;
}

.mode-button.active {
  background-color: #1f3a5f;
  border-color: #58a6ff;
  color: #58a6ff;
}
</style>
