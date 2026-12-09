const parrafo = document.createElement("p");
const caja = document.querySelector("#calendario");
caja.appendChild(parrafo);

const filas = document.querySelectorAll("tbody tr");

filas.forEach((fila, i) => {
  fila.addEventListener("mouseover", () => {
    /* console.log(); */
    fila.classList.add("encima");
  });
  fila.addEventListener("mouseout", () => {
    /* console.log(); */
    fila.classList.remove("encima");
  });
  fila.addEventListener("click", () => {
    filas.forEach((todasFilas) => {
      todasFilas.classList.remove("seleccionada");
    });
    fila.classList.add("seleccionada");

    const nivel = fila.querySelector("th").textContent.trim();
    const precio = fila.lastElementChild.textContent.trim();

    console.log(`Elegido: ${nivel} · filas seleccionadas: ${1}`);
    parrafo.textContent = `Elegido: ${nivel} · ₡${precio}`;

    //S15
    objetoFila = { fila: i, nivel: nivel, precio: precio };
    const filaElegida = JSON.stringify(objetoFila);
    localStorage.setItem("casatomillo.recordar", filaElegida);
  });
});
const guardado = localStorage.getItem("casatomillo.recordar");

if (guardado !== null) {
  const datos = JSON.parse(guardado);
  const filaConservada = filas[datos.fila];

  if (filaConservada) {
    filaConservada.classList.add("seleccionada");
    parrafo.textContent = `Elegido: ${datos.nivel} · ₡${datos.precio} (Conservado)`;
  }
}
