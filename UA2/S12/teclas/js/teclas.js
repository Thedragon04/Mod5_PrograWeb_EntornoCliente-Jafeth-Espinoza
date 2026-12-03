document.addEventListener("DOMContentLoaded", () => {
  const tecla = document.getElementById("tecla");
  const contador = document.getElementById("contador");
  let pulsadas = 0;

  document.addEventListener("keydown", (e) => {
    pulsadas++;
    tecla.textContent = `Tecla: ${e.key} código: ${e.code}`;
    contador.textContent = `Teclas pulsadas: ${pulsadas}`;
  });

  document.addEventListener("keyup", (e) => {
    console.log(`Se soltó la tecla: ${e.key}`);
  });
});
