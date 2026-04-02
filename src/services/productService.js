import axios from 'axios'

// Configura la URL base de tu API aquí
const API_BASE_URL = import.meta.env.VITE_API_URL || 'http://127.0.0.1:8080/comics/api';  
console.log(API_BASE_URL);

const apiClient = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
})

export const productService = {
  /**
   * Obtiene todos los productos
   * @returns {Promise} Lista de productos
   */
  async getAllProducts() {
    try {
      const response = await apiClient.get('/products')
      return response.data
    } catch (error) {
      console.error('Error obteniendo productos:', error)
      throw error
    }
  },

  /**
   * Obtiene un producto por ID
   * @param {number} id - ID del producto
   * @returns {Promise} Datos del producto
   */
  async getProductById(id) {
    try {
      const response = await apiClient.get(`/products/${id}`)
      return response.data
    } catch (error) {
      console.error(`Error obteniendo producto ${id}:`, error)
      throw error
    }
  },

  /**
   * Obtiene productos por categoría
   * @param {string} category - Nombre de la categoría
   * @returns {Promise} Lista de productos de la categoría
   */
  async getProductsByCategory(category) {
    try {
      const response = await apiClient.get(`/products/category/${category}`)
      return response.data
    } catch (error) {
      console.error(`Error obteniendo productos de ${category}:`, error)
      throw error
    }
  },

  /**
   * Crea un nuevo producto (solo admin)
   * @param {Object} productData - Datos del producto
   * @returns {Promise} Producto creado
   */
  async createProduct(productData) {
    try {
      const response = await apiClient.post('/products', productData)
      return response.data
    } catch (error) {
      console.error('Error creando producto:', error)
      throw error
    }
  },

  /**
   * Actualiza un producto (solo admin)
   * @param {number} id - ID del producto
   * @param {Object} productData - Datos a actualizar
   * @returns {Promise} Producto actualizado
   */
  async updateProduct(id, productData) {
    try {
      const response = await apiClient.put(`/products/${id}`, productData)
      return response.data
    } catch (error) {
      console.error(`Error actualizando producto ${id}:`, error)
      throw error
    }
  },

  /**
   * Elimina un producto (solo admin)
   * @param {number} id - ID del producto
   * @returns {Promise}
   */
  async deleteProduct(id) {
    try {
      const response = await apiClient.delete(`/products/${id}`)
      return response.data
    } catch (error) {
      console.error(`Error eliminando producto ${id}:`, error)
      throw error
    }
  },
}

export default productService
