const lista = document.createElement("ul");
const parrafo_ = document.createElement("p");
const tabla = document.querySelector("#calendario");

tabla.append(lista);
tabla.append(parrafo_);

fetch("data/talleres.json")
  .then((respuesta) => respuesta.json())
  .then((datos) => {
    const conCupo = datos.talleres
      .filter((taller) => taller.cupos > 0)
      .sort((a, b) => a.precio - b.precio);

    const textos = conCupo.map(
      (taller) =>
        `${taller.taller} ${taller.nivel} ${taller.precio} - ${taller.cupos} cupos`,
    );
    lista.innerHTML = "";
    textos.forEach((texto) => {
      const li = document.createElement("li");
      li.textContent = texto;
      lista.append(li);
    });
    const cuposLibres = conCupo.reduce(
      (suma, taller) => suma + taller.cupos,
      0,
    );
    const primerPanaderia = conCupo.find(
      (taller) => taller.taller === "Panadería",
    );
    const detallePanaderia = primerPanaderia
      ? `Panaderia mas barata: ${primerPanaderia.nivel}`
      : "Sin Panaderia mas barata";
    parrafo_.textContent = `${conCupo.length} talleres con cupo · ${cuposLibres} cupos libres · ${detallePanaderia}`;
    console.log(primerPanaderia);
  });
