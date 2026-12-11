// app.js - Rutas Ticas (ESQUELETO DE APOYO)
// Complete cada sección en orden. Las pistas dicen QUÉ hacer;
// usted escribe el código.
// Pruebe con Live Server y la consola (F12) después de cada sección.
// ---------- Elementos de la página (YA ESTÁN LISTOS)
const filtro = document.getElementById("filtro");
const listaCatalogo = document.getElementById("lista-catalogo");
const resumenCatalogo = document.getElementById("resumen-catalogo");
const formulario = document.getElementById("formulario");
const cliente = document.getElementById("cliente");
const selItem = document.getElementById("item");
const cantidad = document.getElementById("cantidad");
const extra = document.getElementById("extra");
const estimado = document.getElementById("estimado");
const enviar = document.getElementById("enviar");
const listaRegistros = document.getElementById("lista-registros");
const textoUbicacion = document.getElementById("texto-ubicacion");

// ---------- Datos
const CLAVE_REGISTROS = "rutas-ticas.registros";
const CLAVE_UBICACION = "rutas-ticas.ubicacion";
let catalogo = []; // se llena con el JSON
let registros = []; // objetos Registro

// Formato de colones: 18500 → "₡18 500"
const colones = (n) => `₡${n.toLocaleString("es-CR")}`;

// switch: devuelve el nombre visible de cada categoría
function nombreCategoria(categoria) {
  // Pista: switch (categoria) {
  //   case "playa": return "Playa"; … default: … }
  switch (categoria) {
    case "playa":
      return "Playa";
    case "montana":
      return "Montaña";
    case "ciudad":
      return "Ciudad";
    default:
      return "Otro";
  }
}

// ---------- 1. Catálogo
function mostrarCatalogo() {
  // a) elegidos = catalogo.filter(…) según filtro.value ("todos" o categoría)
  //filtra por el value de filtro
  const elegidos = catalogo.filter(
    (x) => filtro.value === "todos" || x.categoria === filtro.value,
  );
  // b) destacado = catalogo.find(…) con x.destacado
  //busca el destacado que este en true
  const destacado = catalogo.find((x) => x.destacado);
  // c) vaciar la lista (innerHTML = "") y recorrer elegidos con for…of:
  listaCatalogo.innerHTML = "";

  for (const x of elegidos) {
    //Crea un li y lo añade a la listacatalago revisa si esta agotado lo tacha y le pone al final (agotado)
    const li = document.createElement("li");
    //    crear un <li> con: nombre · categoría · precio
    li.textContent = `${x.nombre} · ${nombreCategoria(x.categoria)} · ${colones(x.precio)}`;
    //    si NO está disponible: classList.add("agotado") y agregar " (agotado)"
    if (!x.disponible) {
      li.classList.add("agotado");
      li.textContent += " (agotado)";
    }
    //    si es el destacado: classList.add("destacado") y prepend;
    if (x === destacado) {
      li.classList.add("destacado");
      listaCatalogo.prepend(li);
    } else {
      listaCatalogo.append(li); //si no, append
    }
  }
  // d) disponibles = elegidos.filter(…); suma con reduce; promedio redondeado
  const disponibles = elegidos.filter((x) => x.disponible);
  // Suma todos los precios con reduce
  const suma = disponibles.reduce((s, x) => s + x.precio, 0);
  const promedio =
    disponibles.length > 0 ? Math.round(suma / disponibles.length) : 0; // muestra el promedio dependiendo de cada filtro mostrado
  // e) resumen: "N disponibles · promedio ₡X"
  resumenCatalogo.textContent = `${disponibles.length} disponibles · promedio ${colones(promedio)}`;
}

function llenarSelect() {
  // Por cada disponible: crear <option> con value = codigo
  //crea las opciones dependiendo de la disponibilidad
  catalogo
    .filter((x) => x.disponible)
    .forEach((x) => {
      const opcion = document.createElement("option");
      opcion.value = x.codigo;
      opcion.textContent = `${x.nombre} (${colones(x.precio)})`;
      selItem.append(opcion);
    });
}

// ---------- 2. Formulario
function registroDelFormulario() {
  // Buscar el item elegido con find (codigo === selItem.value)
  // return new Registro(nombre sin espacios, item, cantidad, extra.checked)
  const item = catalogo.find((x) => x.codigo === selItem.value);
  return new Registro(
    cliente.value.trim(),
    item,
    cantidad.value,
    extra.checked,
  );
}

function revisarFormulario() {
  // nombreOk: al menos 3 letras (trim) · cantidadOk: Number(cantidad) >= 1
  const nombreOk = cliente.value.trim().length >= 3; //Comprueba que sean mas de 3 caracteres
  const cantidadOk = Number(cantidad.value) >= 1; //Comprueba que sean mas de 1 la cantidad designada
  // classList.toggle("error", …) en el nombre si escribió algo muy corto
  cliente.classList.toggle("error", cliente.value.length > 0 && !nombreOk); //Cambia a la propiedad de error mientras no se cumpla las condiciones

  // enviar.disabled = … (apagado si algo no está bien)
  enviar.disabled = !(nombreOk && cantidadOk && selItem.value !== ""); //desabilita el boton mientras esto no se cumpla
  // estimado: "Total estimado: ₡…" con registroDelFormulario().total()
  if (cantidadOk && selItem.value !== "") {
    // si los dos se cumplen devuelve el estiamdo
    estimado.textContent =
      "Total estimado: " + colones(registroDelFormulario().total());
  } else {
    estimado.textContent = "Total estimado: ₡0";
  }
}
cliente.addEventListener("input", revisarFormulario); //Cada uno escucha su respectivo espacio para actulizar la funcion que necesite
cantidad.addEventListener("input", revisarFormulario);
selItem.addEventListener("change", revisarFormulario);
extra.addEventListener("change", revisarFormulario);
filtro.addEventListener("change", mostrarCatalogo);
// Pista: addEventListener "input" en cliente y cantidad;
// "change" en item, extra y filtro

// ---------- 3. Historial
function mostrarRegistros() {
  // Vaciar la lista y crear un <li> por registro con r.resumen()
  listaRegistros.innerHTML = "";
  registros.forEach((r) => {
    const li = document.createElement("li");
    li.textContent = r.resumen();
    listaRegistros.append(li);
  });
}

function guardarRegistros() {
  // localStorage.setItem(CLAVE_REGISTROS, JSON.stringify(registros))
  localStorage.setItem(CLAVE_REGISTROS, JSON.stringify(registros));
}

function cargarRegistros() {
  // getItem → si es null, salir · JSON.parse → map(…) a new Registro(…)
  const registroGuardado = localStorage.getItem(CLAVE_REGISTROS); //Toma los objetos que se encuentran en esta constante CLAVE_REGISTROS
  if (registroGuardado === null) return;
  registros = JSON.parse(registroGuardado).map(
    (registro) =>
      new Registro(
        registro.cliente,
        registro.item,
        registro.cantidad,
        registro.extra,
        registro.fecha,
      ), //Y con eso construye un objeto con las propiedades de la clase
  );
  console.log(`Los registros se recuperaron? ${registros.length}`);
}

// Pista: evento "submit" del formulario: preventDefault, crear, push,
// guardar, mostrar, reset y revisarFormulario()
formulario.addEventListener("submit", (evento) => {
  evento.preventDefault(); //Previene el evento normal
  const nuevaReserva = registroDelFormulario(); //crea una nueva lista
  registros.push(nuevaReserva); //Mete en una lista en otra lista
  guardarRegistros();
  mostrarRegistros();
  formulario.reset();
  console.log(nuevaReserva.resumen());
  revisarFormulario();
});

// ---------- 4. Geolocalización
function mostrarUbicacion(u) {
  // "Ubicación guardada: lat, lng · fecha"
  textoUbicacion.textContent =
    `Ubicación guardada: ${u.lat}, ${u.lng}` +
    ` · ${new Date(u.fecha).toLocaleString("es-CR")}`; //Pone la ubicacion en pantalla
}

// Pista: click en #ubicar: revisar "geolocation" in navigator,
// getCurrentPosition(éxito, error). En el éxito: objeto { lat, lng, fecha },
// setItem con JSON.stringify y mostrarUbicacion. En el error: el mensaje.
document.getElementById("ubicar").addEventListener("click", () => {
  //escucha el evento Si el navegador no tiene geolocalizacion avisa
  if (!("geolocation" in navigator)) {
    textoUbicacion.textContent = "Este navegador no tiene geolocalizacion";
    return;
  }
  navigator.geolocation.getCurrentPosition(
    //Si lo tiene guarda latitud y longitud junto con la fecha
    (position) => {
      const ubi = {
        lat: Number(position.coords.latitude.toFixed(4)),
        lng: Number(position.coords.longitude.toFixed(4)),
        fecha: new Date().toISOString(),
      };
      localStorage.setItem(CLAVE_UBICACION, JSON.stringify(ubi)); //La guarda por si se refresca el navegador
      mostrarUbicacion(ubi); //Manda a llamar La funcion de ubicacion
    },
    (problema) => {
      textoUbicacion.textContent = `No se pudo ubicar ${problema.message}`;
    },
  );
});
// ---------- Inicio
// a) Si hay ubicación guardada, mostrarla
// b) cargarRegistros() y mostrarRegistros()
// c) fetch("data/tours.json") → respuesta.json() →
//    catalogo = datos.tours;
//    mostrarCatalogo(); llenarSelect(); revisarFormulario();

// Con una constante obtengo devuelta lo que se encuentra en CLAVE_UBICACION
const ubicacionGuardada = localStorage.getItem(CLAVE_UBICACION);
if (ubicacionGuardada !== null) {
  //Si no es nulo muestra la ubicacion
  mostrarUbicacion(JSON.parse(ubicacionGuardada));
}
cargarRegistros(); //Llamo lo guardado
mostrarRegistros(); // y lo muestro
fetch("data/tours.json") //Llamo a el json con los datos de los tours
  .then((respuesta) => respuesta.json())
  .then((datos) => {
    catalogo = datos.tours;
    console.log(`Tours recibidos: ${catalogo.length}`);

    mostrarCatalogo();
    llenarSelect();
    revisarFormulario();
  });
