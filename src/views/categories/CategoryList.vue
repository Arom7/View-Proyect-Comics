<template>
  <div class="categories-page">
    <h1 class="text-3xl font-bold mb-6">🏷️ Categorías</h1>

    <div class="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
      <CategoryCard 
        v-for="category in categories" 
        :key="category.id"
        :category="category"
        @click="goToCategory(category.id)"
      />
    </div>
  </div>
</template>

<script setup>
import { ref, onMounted } from 'vue'
import { useRouter } from 'vue-router'
import CategoryCard from '@/components/CategoryCard.vue'

const router = useRouter()

const categories = ref([
  { id: 1, name: 'Marvel', icon: '🦸', count: 45 },
  { id: 2, name: 'DC', icon: '🌙', count: 38 },
  { id: 3, name: 'Manga', icon: '🎌', count: 92 },
  { id: 4, name: 'Otros', icon: '📚', count: 29 }
])

const goToCategory = (categoryId) => {
  router.push(`/categories/${categoryId}`)
}

onMounted(() => {
  console.log('CategoryList montado')
})
</script>

<style scoped>
.categories-page {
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