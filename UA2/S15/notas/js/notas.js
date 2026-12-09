const campo = document.querySelector("#nota");
const botonAgregar = document.getElementById("agregar");
const botonBorrar = document.getElementById("borrar");
const inputNota = document.querySelector("#nota");
const lista = document.querySelector("#lista");
const cuenta = document.querySelector("#cuenta");

const CLAVE_NOTAS = "casatomillo.notas";

const guardado = localStorage.getItem(CLAVE_NOTAS);
let notas = guardado === null ? [] : JSON.parse(guardado);

function mostrar() {
  lista.innerHTML = "";

  notas.forEach((nota) => {
    const li = document.createElement("li");
    li.textContent = `${nota.texto} (${nota.hora})`;
    lista.append(li);
  });

  cuenta.textContent = `Notas guardadas: ${notas.length}`;
}

botonAgregar.addEventListener("click", () => {
  const texto = inputNota.value.trim();
  if (texto === "") return;

  const hora = new Date().toLocaleTimeString("es-CR");
  notas.push({ texto, hora });

  localStorage.setItem(CLAVE_NOTAS, JSON.stringify(notas));
  inputNota.value = "";
  inputNota.focus();
  mostrar();
});

botonBorrar.addEventListener("click", () => {
  notas = [];
  localStorage.removeItem(CLAVE_NOTAS);
  mostrar();
});

mostrar();
