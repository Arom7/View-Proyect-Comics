<template>
  <div class="products-page">
    <div class="flex justify-between items-center mb-6">
      <h1 class="text-3xl font-bold">📦 Productos</h1>
      <button class="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700">
        + Nuevo Producto
      </button>
    </div>

    <!-- Buscador -->
    <div class="mb-6">
      <input 
        v-model="searchQuery"
        type="text" 
        placeholder="Buscar producto..."
        class="w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
      />
    </div>

    <!-- Lista de productos -->
    <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
      <ProductCard 
        v-for="product in filteredProducts" 
        :key="product.id"
        :product="product"
        @view="goToDetail"
      />
    </div>
  </div>
</template>

<script setup>
import { ref, computed, onMounted } from 'vue'
import { useRouter } from 'vue-router'
import ProductCard from '@/components/ProductCard.vue'

const router = useRouter()
const searchQuery = ref('')

const goToDetail = (productId) => {
  router.push(`/products/${productId}`)
}

</script>

<style scoped>
.products-page {
  animation: slideIn 0.3s ease-out;
}

@keyframes slideIn {
  from {
    opacity: 0;
    transform: translateY(10px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
}
</style>