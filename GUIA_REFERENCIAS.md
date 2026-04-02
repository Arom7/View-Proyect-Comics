## 📚 GUÍA DE REFERENCIAS DE COMPONENTES EN VUE.JS

### ✅ ESTRUCTURA CORRECTA ACTUAL

```
src/
├── components/              ← Componentes reutilizables
│   ├── Header.vue          ✅
│   ├── Sidebar.vue         ✅
│   ├── Footer.vue          ✅
│   ├── ProductCard.vue     ✅
│   └── CategoryCard.vue    ✅
├── layout/
│   └── MainLayout.vue      ✅ (contiene Header + Sidebar + RouterView + Footer)
├── views/                  ← Páginas/Vistas
│   ├── Dashboard.vue       ✅
│   ├── products/
│   │   ├── ProductList.vue ✅
│   │   └── ProductDetail.vue ✅
│   └── categories/
│       ├── CategoryList.vue ✅
│       └── CategoryDetail.vue ✅
├── router/
│   └── index.js            ✅ (rutas configuradas)
├── App.vue                 ✅ (solo RouterView)
└── main.js                 ✅
```

---

## 🔄 FLUJO DE REFERENCIAS

### 1️⃣ **IMPORTAR COMPONENTES EN VISTAS**

```javascript
// ✅ CORRECTO - Importación desde @/components
import ProductCard from '@/components/ProductCard.vue'
import CategoryCard from '@/components/CategoryCard.vue'

// ✅ CORRECTO - Lazy loading en router
component: () => import('@/views/products/ProductList.vue')

// ❌ INCORRECTO - Sin @ alias
import ProductCard from '../../../components/ProductCard.vue'
```

---

## 📋 EJEMPLOS DE PATRONES

### PATRÓN 1: Componente reutilizable con props y eventos

```vue
<!-- ProductCard.vue -->
<template>
  <div class="product-card" @click="handleView">
    <h3>{{ product.title }}</h3>
    <p>${{ product.price }}</p>
  </div>
</template>

<script setup>
import { defineProps, defineEmits } from 'vue'

defineProps({
  product: {
    type: Object,
    required: true,
  },
})

const emit = defineEmits(['view'])

const handleView = () => {
  emit('view', product.value.id)
}
</script>
```

**Uso en vista:**

```vue
<ProductCard v-for="product in products" :key="product.id" :product="product" @view="goToDetail" />
```

---

### PATRÓN 2: Vista que importa múltiples componentes

```vue
<!-- ProductList.vue -->
<script setup>
import { ref, computed } from 'vue'
import { useRouter } from 'vue-router'
import ProductCard from '@/components/ProductCard.vue'  ← Ruta correcta

const router = useRouter()
const products = ref([...])

const goToDetail = (id) => {
  router.push(`/products/${id}`)
}
</script>

<template>
  <div>
    <ProductCard
      v-for="product in products"
      :key="product.id"
      :product="product"
      @view="goToDetail"
    />
  </div>
</template>
```

---

### PATRÓN 3: Navigación entre rutas

```javascript
// router/index.js
const routes = [
  {
    path: '/products/:id',
    component: () => import('@/views/products/ProductDetail.vue'),
  },
]
```

**Desde un componente:**

```javascript
import { useRouter } from 'vue-router'

const router = useRouter()

// Navegar
router.push('/products/123')
router.push({ name: 'ProductDetail', params: { id: 123 } })
```

**O con RouterLink:**

```vue
<RouterLink :to="`/products/${productId}`">Ver Producto</RouterLink>
<RouterLink :to="{ name: 'ProductDetail', params: { id: productId } }">
  Ver
</RouterLink>
```

---

### PATRÓN 4: Layout con Header + Sidebar + Content

```vue
<!-- MainLayout.vue -->
<template>
  <div class="app-layout">
    <Header />
    <!-- Componente del header -->
    <div class="layout-container">
      <Sidebar />
      <!-- Componente sidebar -->
      <main>
        <RouterView />
        <!-- Aquí van las vistas (ProductList, Dashboard, etc)-->
      </main>
    </div>
    <Footer />
    <!-- Componente footer -->
  </div>
</template>

<script setup>
import { RouterView } from 'vue-router'
import Header from '@/components/Header.vue'
import Footer from '@/components/Footer.vue'
import Sidebar from '@/components/Sidebar.vue'
</script>
```

---

### PATRÓN 5: Leer parámetros de ruta

```vue
<script setup>
import { useRoute } from 'vue-router'

const route = useRoute()

// Obtener parámetro dinámico
console.log(route.params.id) // /products/123 → 123

// Obtener query string
console.log(route.query.search) // /products?search=spider → "spider"
</script>
```

---

## 🎯 CHECKLIST DE REFERENCIAS

- ✅ Usar `@/components` para componentes reutilizables
- ✅ Usar `@/views` para páginas
- ✅ Usar `@/layout` para layouts
- ✅ Lazy loading en rutas: `() => import('@/views/...')`
- ✅ Props para datos Down (PC → Hijo)
- ✅ Emits para eventos Up (Hijo → PC)
- ✅ useRouter() para navegación programática
- ✅ useRoute() para acceder a parámetros

---

## 🚀 PRÓXIMOS PASOS

1. Integrar Pinia para estado global (user, products, etc)
2. Crear servicios en `services/` para llamadas a API
3. Agregar composables en `composables/` para lógica reutilizable
4. Crear componentes UI básicos (Button, Input, Modal, etc)
