//Parte 1
const opcionTaller = document.querySelector("#taller");
const opcionNivel = document.querySelector(
  '#inscripcion input[value="avanzada"]',
);
const radiosNiveles = document.getElementsByName("nivel");

function revisarNivel() {
  const cocina = opcionTaller.value === "cocina";
  opcionNivel.disabled = cocina;

  if (cocina) {
    if (opcionNivel.checked) {
      opcionNivel.checked = false;
    }
    for (const r of radiosNiveles) {
      if (r.value === "basica") {
        r.checked = true;
      }
    }
  }
  console.log(opcionNivel.disabled);
}
opcionTaller.addEventListener("change", revisarNivel);
revisarNivel();

//Parte 2
const resumenCupo = document.createElement("p");
resumenCupo.className = "resumen-cupo";
document.querySelector(".grupo-opciones").append(resumenCupo);
const personas = document.querySelector("#inscripcion input[type=number]");
textosNivel = {
  ninguna: "Ninguna",
  basica: "Cocino en casa",
  avanzada: "Formacion previa",
};

function nivelElegido() {
  for (const r of radiosNiveles) {
    if (r.checked) {
      return textosNivel[r.value];
    }
  }
  return "";
}
function actualizarResumen() {
  taller = opcionTaller.selectedOptions[0].textContent;
  nivel = nivelElegido();
  cantidad = Number(personas.value);
  if (taller === undefined || nivel === "") {
    resumenCupo.textContent = "Eliga el taller y nivel para verlo en vivo";
    return;
  }
  resumenCupo.textContent = `${taller} · ${cantidad} cupos · ${nivel}`;
  console.log(`${taller} · ${cantidad} cupos · ${nivel}`);
}
personas.addEventListener("change", actualizarResumen);
opcionTaller.addEventListener("change", actualizarResumen);
radiosNiveles.forEach((r) => r.addEventListener("change", actualizarResumen));
actualizarResumen();
console.log(nivelElegido());

//Parte 3
const casillaAcepto = document.getElementById("acepto");
const botonEnviar = document.querySelector("#inscripcion button[type=submit]");

function actualizarEncioCT() {
  botonEnviar.disabled = !casillaAcepto.checked;
  console.log(`Boton funcional: ${!botonEnviar.disabled}`);
}
casillaAcepto.addEventListener("change", actualizarEncioCT);
actualizarEncioCT();

formulario.addEventListener("reset", () => {
  botonEnviar.disabled = true;
});
