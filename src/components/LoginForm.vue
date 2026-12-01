
<script setup>
import { ref } from 'vue'
import { obtenerToken } from '../services/api.js'

const emit = defineEmits(['sesion-iniciada'])

const correo = ref('')
const licencia = ref('')
const mensaje = ref('')
const cargando = ref(false)

async function iniciarSesion() {

  cargando.value = true
  mensaje.value = ''

  try {

    const respuesta = await obtenerToken(
      correo.value,
      licencia.value
    )

    // Comprobar la respuesta sin mostrar el token
    console.log('Campos recibidos:', Object.keys(respuesta))

    // Verificar que exista un token válido
    if (
      typeof respuesta.token !== 'string' ||
      !respuesta.token.trim()
    ) {
      throw new Error('La API no devolvió un token válido')
    }

    // Guardar el token
    localStorage.setItem('token', respuesta.token)

    // Comprobar que se guardó
    console.log(
      'Token guardado:',
      localStorage.getItem('token') !== null
    )

    mensaje.value = 'Sesión iniciada. Token guardado.'

    emit('sesion-iniciada', respuesta.token)

  } catch (error) {

    mensaje.value = 'Error: ' + error.message

    console.error('Error de inicio de sesión:', error.message)

  } finally {

    cargando.value = false

  }
}
</script>

<template>

  <h1>Acceso a la API</h1>

  <form @submit.prevent="iniciarSesion">

    <label>Correo</label>
    <input v-model="correo" type="email" required />

    <label>Licencia</label>
    <input v-model="licencia" type="password" required />

    <button type="submit" :disabled="cargando">

      {{ cargando ? 'Cargando...' : 'Obtener token' }}

    </button>

  </form>

  <p>{{ mensaje }}</p>

</template>
