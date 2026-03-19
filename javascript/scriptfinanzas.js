// -----FINANZAS----- //

window.ingresos = 0
window.egresos = 0

function agregarMovimiento() {

    let tipo = document.getElementById("tipo").value
    let concepto = document.getElementById("concepto").value
    let monto = parseFloat(document.getElementById("monto").value)
    let fecha = document.getElementById("fecha").value

    if (isNaN(monto) || monto <= 0) {
        alert("Ingresa un monto válido")
        return
    }

    let tabla = document.getElementById("tablaMovimientos")
    if (!tabla) return

    let fila = tabla.insertRow()

    fila.insertCell(0).innerText = tipo
    fila.insertCell(1).innerText = concepto
    fila.insertCell(2).innerText = monto
    fila.insertCell(3).innerText = fecha

    if (tipo === "ingreso") {
        window.ingresos += monto
    } else {
        window.egresos += monto
    }

    document.getElementById("totalIngresos").innerText = window.ingresos
    document.getElementById("totalEgresos").innerText = window.egresos
    document.getElementById("totalCostos").innerText = window.egresos

    let utilidad = window.ingresos - window.egresos
    document.getElementById("utilidad").innerText = utilidad

    // limpiar
    document.getElementById("concepto").value = ""
    document.getElementById("monto").value = ""
    document.getElementById("fecha").value = ""
}

function calcularEquilibrio() {

    let costosFijos = parseFloat(document.getElementById("costosFijos").value)
    let precioVenta = parseFloat(document.getElementById("precioVenta").value)
    let costoVariable = parseFloat(document.getElementById("costoVariable").value)

    if (precioVenta <= costoVariable) {
        alert("El precio debe ser mayor al costo variable")
        return
    }

    let resultado = costosFijos / (precioVenta - costoVariable)

    document.getElementById("resultadoEquilibrio").innerText = resultado.toFixed(2)
}