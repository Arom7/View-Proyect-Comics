<template>
  <div class="category-card bg-white p-4 rounded-lg shadow hover:shadow-lg transition cursor-pointer">
    <div class="bg-gradient-to-br from-blue-100 to-purple-100 h-32 rounded flex flex-col items-center justify-center mb-3">
      <span class="text-5xl mb-2">{{ category.icon }}</span>
    </div>
    <h3 class="font-bold text-lg mb-1 text-center">{{ category.name }}</h3>
    <p class="text-sm text-gray-600 text-center">{{ category.count }} productos</p>
  </div>
</template>

<script setup>
import { defineProps } from 'vue'

defineProps({
  category: {
    type: Object,
    required: true,
    validator: (obj) => obj.id && obj.name && obj.icon
  }
})
</script>

<style scoped>
.category-card {
  transition: all 0.3s ease;
}

.category-card:hover {
  transform: translateY(-6px);
  box-shadow: 0 12px 24px rgba(0, 0, 0, 0.15);
}
</style>