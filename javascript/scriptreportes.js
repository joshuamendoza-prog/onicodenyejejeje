function generarReporte() {

    let ingresos = window.ingresos || 0
    let egresos = window.egresos || 0
    let utilidad = ingresos - egresos

    let inventario = document.querySelectorAll("#tablaInventario tr").length - 1
    let accesos = document.querySelectorAll("#tablaAcceso tr").length - 1

    document.getElementById("repIngresos").innerText = ingresos
    document.getElementById("repEgresos").innerText = egresos
    document.getElementById("repUtilidad").innerText = utilidad
    document.getElementById("repInventario").innerText = inventario
    document.getElementById("repAccesos").innerText = accesos
}