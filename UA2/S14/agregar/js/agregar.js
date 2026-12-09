const boton = document.getElementById("agregar");
const campo = document.querySelector("input");
const lista = document.getElementById("ideas");

campo.addEventListener("input", revisarBoton);
revisarBoton();
function revisarBoton() {
  boton.disabled = campo.value.trim() === "";
}

boton.addEventListener("click", () => {
  let li = document.createElement("li");
  li.append(campo.value);
  lista.append(li);
  campo.value = "";
});
