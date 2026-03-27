// Esta función se activa cuando haces clic en una tarjeta
function detalle(proyecto) {
    console.log("Cargando detalles de: " + proyecto);
    alert("Has seleccionado el proyecto: " + proyecto + "\n\nDesarrollado por Miguel Bohorquez para la Facultad de Ingeniería.");
}

// Mensaje en consola para verificar que el archivo cargó
window.onload = function() {
    console.log("El script de Miguel se ha ejecutado correctamente.");
};