//vista.js - Vista: Muestra los datos(por ahora en consola)
class VisitaReservas {
  //recibe la lista de reservas del modelo y la escribe em el <ol>
  mostrar(lista) {
    //el <ol> id="lista-reservas"
    const ol = document.getElementById("lista-reservas");
    //vaciar el ol para no repetir reservas
    ol.innerHTML = "";
    //r: cada reserva (objeto Reserva del modelo)
    lista.forEach((r) => {
      const li = document.createElement("li");
      //el texto: cliente y servicio de la reserva
      li.textContent = `${r.cliente} . ${r.servicio}`;
      //lo agrega al final de <ol>
      ol.append(li);
    });
  }
  //Recibe el total de ingresos y los va escribir es <p id="ingresos"
  mostrarIngresos(monto) {
    const p = document.getElementById("ingresos");
    const m = monto.toLocaleString("es-CR");
    //innerHTML porque lleva la etiqueta <strong>
    p.innerHTML = `Ingresos: <strong>¢${m}<strong>`;
  }
  error(texto) {
    const aviso = document.getElementById("aviso-reservas");
    // textContent: solo texto, en la página
    aviso.textContent = texto;
    //pintar de rojo el mensaje de error
    aviso.classList.add("aviso-error"); //S13 estilo por clase
    // y también en rojo en la consola, para quien programa
    console.error(texto);
  }
  //NUEVO (S13) lo llama el CONTROLADOR en reservar() si el modelo acepto la reserva
  //metodo nuevo lo llama el controlador para borrar el aviso si la reserva es valida
  limpiarAviso() {
    const aviso = document.getElementById("aviso-reservas");
    aviso.textContent = "";
    //quita el rojo y deja el aspecto normal
    aviso.classList.remove("aviso-error");
  }
}
