<template>
  <header class="bg-gray-800 text-gray-200 p-4 my-8 mx-3 rounded-full">
    <div class="container mx-auto flex justify-between items-center">
      <div class="text-2xl flex gap-4 font-bold">
        <img src="/public/Logo_Viñeteca.png" alt="icono de prueba"  width="40px" height="40px">
        La Viñeteca
        </div>
      <nav class="flex gap-6">
        <RouterLink to="/" class="hover:text-orange-300">Catalogo</RouterLink>
        <RouterLink to="/products" class="hover:text-orange-300">Nuevo Productos</RouterLink>
        <RouterLink to="/categories" class="hover:text-orange-300">Editoriales</RouterLink>
      </nav>
      <nav class="flex gap-10">
        <RouterLink to="" class="hover:text-orange-300">
          <svg xmlns="http://www.w3.org/2000/svg" height="32px" viewBox="0 -960 960 960" width="32px" fill="#FFFFFF"><path d="M784-120 532-372q-30 24-69 38t-83 14q-109 0-184.5-75.5T120-580q0-109 75.5-184.5T380-840q109 0 184.5 75.5T640-580q0 44-14 83t-38 69l252 252-56 56ZM380-400q75 0 127.5-52.5T560-580q0-75-52.5-127.5T380-760q-75 0-127.5 52.5T200-580q0 75 52.5 127.5T380-400Z"/></svg>
        </RouterLink>
        <RouterLink to="" class="hover:text-orange-300">
          <svg xmlns="http://www.w3.org/2000/svg" height="32px" viewBox="0 -960 960 960" width="32px" fill="#FFFFFF"><path d="M223.5-103.5Q200-127 200-160t23.5-56.5Q247-240 280-240t56.5 23.5Q360-193 360-160t-23.5 56.5Q313-80 280-80t-56.5-23.5Zm400 0Q600-127 600-160t23.5-56.5Q647-240 680-240t56.5 23.5Q760-193 760-160t-23.5 56.5Q713-80 680-80t-56.5-23.5ZM246-720l96 200h280l110-200H246Zm-38-80h590q23 0 35 20.5t1 41.5L692-482q-11 20-29.5 31T622-440H324l-44 80h480v80H280q-45 0-68-39.5t-2-78.5l54-98-144-304H40v-80h130l38 80Zm134 280h280-280Z"/></svg>
        </RouterLink>
      </nav>
    </div>
  </header>
</template>

<script setup>
import { RouterLink } from 'vue-router'
</script>