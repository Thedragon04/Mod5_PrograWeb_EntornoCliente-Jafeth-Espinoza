// vista.js
class VistaGrupo {
  mostrar(grupo) {
    const estado = document.getElementById("estado-grupo");
    const linea = `${grupo.taller} · ${grupo.ocupados()} de 8`;
    const ul = document.getElementById("lista-grupo");
    ul.innerHTML = "";
    grupo.lista.forEach((r) => {
      console.log(`- ${r.nombre}: ${r.personas}`);
      const li = document.createElement("li");
      li.innerHTML = `${r.nombre}: <strong>${r.personas}<strong>`;
      ul.append(li);
    });
    estado.textContent = linea;
    console.log(linea);
    const lleno = grupo.ocupados() < 8;
    estado.classList.toggle("grupo-abierto", lleno);
    estado.classList.toggle("grupo-lleno", !lleno);
    /*     if (grupo.ocupados() < 8) {
      estado.classList.toggle("grupo-abierto", lleno);
    } else {
      estado.classList.toggle("grupo-lleno", !lleno);
    } */
  }

  error(texto) {
    const aviso = document.getElementById("aviso-grupo");
    aviso.textContent = texto;
    aviso.classList.add("aviso-error");
    console.error(texto);
  }

  limpiarAviso() {
    const aviso = document.getElementById("aviso-grupo");
    aviso.textContent = "";
    aviso.classList.remove("aviso-error");
  }
}
