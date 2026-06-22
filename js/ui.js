//funcion que actualiza el contador de productos en la nav
export const actualizarContador = (carrito) => {
    const contador = document.getElementById("contador-carrito");
    if(contador){
        contador.textContent = carrito.length;
    }
}

export const mostrarMensaje = (mensaje) => {
    alert(mensaje);
}