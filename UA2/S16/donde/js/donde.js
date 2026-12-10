const boton = document.querySelector("#ubicar");
const resultado = document.querySelector("#resultado");

function exito(posicion) {
  const lat = posicion.coords.latitude.toFixed(4);
  const lng = posicion.coords.longitude.toFixed(4);

  const enlace = document.createElement("a");
  enlace.href = `https://www.openstreetmap.org/?mlat=${lat}&mlon=${lng}`;
  enlace.textContent = `Ver ${lat}, ${lng} en el mapa`;
  enlace.target = "_blank";
  enlace.rel = "noopener noreferrer";

  resultado.textContent = "";
  resultado.append(enlace);
}

function error(problema) {
  resultado.textContent = `Sin ubicación: ${problema.message}`;
}

boton.addEventListener("click", () => {
  if (!navigator.geolocation) {
    resultado.textContent = "Sin ubicación: Geolocation no soportado.";
    return;
  }

  resultado.textContent = "Buscando ubicación...";
  navigator.geolocation.getCurrentPosition(exito, error);
});
