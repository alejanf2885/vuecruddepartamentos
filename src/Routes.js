import { createRouter, createWebHistory } from "vue-router";
import HomeComponent from "./components/HomeComponent.vue";
import DetalleDepartamento from "./components/DetalleDepartamento.vue";
import CrearDepartamento from "./components/CrearDepartamento.vue";
import ActualizarDepartamento from "./components/ActualizarDepartamento.vue";




const myRoutes = [
    {path:'/', component:HomeComponent},
    {path:'/actualizar/:id', component:ActualizarDepartamento},
    {path:'/crear', component:CrearDepartamento},
    {path:'/departamento/:id', component:DetalleDepartamento},
 
 
    
]


const router = createRouter({
    history: createWebHistory(),
    routes: myRoutes
})

export default router;