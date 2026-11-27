<<<<<<< HEAD
//  LISTA DE COMPRAS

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



//  BOTÓN EXPLORADOR


const explorador = document.getElementById("explorador");

explorador.addEventListener("change", function () {

    if (explorador.value !== "") {
        document.querySelector(explorador.value).scrollIntoView({
            behavior: "smooth"
        });
    }

    explorador.selectedIndex = 0;

});



//  TABLA DEL 7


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



//  NOTA MÁS ALTA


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

    return `<article class="mini-tarjeta">
        <h3>${servicio.titulo}</h3>
        <p>${servicio.texto}</p>
    </article>`;

}

const listaServicios = document.getElementById("servicios-lista");

for (const servicio of servicios) {
    listaServicios.innerHTML += crearServicio(servicio);
}

console.log("Total de servicios:", servicios.length);



// FORMULARIO: REFERENCIAS Y MENSAJES


const formulario = document.querySelector("#formulario");
const exito = document.querySelector("#mensaje-exito");

function mostrarError(id, texto) {
    document.querySelector(`#error-${id}`).textContent = texto;
}

function limpiarErrores() {

    for (const error of document.querySelectorAll(".error")) {
        error.textContent = "";
    }

    exito.textContent = "";

}



// validacion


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

    if (!correo.includes("@") || !correo.includes(".")) {
        mostrarError("correo", "Escribe un correo válido.");
        return false;
    }

    return true;

}



//  CONTADOR DE CARACTERES


const campoMensaje = document.querySelector("#mensaje");
const contadorCaracteres = document.querySelector("#contador");

campoMensaje.addEventListener("input", function () {

    contadorCaracteres.textContent = `${campoMensaje.value.length} / 300`;

    localStorage.setItem("borrador", campoMensaje.value);

});



// formulario


formulario.addEventListener("submit", function (evento) {

    evento.preventDefault();

    limpiarErrores();

    const nombre = document.querySelector("#nombre").value.trim();
    const correo = document.querySelector("#correo").value.trim();
    const mensaje = campoMensaje.value.trim();

    const okNombre = validarNombre(nombre);
    const okCorreo = validarCorreo(correo);
    const okMensaje = validarMensaje(mensaje);

    if (okNombre && okCorreo && okMensaje) {

        exito.textContent = `Gracias, ${nombre}. Tu mensaje fue enviado.`;

        formulario.reset();
        contadorCaracteres.textContent = "0 / 300";

        localStorage.removeItem("borrador");

    }

});



// MODO OSCURO


const botonTema = document.querySelector("#boton-tema");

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



// guardado


if (localStorage.getItem("tema") === "oscuro") {

    document.body.classList.add("oscuro");
    botonTema.textContent = "Modo claro";

}

// borrador

const borrador = localStorage.getItem("borrador");

if (borrador !== null) {

    campoMensaje.value = borrador;
    contadorCaracteres.textContent = `${borrador.length} / 300`;

}
// arreglo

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


// tarjeta proyecto

function crearTarjeta(proyecto) {

    let etiqueta = "";

    if (proyecto.nuevo) {
        etiqueta = `<span class="etiqueta">Nuevo</span>`;
    }

    return `<article class="proyecto">${etiqueta}
        <img src="${proyecto.imagen}" alt="Captura de ${proyecto.titulo}">
        <h3>${proyecto.titulo}</h3>
        <p>${proyecto.descripcion}</p>
    </article>`;

}


// proyectos

const galeria = document.querySelector("#galeria");

for (const proyecto of proyectos) {
    galeria.innerHTML += crearTarjeta(proyecto);
}

const totalProyectos = document.querySelector("#total-proyectos");

totalProyectos.textContent = `Total: ${proyectos.length} proyectos`;

// EL ARREGLO A JSON
const proyectosJSON = JSON.stringify(proyectos);

console.log("Proyectos en JSON:", proyectosJSON);

// RECUPERAR LOS DATOS 
const proyectosRecuperados = JSON.parse(proyectosJSON);

console.log("Proyectos recuperados:", proyectosRecuperados);
=======
// este era del ayer los de lista si asi se podria llamar...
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

const explorador = document.getElementById("explorador");
//boton de exploracion tripitropi
explorador.addEventListener("change", function () {

    if (explorador.value !== "") {
        document.querySelector(explorador.value).scrollIntoView({
            behavior: "smooth"
        });
    }

    explorador.selectedIndex = 0;

});
//este es la tabla del 7 despues nose q es q xd 
for (let i = 1; i <= 12; i++) {
    console.log("7 x " + i + " = " + (7 * i));
}
// este es los aprovados
let notas = [14, 8, 17, 10, 12, 19];
let contador = 0;

for (let nota of notas) {
    if (nota >= 11) {
        contador++;
    }
}

console.log("Notas de 11 o más: " + contador);

//estes es el nota mas alta
let notass = [14, 8, 17, 10, 12, 19];
let mayor = 0;

for (let nota of notas) {
    if (nota > mayor) {
        mayor = nota;
    }
}

console.log("La nota mayor es: " + mayor);
//boton de la tarea 3
function mostrarTexto() {
    const texto = document.getElementById("textoExtra");
    const boton = document.getElementById("leerMas");

    if (texto.style.display === "none" || texto.style.display === "") {
        texto.style.display = "block";
        boton.textContent = "Leer menos";
    } else {
        texto.style.display = "none";
        boton.textContent = "Leer más";
    }
}
//nuevo tarea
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
// Modo oscuro
const botonTema = document.querySelector("#boton-tema");
botonTema.addEventListener("click", function () {
document.body.classList.toggle("oscuro");
if (document.body.classList.contains("oscuro")) {
botonTema.textContent = "Modo claro";
} else {
botonTema.textContent = "Modo oscuro";
}
});
//serviciosos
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
    return `<article class="mini-tarjeta">
        <h3>${servicio.titulo}</h3>
        <p>${servicio.texto}</p>
    </article>`;
}

const listaServicios = document.querySelector("#servicios-lista");

for (const servicio of servicios) {
    listaServicios.innerHTML += crearServicio(servicio);
}
>>>>>>> 45a96bc3f3ac607b1619e333a73f936ae3292cf8
