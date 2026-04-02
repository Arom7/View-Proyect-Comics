<template>
  <div class="product-detail">
    <button 
      @click="goBack"
      class="mb-6 text-blue-600 hover:text-blue-800 flex items-center gap-2"
    >
      ← Volver a Productos
    </button>

    <div class="grid grid-cols-2 gap-6">
      <!-- Imagen -->
      <div class="bg-gray-200 h-96 rounded-lg flex items-center justify-center text-6xl">
        📘
      </div>

      <!-- Detalles -->
      <div>
        <h1 class="text-4xl font-bold mb-2">{{ product.title }}</h1>
        <p class="text-gray-600 mb-4">Categoría: {{ product.category }}</p>
        <p class="text-3xl font-bold text-blue-600 mb-4">${{ product.price }}</p>
        
        <div class="mb-6">
          <p class="text-gray-700">
            Esta es la descripción del cómic. Aquí iría toda la información detallada del producto.
          </p>
        </div>

        <button class="bg-green-600 text-white px-6 py-3 rounded-lg hover:bg-green-700 mr-3">
          🛒 Agregar al carrito
        </button>
        <button class="bg-gray-300 text-gray-700 px-6 py-3 rounded-lg hover:bg-gray-400">
          ❤️ Favorito
        </button>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, onMounted } from 'vue'
import { useRouter, useRoute } from 'vue-router'

const router = useRouter()
const route = useRoute()

const product = ref({
  id: route.params.id,
  title: 'Spider-Man #1',
  category: 'Marvel',
  price: 15.99
})

const goBack = () => {
  router.push('/products')
}

onMounted(() => {
  console.log('ProductDetail cargado para ID:', route.params.id)
  // Aquí traerías los datos del producto por ID desde API
})
</script>

<style scoped>
.product-detail {
  animation: fadeIn 0.4s ease-in;
}

@keyframes fadeIn {
  from { opacity: 0; }
  to { opacity: 1; }
}
</style>