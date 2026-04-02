<template>
  <div class="product-card bg-white p-4 rounded-lg shadow hover:shadow-lg transition cursor-pointer" @click="handleClick">
    <div class="bg-gray-200 h-40 rounded mb-3 flex items-center justify-center">
      📘
    </div>
    <h3 class="font-bold text-lg mb-1">{{ product.title }}</h3>
    <p class="text-sm text-gray-600 mb-2">{{ product.category }}</p>
    <div class="flex justify-between items-center">
      <span class="text-xl font-bold text-blue-600">${{ product.price }}</span>
      <button 
        @click.stop="handleView"
        class="bg-blue-500 text-white px-3 py-1 rounded text-sm hover:bg-blue-600"
      >
        Ver
      </button>
    </div>
  </div>
</template>

<script setup>
import { defineProps, defineEmits } from 'vue'

defineProps({
  product: {
    type: Object,
    required: true
  }
})

const emit = defineEmits(['view'])

const handleClick = () => {
  console.log('Producto clickeado:', product.title)
}

const handleView = () => {
  emit('view', product.id)
}
</script>

<style scoped>
.product-card {
  transition: all 0.3s ease;
}

.product-card:hover {
  transform: translateY(-4px);
}
</style>