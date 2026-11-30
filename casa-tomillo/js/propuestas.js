// propuestas.js

const seccion = document.getElementById("propuestas");
const tarjetas = document.getElementsByClassName("tarjeta");
const titulos = document.querySelectorAll(".tarjeta-titulo");
const caja = document.getElementById("propuestas");
const parrafos = caja.getElementsByTagName("p");

console.log(`Tarjetas en la página: ${tarjetas.length}`);
titulos.forEach((titulo) => {
  console.log(`Título: ${titulo.textContent}`);
});
console.log(`Párrafos en la sección: ${parrafos.length}`);

const primerDato = document.querySelector(".tarjeta-dato");
if (primerDato) {
  primerDato.innerHTML = "4 sesiones · <strong>₡68 000</strong>";
}

const aviso = document.createElement("p");
aviso.textContent = "Matrícula abierta: ₡10 000 por persona.";
seccion.append(aviso);
