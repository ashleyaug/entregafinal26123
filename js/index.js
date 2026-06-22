import {agregarAlCarrito} from "./funcionesCarrito.js";
import {obtenerCarrito} from "./storage.js";
import {actualizarContador} from "./ui.js";

// Funcion que se ocupa de renderizar las tarjetas de producto
const renderizarProductos = () => {
    // Agarramos el div para meter las tarjetas
    const contenedor = document.getElementById("contenedor-tarjetas");

    fetch("./data/productos.json")
        .then((response) => response.json())
        .then((data) => {
            data.forEach((producto) => {
                const tarjeta = document.createElement("article");
                tarjeta.classList.add("card");

                const img = document.createElement("img");
                img.src = `./${producto.img}`;
                img.alt = producto.nombre;

                const titulo = document.createElement("h3");
                titulo.textContent = producto.nombre;

                const genero = document.createElement("p");
                genero.textContent = `Género: ${producto.genero}`;

                const precio = document.createElement("p");
                precio.textContent = `Precio: $${producto.precio}`;

                const boton = document.createElement("button");
                boton.classList.add("btn");
                boton.textContent = "Agregar al carrito";

                boton.addEventListener("click", () => {
                    agregarAlCarrito(producto);
                });

                // Estructura de la tarjeta
                tarjeta.appendChild(img);
                tarjeta.appendChild(titulo);
                tarjeta.appendChild(genero);
                tarjeta.appendChild(precio);
                tarjeta.appendChild(boton);    

                // Agregamos la tarjeta al DOM
                contenedor.appendChild(tarjeta);
            });
        })
        .catch((error) => console.log(error));
};

document.addEventListener("DOMContentLoaded", () => {
    const carrito = obtenerCarrito();
    actualizarContador(carrito);
    renderizarProductos();
});
