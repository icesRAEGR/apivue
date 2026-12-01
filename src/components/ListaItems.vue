
<script setup>
import { ref, onMounted } from 'vue'
import { obtenerItems, eliminarItem } from '../services/api.js'


// Eventos
const emit = defineEmits([
    'ver-detalle',
    'nuevo',
    'editar',
    'eliminado'
])


// Variables
const items = ref([])
const meta = ref(null)
const busqueda = ref('')
const pagina = ref(1)
const cargando = ref(true)
const error = ref('')


// Cargar los productos
async function cargarItems() {

    cargando.value = true
    error.value = ''

    try {

        const respuesta = await obtenerItems(
            busqueda.value,
            pagina.value
        )

        items.value = respuesta.data
        meta.value = respuesta.meta

    } catch (e) {

        error.value = e.message

    } finally {

        cargando.value = false

    }
}


// Buscar productos
function buscar() {

    pagina.value = 1
    cargarItems()
}


// Limpiar búsqueda
function limpiarBusqueda() {

    busqueda.value = ''
    buscar()
}


// Cambiar de página
function irAPagina(numero) {

    pagina.value = numero
    cargarItems()
}


// Eliminar un producto
async function borrar(item) {

    const confirmado = confirm(
        `¿Eliminar "${item.name}"? Esta acción no se puede deshacer.`
    )

    if (!confirmado) return

    try {

        await eliminarItem(item.id)

        // Regresar de página si era el último item
        if (
            items.value.length === 1 &&
            pagina.value > 1
        ) {
            pagina.value--
        }

        await cargarItems()

        emit('eliminado')

    } catch (e) {

        error.value = e.message

    }
}


onMounted(cargarItems)
</script>


<template>

    <h2>Mis items</h2>


    <button @click="emit('nuevo')">
        + Nuevo item
    </button>


    <form @submit.prevent="buscar">

        <input
            v-model="busqueda"
            type="search"
            placeholder="Buscar por nombre"
        />

        <button type="submit">
            Buscar
        </button>

        <button
            type="button"
            @click="limpiarBusqueda"
        >
            Limpiar
        </button>

    </form>


    <p v-if="cargando">
        Cargando items...
    </p>

    <p v-else-if="error">
        Error: {{ error }}
    </p>

    <p v-else-if="items.length === 0">
        No hay items para mostrar.
    </p>


    <template v-else>

        <table>

            <thead>
                <tr>
                    <th>Nombre</th>
                    <th>Precio</th>
                    <th>Cantidad</th>
                    <th></th>
                </tr>
            </thead>

            <tbody>

                <tr
                    v-for="item in items"
                    :key="item.id"
                >

                    <td>{{ item.name }}</td>

                    <td>
                        ${{ Number(item.price).toFixed(2) }}
                    </td>

                    <td>{{ item.quantity }}</td>

                    <td>

                        <button
                            @click="emit('ver-detalle', item.id)"
                        >
                            Ver detalle
                        </button>

                        <button
                            @click="emit('editar', item)"
                        >
                            Editar
                        </button>

                        <button
                            @click="borrar(item)"
                        >
                            Eliminar
                        </button>

                    </td>

                </tr>

            </tbody>

        </table>


        <p>

            <button
                :disabled="pagina <= 1"
                @click="irAPagina(pagina - 1)"
            >
                Anterior
            </button>

            Página {{ meta.page }} de {{ meta.total_pages }}
            ({{ meta.total }} items)

            <button
                :disabled="pagina >= meta.total_pages"
                @click="irAPagina(pagina + 1)"
            >
                Siguiente
            </button>

        </p>

    </template>

</template>
