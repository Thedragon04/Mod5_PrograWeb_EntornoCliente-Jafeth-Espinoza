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
  console.log(!opcionNivel.disabled);
}
opcionTaller.addEventListener("change", revisarNivel);
revisarNivel();
