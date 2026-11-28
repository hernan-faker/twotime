// LISTA DE COMPRAS

let compras = ["arroz", "pollo", "papa"];

console.log("Primer producto:", compras[0]);
console.log("Cantidad de productos:", compras.length);

compras.push("limón");

console.log("Lista completa:", compras);
console.log("Último producto:", compras[compras.length - 1]);

console.log("¿Tiene pollo?", compras.includes("pollo"));
console.log("¿Tiene pescado?", compras.includes("pescado"));

compras[2] = "camote";

console.log("Lista actualizada:", compras);


// BOTÓN EXPLORADOR

const explorador = document.getElementById("explorador");

if (explorador) {
    explorador.addEventListener("change", function () {
        if (explorador.value !== "") {
            document.querySelector(explorador.value)?.scrollIntoView({
                behavior: "smooth"
            });
        }

        explorador.selectedIndex = 0;
    });
}


// TABLA DEL 7

for (let i = 1; i <= 12; i++) {
    console.log("7 x " + i + " = " + (7 * i));
}


// CONTAR NOTAS APROBADAS

let notas = [14, 8, 17, 10, 12, 19];
let contador = 0;

for (let nota of notas) {
    if (nota >= 11) {
        contador++;
    }
}

console.log("Notas de 11 o más: " + contador);


// NOTA MÁS ALTA

let notass = [14, 8, 17, 10, 12, 19];
let mayor = 0;

for (let nota of notass) {
    if (nota > mayor) {
        mayor = nota;
    }
}

console.log("La nota mayor es: " + mayor);


// BOTÓN LEER MÁS / LEER MENOS

function mostrarTexto() {
    const texto = document.getElementById("textoExtra");
    const boton = document.getElementById("leerMas");

    if (!texto || !boton) return;

    if (texto.style.display === "none" || texto.style.display === "") {
        texto.style.display = "block";
        boton.textContent = "Leer menos";
    } else {
        texto.style.display = "none";
        boton.textContent = "Leer más";
    }
}


// CARRITO DE COMPRAS

const carrito = [
    { nombre: "Cuaderno", precio: 8 },
    { nombre: "Mochila", precio: 65 },
    { nombre: "Lapicero", precio: 2 },
    { nombre: "Calculadora", precio: 45 }
];

let precio = 0;

for (let producto of carrito) {
    precio += producto.precio;
}

console.log(`El precio total es: S/ ${precio}`);


// SERVICIOS GENERADOS CON JAVASCRIPT

const servicios = [
    {
        titulo: "Páginas web",
        texto: "Sitios informativos claros y ordenados."
    },
    {
        titulo: "Diseño adaptable",
        texto: "Páginas que se ven bien en el celular."
    },
    {
        titulo: "Mantenimiento",
        texto: "Actualización de textos e imágenes."
    },
    {
        titulo: "Soporte técnico",
        texto: "Ayuda y solución de problemas en páginas web."
    }
];

function crearServicio(servicio) {
    return `
        <article class="mini-tarjeta">
            <h3>${servicio.titulo}</h3>
            <p>${servicio.texto}</p>
        </article>
    `;
}

const listaServicios = document.getElementById("servicios-lista");

if (listaServicios) {
    for (const servicio of servicios) {
        listaServicios.innerHTML += crearServicio(servicio);
    }
}

console.log("Total de servicios:", servicios.length);


// FORMULARIO: REFERENCIAS

const formulario = document.querySelector("#formulario");
const exito = document.querySelector("#mensaje-exito");

const campoNombre = document.querySelector("#nombre");
const campoCorreo = document.querySelector("#correo");
const campoMensaje = document.querySelector("#mensaje");

const contadorCaracteres = document.querySelector("#contador");


// MOSTRAR ERRORES

function mostrarError(id, texto) {
    const elemento = document.querySelector(`#error-${id}`);

    if (elemento) {
        elemento.textContent = texto;
    }
}

function limpiarErrores() {
    for (const error of document.querySelectorAll(".error")) {
        error.textContent = "";
    }

    if (exito) {
        exito.textContent = "";
    }
}


// VALIDACIONES

function validarNombre(nombre) {
    if (nombre.length < 3) {
        mostrarError("nombre", "Escribe al menos 3 letras.");
        return false;
    }

    return true;
}

function validarMensaje(mensaje) {
    if (mensaje.length < 10) {
        mostrarError("mensaje", "Escribe al menos 10 caracteres.");
        return false;
    }

    return true;
}

function validarCorreo(correo) {
    const formatoCorreo = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!formatoCorreo.test(correo)) {
        mostrarError("correo", "Escribe un correo válido.");
        return false;
    }

    return true;
}


// CONTADOR DE CARACTERES

if (campoMensaje && contadorCaracteres) {
    campoMensaje.addEventListener("input", function () {
        contadorCaracteres.textContent =
            `${campoMensaje.value.length} / 300`;

        localStorage.setItem("borrador", campoMensaje.value);
    });
}


// FORMULARIO

if (formulario && campoNombre && campoCorreo && campoMensaje && exito) {
    formulario.addEventListener("submit", function (evento) {
        evento.preventDefault();

        limpiarErrores();

        const nombre = campoNombre.value.trim();
        const correo = campoCorreo.value.trim();
        const mensaje = campoMensaje.value.trim();

        const okNombre = validarNombre(nombre);
        const okCorreo = validarCorreo(correo);
        const okMensaje = validarMensaje(mensaje);

        if (okNombre && okCorreo && okMensaje) {
            exito.textContent =
                `Gracias, ${nombre}. Tu mensaje fue registrado correctamente.`;

            formulario.reset();

            if (contadorCaracteres) {
                contadorCaracteres.textContent = "0 / 300";
            }

            localStorage.removeItem("borrador");
        }
    });
}


// MODO OSCURO

const botonTema = document.querySelector("#boton-tema");

if (botonTema) {
    if (localStorage.getItem("tema") === "oscuro") {
        document.body.classList.add("oscuro");
        botonTema.textContent = "Modo claro";
    }

    botonTema.addEventListener("click", function () {
        document.body.classList.toggle("oscuro");

        if (document.body.classList.contains("oscuro")) {
            botonTema.textContent = "Modo claro";
            localStorage.setItem("tema", "oscuro");
        } else {
            botonTema.textContent = "Modo oscuro";
            localStorage.setItem("tema", "claro");
        }
    });
}


// RECUPERAR BORRADOR

const borrador = localStorage.getItem("borrador");

if (borrador !== null && campoMensaje) {
    campoMensaje.value = borrador;

    if (contadorCaracteres) {
        contadorCaracteres.textContent =
            `${borrador.length} / 300`;
    }
}


// GALERÍA DE PROYECTOS

const proyectos = [
    {
        titulo: "1x1x1x1",
        descripcion: "Un ser consumido por el odio...",
        imagen: "img/1x1x1x1.png",
        nuevo: true
    },
    {
        titulo: "John Doe",
        descripcion: "Un hombre corrupto sin recuerdos y ni de su propia esposa...",
        imagen: "img/JohnDoe.png",
        nuevo: true
    },
    {
        titulo: "Noli",
        descripcion: "Un hacker consumido por la avaricia...",
        imagen: "img/Noli.png",
        nuevo: true
    }
];


// CREAR TARJETAS DE PROYECTOS

function crearTarjeta(proyecto) {
    let etiqueta = "";

    if (proyecto.nuevo) {
        etiqueta = `<span class="etiqueta">Nuevo</span>`;
    }

    return `
        <article class="proyecto">
            ${etiqueta}
            <img
                src="${proyecto.imagen}"
                alt="Imagen de ${proyecto.titulo}"
                loading="lazy"
            >
            <h3>${proyecto.titulo}</h3>
            <p>${proyecto.descripcion}</p>
        </article>
    `;
}


// MOSTRAR PROYECTOS

const galeria = document.querySelector("#galeria");
const totalProyectos = document.querySelector("#total-proyectos");

if (galeria) {
    for (const proyecto of proyectos) {
        galeria.innerHTML += crearTarjeta(proyecto);
    }
}

if (totalProyectos) {
    totalProyectos.textContent =
        `Total: ${proyectos.length} proyectos`;
}


// CONVERTIR EL ARREGLO A JSON

const proyectosJSON = JSON.stringify(proyectos);

console.log("Proyectos en JSON:", proyectosJSON);


// RECUPERAR LOS DATOS JSON

const proyectosRecuperados = JSON.parse(proyectosJSON);

console.log("Proyectos recuperados:", proyectosRecuperados);