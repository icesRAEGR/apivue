
// Dirección base de la API de prácticas
const API_URL = 'https://rubrika.mx/api/v1'


// ==========================================
// ENTREGABLE 2 - OBTENER TOKEN
// ==========================================

export async function obtenerToken(correo, licencia) {

    const respuesta = await fetch(`${API_URL}/auth/token`, {
        method: 'POST',

        headers: {
            'Content-Type': 'application/json',
            'Accept': 'application/json'
        },

        body: JSON.stringify({
            email: correo,
            license_key: licencia
        })
    })

    const datos = await respuesta.json()

    if (!respuesta.ok) {
        throw new Error(
            datos.error || 'No se pudo obtener el token'
        )
    }

    return datos
}


// ==========================================
// ENTREGABLE 3 - CONSULTAR PERFIL
// ==========================================

export async function obtenerPerfil() {

    const token = localStorage.getItem('token')

    if (!token) {
        throw new Error(
            'No hay token guardado. Inicia sesión primero.'
        )
    }

    const respuesta = await fetch(`${API_URL}/me`, {
        method: 'GET',

        headers: {
            'Authorization': `Bearer ${token}`,
            'Content-Type': 'application/json',
            'Accept': 'application/json'
        }
    })

    // Comprobar si el token expiró
    if (respuesta.status === 401) {

        localStorage.removeItem('token')

        throw new Error(
            'Tu token no es válido o ya expiró. Vuelve a iniciar sesión.'
        )
    }

    const datos = await respuesta.json()

    if (!respuesta.ok) {
        throw new Error(
            datos.error || 'No se pudo consultar el perfil'
        )
    }

    return datos
}


// ==========================================
// ENTREGABLE 4 - PETICIONES CON TOKEN
// ==========================================

async function peticionConToken(ruta, opciones = {}) {

    const token = localStorage.getItem('token')

    if (!token) {
        throw new Error(
            'No hay token guardado. Inicia sesión primero.'
        )
    }

    const respuesta = await fetch(`${API_URL}${ruta}`, {

        ...opciones,

        headers: {
            'Authorization': `Bearer ${token}`,
            'Content-Type': 'application/json',
            'Accept': 'application/json'
        }
    })

    // Token inválido o expirado
    if (respuesta.status === 401) {

        localStorage.removeItem('token')

        throw new Error(
            'Tu token no es válido o ya expiró. Vuelve a iniciar sesión.'
        )
    }

    // Respuesta sin contenido
    if (respuesta.status === 204) {
        return null
    }

    const datos = await respuesta.json()

    if (!respuesta.ok) {
        throw new Error(
            datos.error || `Error ${respuesta.status}`
        )
    }

    return datos
}


// ==========================================
// ENTREGABLE 4 - LISTADO DE ITEMS
// ==========================================

export async function obtenerItems(busqueda = '', pagina = 1) {

    const parametros = new URLSearchParams({
        page: pagina,
        per_page: 5
    })

    // Agregar parámetro de búsqueda
    if (busqueda) {
        parametros.append('q', busqueda)
    }

    return peticionConToken(`/items?${parametros}`)
}


// ==========================================
// ENTREGABLE 4 - DETALLE DE UN ITEM
// ==========================================

export async function obtenerItem(id) {

    return peticionConToken(`/items/${id}`)
}
