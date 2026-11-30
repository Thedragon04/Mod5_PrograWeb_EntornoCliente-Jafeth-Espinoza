const cuerpo = document.body;
console.log(`Hijos de <body>: ${cuerpo.children.length}`);

for (const hijo of cuerpo.children) {
  console.log(`Hijo de <body>: ${hijo.tagName}`);
}

const lista = document.querySelector("ul");

console.log(`Talleres en la lista <ul>: ${lista.children.length}`);
console.log(`Primer taller: ${lista.firstElementChild.textContent}`);
console.log(`Padre de <ul>: ${lista.parentElement.tagName}`);
