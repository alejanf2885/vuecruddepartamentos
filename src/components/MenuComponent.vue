<template>
  <header class="bg-gray-900 text-white shadow-lg">
    <div
      class="container mx-auto flex flex-col md:flex-row items-center justify-between p-4"
    >
      <!-- Título -->
      <h1
        class="text-3xl font-extrabold tracking-wide text-yellow-400 mb-3 md:mb-0"
      >
        Menu
      </h1>

      <!-- Navegación -->
      <nav class="flex items-center space-x-8">
        <router-link
          to="/"
          class="hover:text-yellow-400 transition-colors duration-300 text-lg font-medium"
        >
          Inicio
        </router-link>
          <router-link
          to="/crear"
          class="hover:text-yellow-400 transition-colors duration-300 text-lg font-medium"
        >
          Crear
        </router-link>
        

       
       
      </nav>
    </div>
  </header>
</template>

<script>
export default {
    name:'MenuComponent'
}
</script>

<style>

</style>