class ControladorGrupo {
  constructor(modelo, vista) {
    this.modelo = modelo;
    this.vista = vista;
  }
  inscribir(nombres, personas) {
    const nueva = new Inscripcion(nombres, personas);
    if (!this.modelo.agregar(nueva)) {
      this.vista.error(`No hay cupos para ${nombres} (${personas})`);
    }
  }
  actualizar() {
    console.log(`${this.modelo.taller} · ${this.modelo.ocupados()} de 8`);
    this.vista.mostrar(this.modelo.lista);
  }
}
