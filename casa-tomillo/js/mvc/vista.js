// vista.js
class VistaGrupo {
  mostrar(grupo) {
    grupo.forEach((r) => {
      console.log(`- ${r.nombre}: ${r.personas}`);
    });
  }

  error(texto) {
    console.error(texto);
  }
}
