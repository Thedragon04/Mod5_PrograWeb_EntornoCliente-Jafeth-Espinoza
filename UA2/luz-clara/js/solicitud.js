//Solicitud.js - El formulario crea reservas (final de contacto.html)

//El <form> que esta dentro de <section id="solicitud">
const formulario = document.querySelector("#solicitud form");
//la lista Tipo sesion select id
const tipoSesion = document.getElementById("tipo");
// Objeto que funciona como tabla de precios
const precioTipo = { retrato: 45000, producto: 30000, evento: 120000 };
//Crea un texto de ayuda
const ayudaTipo = document.createElement("small");
//le coloca una clasepara que se visualice igual
ayudaTipo.className = "campo-ayuda";
//agregar al selector padre
tipoSesion.parentElement.append(ayudaTipo);
//callback
tipoSesion.addEventListener("change", () => {
  const precio1 = precioTipo[tipoSesion.value];
  if (precio1 === undefined) {
    ayudaTipo.textContent = ""; //sin el precio se borra la ayuda
    return;
  }
  ayudaTipo.textContent = `Desde ¢${precio1.toLocaleString("es-CR")}`;
});

//Submit se pulsa para enviar solicitud
formulario.addEventListener("submit", (evento) => {
  //cancelar el envio normal
  evento.preventDefault();
  const cliente1 = document.getElementById("nombre").value.trim();
  //el value de la opcion elegida
  const tipo = tipoSesion.value;
  //texto de la opcion elegida
  const servicio = tipoSesion.selectedOptions[0].textContent;
  //registra la reserva reservas.reserva, llama al controlador y crea la reserva  y se la pasa al modelo
  reservas.reservar(cliente1, servicio, precioTipo[tipo]);
  //redibuja la lista. el controlador le entrega al modelo y el modelo a la vista
  reservas.actualizar();
  reservas.guardar(); //guardar lo de controlador en localStrorage S15
  formulario.reset(); //limpia el formulario para la proxima solicitud
  //borrar la ayuda de precio
  ayudaTipo.textContent = "";
});

//PARTE C: (S15) Al cargar la pagina recupere las reservar guardadas
//dejar formulario vacio

if (reservas.cargar()) {
  reservas.actualizar();
  console.log("Reservas recuperados de localStorage");
}
