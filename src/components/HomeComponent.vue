<template>
  <div class="p-6 bg-gray-100 min-h-screen">
    <h1 class="text-3xl font-bold mb-6 text-center text-gray-800">Esto es Home</h1>

    <div class="overflow-x-auto">
      <table class="min-w-full bg-white shadow-md rounded-lg overflow-hidden">
        <thead class="bg-blue-500 text-white">
          <tr>
            <th class="py-3 px-6 text-left">Número</th>
            <th class="py-3 px-6 text-left">Nombre</th>
            <th class="py-3 px-6 text-left">Localidad</th>
            <th class="py-3 px-6 text-left">Acciones</th>
          </tr>
        </thead>
        <tbody>
          <tr
            v-for="dep in departamentos"
            :key="dep.numero"
            class="border-b hover:bg-gray-100"
          >
            <td class="py-3 px-6">{{ dep.numero }}</td>
            <td class="py-3 px-6">{{ dep.nombre }}</td>
            <td class="py-3 px-6">{{ dep.localidad }}</td>
            <td class="py-3 px-6 space-x-2">
              <button
                @click="() => $router.push('/departamento/' + dep.numero)"
                class="bg-green-500 hover:bg-green-600 text-white font-semibold py-1 px-4 rounded"
              >
                Ver Detalles
              </button>
              <button
                @click="() => $router.push('/actualizar/' + dep.numero)"
                class="bg-orange-500 hover:bg-orange-600 text-white font-semibold py-1 px-4 rounded"
              >
                Actualizar
              </button>
              <button
                @click="abrirConfirmacion(dep.numero)"
                class="bg-red-500 hover:bg-red-600 text-white font-semibold py-1 px-4 rounded"
              >
                Eliminar
              </button>
            </td>
          </tr>
          <tr v-if="departamentos.length === 0">
            <td colspan="4" class="text-center py-4 text-gray-500">
              No hay departamentos disponibles
            </td>
          </tr>
        </tbody>
      </table>
    </div>

    <!-- Modal de confirmación -->
    <ConfirmacionDelete 
      v-if="mostrarConfirmacion" 
      @confirm="confirmarDelete" 
      @cancel="cancelarDelete"
    />
  </div>
</template>

<script>
import DepartamentoService from "@/services/DepartamentoService";
import ConfirmacionDelete from "./ConfirmacionDelete.vue";

const service = new DepartamentoService();

export default {
  name: "HomeComponent",
  components: { ConfirmacionDelete  },
  data() {
    return {
      departamentos: [],
      mostrarConfirmacion: false,
      departamentoAEliminar: null,
    };
  },
  mounted() {
    service.getDepartamentos().then((resolve) => {
      this.departamentos = resolve;
    });
  },
  methods: {
    abrirConfirmacion(id) {
      this.departamentoAEliminar = id;
      this.mostrarConfirmacion = true;
    },
    confirmarDelete() {
      service.deleteDepartamento(this.departamentoAEliminar).then(() => {
        service.getDepartamentos().then((resolve) => {
          this.departamentos = resolve;
        });
        this.mostrarConfirmacion = false;
        this.departamentoAEliminar = null;
      });
    },
    cancelarDelete() {
      this.mostrarConfirmacion = false;
      this.departamentoAEliminar = null;
    },
  },
};
</script>
