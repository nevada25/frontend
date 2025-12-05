<template>
  <section class="card">
    <p class="eyebrow">Estado</p>
    <h1>Frontend funcionando correctamente</h1>
    <p class="lede">Aplicación lista para conectarse con el backend configurando la variable <code>VITE_API_URL</code>.</p>
  </section>
</template>

<script setup>
</script>

<style scoped>
.card {
  background: rgba(255, 255, 255, 0.03);
  border: 1px solid rgba(255, 255, 255, 0.08);
  border-radius: 1rem;
  padding: 1.75rem;
  box-shadow: 0 12px 40px rgba(0, 0, 0, 0.35);
}

.eyebrow {
  text-transform: uppercase;
  letter-spacing: 0.08em;
  color: #93c5fd;
  font-weight: 700;
  margin-bottom: 0.35rem;
  font-size: 0.85rem;
}

h1 {
  font-size: 1.9rem;
  margin-bottom: 0.4rem;
}

.lede {
  color: #cbd5e1;
  line-height: 1.6;
}
</style>
