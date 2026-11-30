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
  }

  error(texto) {
    const aviso = document.getElementById("aviso-grupo");
    aviso.textContent = texto;
    console.error(texto);
  }
}
