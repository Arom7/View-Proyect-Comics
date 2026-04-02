<template>
    <div class="px-4">
        <header class="px-4">
            <div class="flex gap-10 place-content-around">
                <div class="py-5 w-2/3 text-white">
                    <span class="inline-flex items-center rounded-md bg-orange-400/10 px-2 py-1 text-sm font-medium text-orange-500 inset-ring inset-ring-indigo-400/30"> Potencia tu coleccion </span>
                    <h1 class="text-5xl py-3">Administra y vende tus <strong class="text-orange-400"> comics y mangas.</strong></h1>
                    <p class="text-lg py-3">Una plataforma definitiva para coleccionistas y tiendas con organizacion automatica, control visual total y herramientas de ventas integradas</p>
                </div>
                <!-- Cascada de eventos -->
                <div class="w-1/3">
                    <img src="" alt="Cascada de eventos dinamica">
                </div>
            </div>
        </header>
        <main class="bg-gray-200 rounded-md">
            <div>
                <h2>Selecciona una categoria.</h2>
                <nav>

                </nav>
            </div>
            <div class="container">
                <h1 class="text-orange-400 text-lg"><strong>Catálogo de Productos.</strong></h1>
                
                <!-- Estado de carga -->
                <div v-if="loading" class="flex justify-center items-center py-12">
                    <div class="animate-spin rounded-full h-12 w-12 border-b-2 border-orange-400"></div>
                </div>

                <!-- Mensaje de error -->
                <div v-else-if="error" class="bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded">
                    {{ error }}
                    <button 
                        @click="fetchProducts"
                        class="ml-4 bg-red-500 text-white px-3 py-1 rounded hover:bg-red-600"
                    >
                        Reintentar
                    </button>
                </div>

                <!-- Grid de productos -->
                <div v-else-if="products.length > 0" class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4 py-6">
                    <ProductCard
                        v-for="product in products"
                        :key="product.id"
                        :product="product"
                        @view="goToDetail"
                    />
                </div>

                <!-- Sin productos -->
                <div v-else class="flex flex-col items-center justify-center py-12">
                    <p class="text-gray-500 text-lg mb-4">No hay productos disponibles</p>
                    <button 
                        @click="fetchProducts"
                        class="bg-orange-400 text-white px-6 py-2 rounded hover:bg-orange-500"
                    >
                        Refrescar
                    </button>
                </div>
            </div>
        </main>
    </div>
</template>

<script setup>
    import { ref, onMounted } from 'vue'
    import { useRouter } from 'vue-router'
    import ProductCard from '@/components/ProductCard.vue'
    import productService from '@/services/productService'

    const router = useRouter()
    const products = ref([])
    const loading = ref(false)
    const error = ref(null)

    // Cargar productos al montar el componente
    onMounted(async () => {
        await fetchProducts()
    })

    // Función para obtener los productos
    const fetchProducts = async () => {
        loading.value = true
        error.value = null
        try {
            const data = await productService.getAllProducts()
            products.value = data
        } catch (err) {
            error.value = 'Error al cargar los productos'
            console.error(err)
        } finally {
            loading.value = false
        }
    }

    // Navegar al detalle del producto
    const goToDetail = (productId) => {
        router.push({ name: 'ProductDetail', params: { id: productId } })
    }
</script>