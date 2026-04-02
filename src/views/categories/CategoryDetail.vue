<template>
  <div class="category-detail">
    <button 
      @click="goBack"
      class="mb-6 text-blue-600 hover:text-blue-800 flex items-center gap-2"
    >
      ← Volver a Categorías
    </button>

    <h1 class="text-3xl font-bold mb-6">{{ category.name }}</h1>

    <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
      <ProductCard 
        v-for="product in categoryProducts" 
        :key="product.id"
        :product="product"
        @view="goToProduct"
      />
    </div>
  </div>
</template>

<script setup>
import { ref, onMounted } from 'vue'
import { useRouter, useRoute } from 'vue-router'
import ProductCard from '@/components/ProductCard.vue'

const router = useRouter()
const route = useRoute()

const category = ref({
  id: route.params.id,
  name: 'Marvel Comics',
  icon: '🦸'
})

const categoryProducts = ref([
  { id: 1, title: 'Spider-Man #1', price: 15.99, category: 'Marvel' },
  { id: 2, title: 'X-Men #50', price: 12.99, category: 'Marvel' },
  { id: 3, title: 'Avengers #100', price: 18.99, category: 'Marvel' }
])

const goBack = () => {
  router.push('/categories')
}

const goToProduct = (productId) => {
  router.push(`/products/${productId}`)
}

onMounted(() => {
  console.log('CategoryDetail cargado para ID:', route.params.id)
})
</script>

<style scoped>
.category-detail {
  animation: fadeIn 0.4s ease-in;
}

@keyframes fadeIn {
  from { opacity: 0; }
  to { opacity: 1; }
}
</style>