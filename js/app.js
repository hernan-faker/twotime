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