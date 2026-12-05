
/* =====================================
   GLOW BEAUTY - TIENDA DE MAQUILLAJE
   ===================================== */

let carrito = [];
let favoritos = [];
let categoriaActual = "";
let productos = [];

const listaCarrito = document.getElementById("lista-carrito");
const totalElemento = document.getElementById("total");
const listaFavoritos = document.getElementById("lista-favoritos");
const buscador = document.getElementById("buscador");
const mensajeBusqueda = document.getElementById("mensaje-busqueda");
const mensajeCompra = document.getElementById("mensaje-compra");
const contenedorProductos = document.getElementById("contenedor-productos");

// =====================================
// NAVEGACIÓN ENTRE SECCIONES
// =====================================

const seccionesPagina = [
    "inicio",
    "categorias",
    "productos",
    "favoritos",
    "carrito",
    "acerca-de"
];

function mostrarSeccion(id) {

    seccionesPagina.forEach(nombre => {

        const seccion = document.getElementById(nombre);

        if (seccion) {
            seccion.hidden = true;
        }

    });

    if (id === "categorias") {

        document.getElementById("categorias").hidden = false;
        document.getElementById("productos").hidden = false;

    } else {

        const seleccionada = document.getElementById(id);

        if (seleccionada) {
            seleccionada.hidden = false;
        }

    }

    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });

}

// Enlaces del menú
document.querySelectorAll('.menu a[href^="#"]').forEach(enlace => {

    enlace.addEventListener("click", function(evento) {

        evento.preventDefault();

        const id = this.getAttribute("href").substring(1);

        mostrarSeccion(id);

        history.replaceState(null, "", "#" + id);

    });

});

// Botón Ver categorías
document.querySelectorAll('a[href="#categorias"]').forEach(enlace => {

    enlace.addEventListener("click", function(evento) {

        evento.preventDefault();

        mostrarSeccion("categorias");

        history.replaceState(null, "", "#categorias");

    });

});

// Mostrar sección inicial
const seccionInicial = window.location.hash.substring(1);

if (seccionesPagina.includes(seccionInicial)) {
    mostrarSeccion(seccionInicial);
} else {
    mostrarSeccion("inicio");
}

// =====================================
// CARGAR PRODUCTOS DESDE MYSQL
// =====================================

async function cargarProductos() {

    try {

        const respuesta = await fetch("productos_api.php");

        if (!respuesta.ok) {
            throw new Error("No se pudieron cargar los productos");
        }

        productos = await respuesta.json();

        mostrarProductos();
        mostrarFavoritos();

    } catch (error) {

        console.error("Error:", error);

        mensajeBusqueda.textContent =
            "No se pudieron cargar los productos.";

    }

}

// =====================================
// FORMATO DE PRECIOS
// =====================================

function formatoPrecio(precio) {

    return Number(precio).toLocaleString("es-MX", {
        style: "currency",
        currency: "MXN"
    });

}

// =====================================
// MOSTRAR PRODUCTOS
// =====================================

function mostrarProductos() {

    contenedorProductos.innerHTML = "";

    if (categoriaActual === "") {

        mensajeBusqueda.textContent =
            "Selecciona una categoría para ver sus productos.";

        return;

    }

    const texto = buscador.value.toLowerCase().trim();

    const filtrados = productos.filter(producto => {

        const categoriaProducto =
            String(producto.categoria).trim().toLowerCase();

        const categoriaSeleccionada =
            categoriaActual.trim().toLowerCase();

        const coincideCategoria =
            categoriaSeleccionada === "todos" ||
            categoriaProducto === categoriaSeleccionada;

        const coincideBusqueda =
            String(producto.nombre).toLowerCase().includes(texto);

        return coincideCategoria && coincideBusqueda;

    });

    if (filtrados.length === 0) {

        mensajeBusqueda.textContent =
            "No encontramos productos en esta categoría con ese nombre.";

        return;

    }

    mensajeBusqueda.textContent = "";

    filtrados.forEach(producto => {

        const tarjeta = document.createElement("article");
        tarjeta.className = "producto";
        tarjeta.dataset.nombre = producto.nombre.toLowerCase();

        // BOTÓN FAVORITO
        const esFavorito = favoritos.includes(producto.nombre);

        const botonFavorito = document.createElement("button");

        botonFavorito.className =
            "favorito " + (esFavorito ? "activo" : "");

        botonFavorito.dataset.accion = "favorito";
        botonFavorito.dataset.producto = producto.nombre;
        botonFavorito.textContent = esFavorito ? "♥" : "♡";

        botonFavorito.setAttribute(
            "aria-label",
            "Agregar " + producto.nombre + " a favoritos"
        );

        // IMAGEN DEL PRODUCTO
        const contenedorImagen = document.createElement("div");
        contenedorImagen.className = "imagen-producto";

        const imagen = document.createElement("img");

        imagen.src = producto.imagen;
        imagen.alt = producto.nombre;

        imagen.onerror = function() {
            imagen.style.display = "none";
            contenedorImagen.textContent = "💄";
        };

        contenedorImagen.appendChild(imagen);

        // CATEGORÍA
        const categoria = document.createElement("p");

        categoria.className = "categoria-producto";
        categoria.textContent = producto.categoria;

        // NOMBRE
        const nombre = document.createElement("h3");
        nombre.textContent = producto.nombre;

        // PRECIO
        const precio = document.createElement("p");

        precio.className = "precio";
        precio.textContent = formatoPrecio(producto.precio);

        // BOTÓN CARRITO
        const botonCarrito = document.createElement("button");

        botonCarrito.className = "boton agregar-carrito";
        botonCarrito.dataset.accion = "carrito";
        botonCarrito.dataset.nombre = producto.nombre;
        botonCarrito.dataset.precio = producto.precio;
        botonCarrito.textContent = "Agregar al carrito";

        tarjeta.append(
            botonFavorito,
            contenedorImagen,
            categoria,
            nombre,
            precio,
            botonCarrito
        );

        contenedorProductos.appendChild(tarjeta);

    });

}

// =====================================
// SELECCIONAR CATEGORÍAS
// =====================================

document.querySelectorAll(".categoria[data-categoria]").forEach(boton => {

    boton.addEventListener("click", () => {

        categoriaActual = boton.dataset.categoria;

        document.getElementById("productos").hidden = false;

        buscador.value = "";

        document.getElementById("titulo-productos").textContent =
            "Productos de " + categoriaActual;

        document.getElementById("descripcion-productos").textContent =
            "Descubre nuestros productos de esta categoría.";

        mostrarProductos();

        document.getElementById("productos").scrollIntoView({
            behavior: "smooth",
            block: "start"
        });

    });

});

// =====================================
// AGREGAR AL CARRITO Y FAVORITOS
// =====================================

contenedorProductos.addEventListener("click", evento => {

    const boton = evento.target.closest("button");

    if (!boton) return;

    // AGREGAR AL CARRITO
    if (boton.dataset.accion === "carrito") {

        const nombre = boton.dataset.nombre;
        const precio = Number(boton.dataset.precio);

        const existente = carrito.find(
            producto => producto.nombre === nombre
        );

        if (existente) {

            existente.cantidad++;

        } else {

            carrito.push({
                nombre: nombre,
                precio: precio,
                cantidad: 1
            });

        }

        mensajeCompra.textContent = "";

        mostrarCarrito();

        boton.textContent = "¡Agregado! ✓";

        setTimeout(() => {

            if (boton.isConnected) {
                boton.textContent = "Agregar al carrito";
            }

        }, 1000);

    }

    // AGREGAR O QUITAR FAVORITOS
    if (boton.dataset.accion === "favorito") {

        const nombre = boton.dataset.producto;

        if (favoritos.includes(nombre)) {

            favoritos = favoritos.filter(
                producto => producto !== nombre
            );

        } else {

            favoritos.push(nombre);

        }

        mostrarProductos();
        mostrarFavoritos();

    }

});

// =====================================
// MOSTRAR CARRITO
// =====================================

function mostrarCarrito() {

    listaCarrito.innerHTML = "";

    if (carrito.length === 0) {

        listaCarrito.innerHTML =
            "<p>Tu carrito está vacío.</p>";

        totalElemento.textContent = formatoPrecio(0);

        return;

    }

    carrito.forEach((producto, indice) => {

        const elemento = document.createElement("div");
        elemento.className = "item-carrito";

        const informacion = document.createElement("div");

        const nombre = document.createElement("h3");
        nombre.textContent = producto.nombre;

        const precio = document.createElement("p");

        precio.textContent = formatoPrecio(
            producto.precio * producto.cantidad
        );

        informacion.append(nombre, precio);

        const controles = document.createElement("div");
        controles.className = "controles-cantidad";

        // DISMINUIR
        const menos = document.createElement("button");

        menos.textContent = "−";

        menos.setAttribute(
            "aria-label",
            "Disminuir cantidad"
        );

        menos.addEventListener("click", () => {
            cambiarCantidad(indice, -1);
        });

        // CANTIDAD
        const cantidad = document.createElement("span");
        cantidad.textContent = producto.cantidad;

        // AUMENTAR
        const mas = document.createElement("button");

        mas.textContent = "+";

        mas.setAttribute(
            "aria-label",
            "Aumentar cantidad"
        );

        mas.addEventListener("click", () => {
            cambiarCantidad(indice, 1);
        });

        // ELIMINAR
        const eliminar = document.createElement("button");

        eliminar.className = "eliminar-producto";
        eliminar.textContent = "×";

        eliminar.setAttribute(
            "aria-label",
            "Eliminar producto"
        );

        eliminar.addEventListener("click", () => {
            eliminarProducto(indice);
        });

        controles.append(menos, cantidad, mas, eliminar);

        elemento.append(informacion, controles);

        listaCarrito.appendChild(elemento);

    });

    calcularTotal();

}

// =====================================
// CAMBIAR CANTIDAD Y ELIMINAR
// =====================================

function cambiarCantidad(indice, cambio) {

    carrito[indice].cantidad += cambio;

    if (carrito[indice].cantidad <= 0) {
        carrito.splice(indice, 1);
    }

    mostrarCarrito();

}

function eliminarProducto(indice) {

    carrito.splice(indice, 1);

    mostrarCarrito();

}

// =====================================
// CALCULAR TOTAL
// =====================================

function calcularTotal() {

    const total = carrito.reduce((suma, producto) => {

        return suma + producto.precio * producto.cantidad;

    }, 0);

    totalElemento.textContent = formatoPrecio(total);

}

// =====================================
// VACIAR CARRITO
// =====================================

document.getElementById("vaciar-carrito").addEventListener("click", () => {

    carrito = [];

    mostrarCarrito();

    mensajeCompra.textContent = "";

});

// =====================================
// MOSTRAR FAVORITOS CON IMÁGENES
// =====================================

function mostrarFavoritos() {

    listaFavoritos.innerHTML = "";

    if (favoritos.length === 0) {

        listaFavoritos.innerHTML =
            "<p>Todavía no tienes productos favoritos.</p>";

        return;

    }

    favoritos.forEach(nombre => {

        // BUSCAR EL PRODUCTO EN MYSQL
        const producto = productos.find(
            p => p.nombre === nombre
        );

        if (!producto) return;

        // TARJETA
        const tarjeta = document.createElement("div");
        tarjeta.className = "item-favorito";

        // IMAGEN
        const imagen = document.createElement("img");

        imagen.src = producto.imagen;
        imagen.alt = producto.nombre;
        imagen.className = "imagen-favorito";

        imagen.onerror = function() {
            imagen.style.display = "none";
        };

        // NOMBRE
        const titulo = document.createElement("h3");

        titulo.textContent = "💗 " + producto.nombre;

        // PRECIO
        const precio = document.createElement("p");

        precio.textContent = formatoPrecio(producto.precio);

        // BOTÓN QUITAR
        const boton = document.createElement("button");

        boton.className = "boton boton-secundario";
        boton.textContent = "Quitar de favoritos";

        boton.addEventListener("click", () => {

            favoritos = favoritos.filter(
                p => p !== nombre
            );

            mostrarProductos();
            mostrarFavoritos();

        });

        tarjeta.append(
            imagen,
            titulo,
            precio,
            boton
        );

        listaFavoritos.appendChild(tarjeta);

    });

}

// =====================================
// BUSCADOR
// =====================================

buscador.addEventListener("input", mostrarProductos);

// =====================================
// FINALIZAR COMPRA
// =====================================

document.getElementById("comprar").addEventListener("click", () => {

    if (carrito.length === 0) {

        mensajeCompra.textContent =
            "Agrega productos al carrito antes de continuar.";

        return;

    }

    mensajeCompra.textContent =
        "¡Gracias por visitar Glow Beauty! Esta es una demostración escolar; la compra no se ha realizado.";

});

// =====================================
// INICIAR PÁGINA
// =====================================

cargarProductos();

mostrarCarrito();

mostrarFavoritos();
