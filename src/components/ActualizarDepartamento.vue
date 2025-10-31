<template>
  <div class="max-w-md mx-auto mt-10 p-6 bg-white rounded-lg shadow-md">
    <h2 class="text-2xl font-bold mb-6 text-center text-gray-800">
      Actualizar Departamento
    </h2>
    <form class="space-y-4">
      <div>
        <label for="numero" class="block text-gray-700 font-semibold mb-1">
          Número:
        </label>
        <input
          type="number"
          id="numero"
          v-model.number="departamento.numero"
          required
          class="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-400"
        />
      </div>

      <div>
        <label for="nombre" class="block text-gray-700 font-semibold mb-1">
          Nombre:
        </label>
        <input
          type="text"
          id="nombre"
          v-model="departamento.nombre"
          required
          class="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-400"
        />
      </div>

      <div>
        <label for="localidad" class="block text-gray-700 font-semibold mb-1">
          Localidad:
        </label>
        <input
          type="text"
          id="localidad"
          v-model="departamento.localidad"
          required
          class="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-400"
        />
      </div>

      <button
        v-on:click.prevent="actualizarDepartamento()"
        class="w-full py-2 bg-green-500 text-white font-semibold rounded-lg hover:bg-green-600 transition-colors"
      >
        Actualizar
      </button>
    </form>
  </div>
</template>

<script>
import DepartamentoService from "@/services/DepartamentoService";

const service = new DepartamentoService();

export default {
  name: "ActualizarDepartamento",
  data() {
    return {
      id: 0,
      departamento: {
        numero: null,
        nombre: "",
        localidad: "",
      },
    };
  },
  methods: {
    searchDepartamento() {
      service
        .searchDepartamento(this.id)
        .then((response) => {
          this.departamento.numero = response.numero;
          this.departamento.nombre = response.nombre;
          this.departamento.localidad = response.localidad;
        })
        .catch((error) => {
          console.error("Error al cargar departamento:", error);
        });
    },
    actualizarDepartamento() {
      service
        .updateDepartamento(this.departamento)
        .then(() => {
         
          this.$router.push("/"); 
        })
        .catch((error) => {
          console.error("Error al actualizar departamento:", error);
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
    this.id = this.$route.params.id;
    this.searchDepartamento();
  },
};
</script>

<style></style>
