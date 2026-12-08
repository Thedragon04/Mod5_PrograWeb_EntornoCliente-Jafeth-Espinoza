//Parte 1
const opcionTaller = document.querySelector("#taller");
const opcionNivel = document.querySelector(
  '#inscripcion input[value="avanzada"]',
);
const radiosNiveles = document.getElementsByName("nivel");
textosNivel = {
  ninguno: "Ninguna",
  basica: "Cocino en casa",
  avanzada: "Formacion previa",
};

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
const personas = document.querySelector('#inscripcion input[type="number"]');

function nivelElegido() {
  for (const r of radioNivel) {
    if (r.checked) {
      return r.value[textosNivel.textContent];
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
