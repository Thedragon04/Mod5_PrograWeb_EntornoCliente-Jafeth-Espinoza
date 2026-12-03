const parrafo = document.createElement("p");
const caja = document.querySelector("#calendario");
caja.appendChild(parrafo);

const filas = document.querySelectorAll("tbody tr");

filas.forEach((fila) => {
  fila.addEventListener("mouseover", () => {
    console.log("Esta el mouse encima?");
  });
  fila.addEventListener("click", () => {
    const taller = fila.querySelector("th").textContent.trim();
    const precio = fila.lastElementChild.textContent.trim();

    parrafo.textContent = `Elegido: ${taller} · ₡${precio}`;
  });
});
