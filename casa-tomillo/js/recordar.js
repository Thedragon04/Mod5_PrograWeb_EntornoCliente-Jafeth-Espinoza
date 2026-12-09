const nombre_usuario = document.querySelector("#nombre");
const correo = document.querySelector("#correo");

nombre_usuario.addEventListener("input", crearObjeto);

correo.addEventListener("input", crearObjeto);

function crearObjeto() {
  const objeto = { nombre: nombre_usuario.value, correo: correo.value };
  localStorage.setItem("casatomillo.recordarjs", JSON.stringify(objeto));
}

const nombreYcorreo = localStorage.getItem("casatomillo.recordarjs");

if (nombreYcorreo !== null) {
  const datos1 = JSON.parse(nombreYcorreo);
  nombre_usuario.value = datos1.nombre;
  correo.value = datos1.correo;
}
