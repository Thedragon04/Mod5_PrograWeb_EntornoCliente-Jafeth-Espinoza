// 1
console.log(document.getElementById("titulo").textContent);
// 2
console.log(document.getElementsByClassName("plato").length);
// 3
console.log(document.querySelector(".plato").textContent);
// 4
console.log(document.querySelectorAll("li")[1].textContent);
// 5
console.log(document.getElementById("precio").parentElement.tagName);
// Guia pista
const p = document.querySelector("p");
p.innerHTML = "Precio: <strong>₡5 000</strong>";
// 6
console.log(p.textContent);
// 7
console.log(document.getElementById("precio"));

const o = { n: 1 };
console.log(o.m);
