// ===== CENTRO DE COMPUTO =====

// ACCESO
window.registrarAcceso = function () {

    let usuario = document.getElementById("usuario")?.value
    let equipo = document.getElementById("equipo")?.value
    let hora = document.getElementById("entrada")?.value

    if (!usuario || !equipo || !hora) {
        alert("Completa los campos")
        return
    }

    let tabla = document.getElementById("tablaAcceso")
    if (!tabla) return

    let fila = tabla.insertRow()

    fila.insertCell(0).innerText = usuario
    fila.insertCell(1).innerText = equipo
    fila.insertCell(2).innerText = hora

    // limpiar
    document.getElementById("usuario").value = ""
    document.getElementById("equipo").value = ""
    document.getElementById("entrada").value = ""
}


// INVENTARIO
window.agregarEquipo = function () {

    let nombre = document.getElementById("nombreEquipo")?.value
    let tipo = document.getElementById("tipoEquipo")?.value
    let estado = document.getElementById("estadoEquipo")?.value

    if (!nombre || !tipo) {
        alert("Completa los campos")
        return
    }

    let tabla = document.getElementById("tablaInventario")
    if (!tabla) return

    let fila = tabla.insertRow()

    fila.insertCell(0).innerText = nombre
    fila.insertCell(1).innerText = tipo
    fila.insertCell(2).innerText = estado

    // limpiar
    document.getElementById("nombreEquipo").value = ""
    document.getElementById("tipoEquipo").value = ""
}


// MANTENIMIENTO
window.registrarMantenimiento = function () {

    let equipo = document.getElementById("equipoMantenimiento")?.value
    let tipo = document.getElementById("tipoMantenimiento")?.value
    let fecha = document.getElementById("fechaMantenimiento")?.value

    if (!equipo || !fecha) {
        alert("Completa los campos")
        return
    }

    let tabla = document.getElementById("tablaMantenimiento")
    if (!tabla) return

    let fila = tabla.insertRow()

    fila.insertCell(0).innerText = equipo
    fila.insertCell(1).innerText = tipo
    fila.insertCell(2).innerText = fecha

    // limpiar
    document.getElementById("equipoMantenimiento").value = ""
    document.getElementById("fechaMantenimiento").value = ""
}