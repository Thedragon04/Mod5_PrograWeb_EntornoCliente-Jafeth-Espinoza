const modelo = new Grupo("Masa Madre");
const vista = new VistaGrupo();
const inscrip = new ControladorGrupo(modelo, vista);

inscrip.inscribir("Marta Solis", 3);
inscrip.inscribir("Jorge Vega", 4);
inscrip.inscribir("Elena Ruiz", 2);
inscrip.actualizar();
