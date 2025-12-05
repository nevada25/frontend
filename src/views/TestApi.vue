<template>
  <section class="card">
    <div class="header">
      <div>
        <p class="eyebrow">Prueba de conectividad</p>
        <h2>Test API</h2>
        <p class="lede">Consulta el endpoint <code>/api/status</code> del backend configurado.</p>
      </div>
      <button class="primary" :disabled="loading" @click="consultar">{{ loading ? 'Consultando…' : 'Consultar Backend' }}</button>
    </div>

    <div v-if="error" class="alert error">{{ error }}</div>
    <div v-if="resultado" class="alert success">
      <pre>{{ resultado }}</pre>
    </div>
  </section>
</template>

<script setup>
import { ref } from 'vue'
import { getStatus } from '../services/api'

const loading = ref(false)
const resultado = ref(null)
const error = ref(null)

const consultar = async () => {
  loading.value = true
  error.value = null
  resultado.value = null
  try {
    const { data } = await getStatus()
    resultado.value = data
  } catch (err) {
    error.value = err.response?.data?.message || err.message || 'Error al consultar el backend'
  } finally {
    loading.value = false
  }
}
</script>

<style scoped>
.card {
  background: rgba(255, 255, 255, 0.03);
  border: 1px solid rgba(255, 255, 255, 0.08);
  border-radius: 1rem;
  padding: 1.75rem;
  box-shadow: 0 12px 40px rgba(0, 0, 0, 0.35);
  display: flex;
  flex-direction: column;
  gap: 1rem;
}

.header {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 1rem;
  flex-wrap: wrap;
}

.eyebrow {
  text-transform: uppercase;
  letter-spacing: 0.08em;
  color: #93c5fd;
  font-weight: 700;
  margin-bottom: 0.35rem;
  font-size: 0.85rem;
}

h2 {
  margin: 0;
  font-size: 1.5rem;
}

.lede {
  color: #cbd5e1;
  line-height: 1.6;
  margin-top: 0.35rem;
}

button.primary {
  background: linear-gradient(135deg, #0ea5e9, #22d3ee);
  color: #0b1120;
  border: none;
  border-radius: 0.75rem;
  padding: 0.75rem 1.4rem;
  font-weight: 700;
  cursor: pointer;
  transition: transform 0.15s ease, box-shadow 0.15s ease;
}

button.primary:disabled {
  opacity: 0.7;
  cursor: not-allowed;
}

button.primary:hover:not(:disabled) {
  transform: translateY(-1px);
  box-shadow: 0 10px 30px rgba(34, 211, 238, 0.25);
}

.alert {
  border-radius: 0.75rem;
  padding: 0.9rem 1rem;
  border: 1px solid rgba(255, 255, 255, 0.08);
  background: rgba(255, 255, 255, 0.02);
}

.alert.success {
  border-color: rgba(52, 211, 153, 0.3);
  background: rgba(16, 185, 129, 0.07);
}

.alert.error {
  border-color: rgba(248, 113, 113, 0.35);
  background: rgba(239, 68, 68, 0.08);
}

pre {
  margin: 0;
  font-family: 'SFMono-Regular', Consolas, 'Liberation Mono', Menlo, monospace;
  white-space: pre-wrap;
  word-break: break-word;
}
</style>
