let animal = "mono";
let resultado1 = "";
for (let i = 1; i <= 5; i++) {
  resultado1 += animal;
  if (i < 5) {
    resultado1 += "-";
  }
}
document.write(resultado1 + "<br><br>");

let seccion = "mi sección";
let resultado2 = "";
for (let i = 1; i <= 10; i++) {
  resultado2 += seccion;
  if (i < 10) {
    resultado2 += ", ";
  }
}
document.write(resultado2 + "<br><br>");

let multiplosDeTres = "";
for (let i = 1; i <= 8; i++) {
  multiplosDeTres += i * 3;
  if (i < 8) {
    multiplosDeTres += " - ";
  }
}
document.write(multiplosDeTres + "<br><br>");

let multiplosDeSiete = "";
for (let i = 1; i <= 7; i++) {
  multiplosDeSiete += i * 7;
  if (i < 7) {
    multiplosDeSiete += " ";
  }
}
document.write(multiplosDeSiete + "<br><br>");


let numero = 6;
let tablaDeMultiplicar = "";
for (let i = 1; i <= 10; i++) {
  tablaDeMultiplicar += numero + " x " + i + " = " + (numero * i) + "<br>";
}
document.write(tablaDeMultiplicar + "<br>");


let limiteInferior = parseInt(prompt("Ingrese el límite inferior:"));
let limiteSuperior = parseInt(prompt("Ingrese el límite superior:"));

let lista = "";
for (let i = limiteInferior; i <= limiteSuperior; i++) {
  lista += i;
  if (i < limiteSuperior) {
    lista += ", ";
  }
}
document.write("Lista entre " + limiteInferior + " y " + limiteSuperior + ": " + lista);

