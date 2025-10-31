<template>
  <div class="fixed inset-0 flex items-center justify-center bg-black/30 backdrop-blur-sm">
    <div class="bg-white p-6 rounded shadow-lg w-96 text-center">
      <p class="mb-4 text-gray-800">¿Estás seguro de que quieres eliminar el departamento?</p>
      <div class="flex justify-center space-x-4">
        <button 
          @click="$emit('confirm')" 
          class="bg-red-500 hover:bg-red-600 text-white font-semibold py-1 px-4 rounded"
        >
          Sí
        </button>
        <button 
          @click="$emit('cancel')" 
          class="bg-gray-300 hover:bg-gray-400 text-gray-800 font-semibold py-1 px-4 rounded"
        >
          No
        </button>
      </div>
    </div>
  </div>
</template>

<script>
export default {
  name: "ConfirmacionDelete",
};
</script>

<style scoped>
</style>
