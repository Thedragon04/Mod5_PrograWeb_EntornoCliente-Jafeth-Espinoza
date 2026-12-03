const formulario = document.querySelector("#inscripcion form");

//Submit se pulsa para enviar solicitud
formulario.addEventListener("submit", (evento) => {
  //cancelar el envio normal
  evento.preventDefault();
  const nombre = document.getElementById("nombre").value.trim(); // tomo los dos value atraves de un id
  const cantidad = document.getElementById("personas").value.trim();
  //registra la incripcion inscrip.inscribir, llama al controlador y crea la incripcion y se la pasa al modelo
  inscrip.inscribir(nombre, Number(cantidad)); //Cambio su tipo de dato a numero ya que es lo que tiene que recibir modelo una vez se lo pase el controlador
  //redibuja la lista. el controlador le entrega al modelo y el modelo a la vista
  inscrip.actualizar();
  formulario.reset(); //limpia el formulario para la proxima solicitud
});
