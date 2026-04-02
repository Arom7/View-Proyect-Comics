<template>
  <aside class="sidebar bg-slate-900 text-white w-64 p-6">
    <h3 class="text-lg font-bold mb-6">Menú</h3>
    <nav class="space-y-4">
      <RouterLink 
        to="/" 
        active-class="bg-blue-600"
        class="block px-4 py-2 rounded hover:bg-slate-700 transition"
      >
        📊 Dashboard
      </RouterLink>
      <RouterLink 
        to="/products" 
        active-class="bg-blue-600"
        class="block px-4 py-2 rounded hover:bg-slate-700 transition"
      >
        📦 Productos
      </RouterLink>
      <RouterLink 
        to="/categories" 
        active-class="bg-blue-600"
        class="block px-4 py-2 rounded hover:bg-slate-700 transition"
      >
        🏷️ Categorías
      </RouterLink>
    </nav>
  </aside>
</template>

<script setup>
import { RouterLink } from 'vue-router'
</script>

<style scoped>
.sidebar {
  min-height: 100%;
}
</style>
