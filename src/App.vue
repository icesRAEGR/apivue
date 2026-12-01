
<script setup>
import { ref } from 'vue'

import LoginForm from './components/LoginForm.vue'
import PerfilUsuario from './components/PerfilUsuario.vue'
import ListaItems from './components/ListaItems.vue'
import DetalleItem from './components/DetalleItem.vue'
import FormularioItem from './components/FormularioItem.vue'


// Variables principales
const token = ref(localStorage.getItem('token'))

const itemSeleccionado = ref(null)

const mostrarFormulario = ref(false)

const itemEditando = ref(null)

const recargarPerfil = ref(0)


// Iniciar sesión
function alIniciarSesion(nuevoToken) {

    token.value = nuevoToken
}


// Cerrar sesión
function alCerrarSesion() {

    localStorage.removeItem('token')

    token.value = null
    itemSeleccionado.value = null

    cerrarFormulario()
}


// Ver detalle
function verDetalle(id) {

    itemSeleccionado.value = id
}


// Regresar a la lista
function volverALista() {

    itemSeleccionado.value = null
}


// Abrir formulario vacío
function nuevoItem() {

    itemEditando.value = null

    mostrarFormulario.value = true
}


// Abrir formulario de edición
function editarItem(item) {

    itemEditando.value = item

    mostrarFormulario.value = true
}


// Cerrar formulario
function cerrarFormulario() {

    mostrarFormulario.value = false

    itemEditando.value = null
}


// Después de guardar un producto
function alGuardar() {

    cerrarFormulario()

    recargarPerfil.value++
}


// Después de eliminar un producto
function alEliminar() {

    recargarPerfil.value++
}
</script>


<template>

    <template v-if="token">

        <PerfilUsuario
            :key="recargarPerfil"
            @sesion-cerrada="alCerrarSesion"
        />


        <FormularioItem
            v-if="mostrarFormulario"
            :item="itemEditando"
            @guardado="alGuardar"
            @cancelar="cerrarFormulario"
        />


        <DetalleItem
            v-else-if="itemSeleccionado"
            :id="itemSeleccionado"
            @volver="volverALista"
        />


        <ListaItems
            v-else
            @ver-detalle="verDetalle"
            @nuevo="nuevoItem"
            @editar="editarItem"
            @eliminado="alEliminar"
        />

    </template>


    <LoginForm
        v-else
        @sesion-iniciada="alIniciarSesion"
    />

</template>
