const pendientes = document.querySelectorAll("#pendientes li");

const contador = document.getElementById("resumen");

function actualizar() {
  const hecha = document.querySelectorAll("#pendientes li.hecha").length;
  const total = pendientes.length;
  contador.textContent = `Completadas: ${hecha} de ${total}`;
}

pendientes.forEach((tarea) => {
  tarea.addEventListener("click", () => {
    tarea.classList.toggle("hecha");
    actualizar();
  });
});
actualizar();
