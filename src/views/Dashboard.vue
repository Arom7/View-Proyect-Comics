<template>
  <div class="dashboard">
    <h1 class="text-3xl font-bold mb-6">📊 Dashboard</h1>
    
    <div class="grid grid-cols-3 gap-4">
      <div class="bg-blue-100 p-6 rounded-lg">
        <h3 class="text-lg font-semibold">Productos</h3>
        <p class="text-3xl font-bold text-blue-600">124</p>
      </div>
      <div class="bg-green-100 p-6 rounded-lg">
        <h3 class="text-lg font-semibold">Categorías</h3>
        <p class="text-3xl font-bold text-green-600">8</p>
      </div>
      <div class="bg-purple-100 p-6 rounded-lg">
        <h3 class="text-lg font-semibold">Usuarios</h3>
        <p class="text-3xl font-bold text-purple-600">42</p>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, onMounted } from 'vue'

// Datos simulados (luego vendrán del store o API)
const stats = ref({
  products: 124,
  categories: 8,
  users: 42
})

onMounted(() => {
  console.log('Dashboard cargado')
})
</script>

<style scoped>
.dashboard {
  animation: fadeIn 0.3s ease-in;
}

@keyframes fadeIn {
  from { opacity: 0; }
  to { opacity: 1; }
}
</style>
