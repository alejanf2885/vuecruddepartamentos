<template>
  <div class="p-6">
    <h1 class="text-3xl font-bold mb-6 text-gray-800">Detalle Departamento</h1>
    <button class="bg-green-500 px-3 text-white rounded-full hover:cursor-pointer" @click="() => $router.push('/')">Volver</button>
    <div v-if="departamento" class="bg-white shadow-md rounded-lg p-6 max-w-md mx-auto">
        <p class="mb-2"><span class="font-semibold text-gray-700">Número:</span> {{ departamento.numero }}</p>
        <p class="mb-2"><span class="font-semibold text-gray-700">Nombre:</span> {{ departamento.nombre }}</p>
        <p class="mb-2"><span class="font-semibold text-gray-700">Localidad:</span> {{ departamento.localidad }}</p>
    </div>
    <div v-else class="bg-white shadow-md rounded-lg p-6 max-w-md mx-auto text-gray-500">
        Cargando departamento...
    </div>
  </div>
</template>

<script>
import DepartamentoService from '@/services/DepartamentoService';

const service = new DepartamentoService()

export default {
  name: "DetalleDepartamento",
  data() {
    return {
        id: 0,
        departamento: null
    }
  },
  methods: {
    searchDepartamento() {
        service.searchDepartamento(this.id).then(response => {
            this.departamento = response
            console.log(response)
        })
        .catch(error => {
            console.error("Error al cargar departamento:", error);
        });
    },
  },
  watch: {
    "$route.params.id"(nextVal, oldVal) {
      if (nextVal !== oldVal) {
        this.id = nextVal;
        this.searchDepartamento();
      }
    },
  },
  mounted() {
    this.id = this.$route.params.id
    this.searchDepartamento()
  }
};
</script>

<style>

</style>
