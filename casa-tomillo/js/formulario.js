const opcionesNivel = document.getElementsByName("nivel");
console.log(`Opciones de nivel: ${opcionesNivel.length}`);
opcionesNivel.forEach((opcion) => {
  console.log(`value de una opción: ${opcion.value}`);
});

const inputs = document.getElementsByTagName("input");
console.log(`Campos <input> en la página: ${inputs.length}`);

const opcionesTaller = document.querySelectorAll("#taller option");
const talleres = Array.from(opcionesTaller).filter(
  (op) => op.value !== "" && !op.disabled,
);

console.log(`Talleres en la lista: ${talleres.length}`);
if (talleres.length > 0) {
  console.log(`Primer taller: ${talleres[0].textContent.trim()}`);
}
