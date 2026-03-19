// ===== SERVICIOS =====

window.agregarServicio = function () {

    let nombre = document.getElementById("nombreServicio").value
    let precio = parseFloat(document.getElementById("precioServicio").value)
    let fecha = document.getElementById("fechaServicio").value

    if (!nombre || !precio || !fecha) {
        alert("Completa todos los campos")
        return
    }

    let tabla = document.getElementById("tablaServicios")
    let fila = tabla.insertRow()

    fila.insertCell(0).innerText = nombre
    fila.insertCell(1).innerText = "$" + precio
    fila.insertCell(2).innerText = fecha

    // 💰 conectar con finanzas (opcional)
    if (window.ingresos !== undefined) {
        window.ingresos += precio

        let ingresosHTML = document.getElementById("totalIngresos")
        if (ingresosHTML) {
            ingresosHTML.innerText = window.ingresos
        }
    }

    // limpiar
    document.getElementById("nombreServicio").value = ""
    document.getElementById("precioServicio").value = ""
    document.getElementById("fechaServicio").value = ""
}