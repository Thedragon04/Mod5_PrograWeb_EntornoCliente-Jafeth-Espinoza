// procesar.js - Preguntas sobre un vector de reservas (S16)
const reservasDia = [
  { cliente: "Ana", servicio: "retrato", precio: 45000, pagada: true },
  { cliente: "Luis", servicio: "producto", precio: 30000, pagada: false },
  { cliente: "Carla", servicio: "evento", precio: 120000, pagada: true },
  { cliente: "Marco", servicio: "retrato", precio: 65000, pagada: false },
  { cliente: "Sofía", servicio: "producto", precio: 30000, pagada: true },
];
const total = reservasDia.reduce((suma, r) => suma + r.precio, 0);
console.log(`Total: ${total}`);

const sinPagar = reservasDia
  .filter((r) => !r.pagada)
  .map((r) => r.cliente)
  .join(", ");
console.log(`Sin pagar: ${sinPagar}`);

const evento = reservasDia.find((r) => r.servicio === "evento");
console.log(`Evento: ${evento ? evento.cliente : "Nadie"}`);

const masCara = reservasDia.slice().sort((a, b) => b.precio - a.precio)[0];
console.log(`Mas cara: ${masCara.cliente} (${masCara.precio})`);

const retratos = reservasDia.filter((r) => r.servicio === "retrato").length;
console.log(`Retratos: ${retratos}`);
