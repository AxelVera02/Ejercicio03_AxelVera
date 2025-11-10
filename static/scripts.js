function bienvenida() {
  alert("¡Bienvenido al sitio web!");
  let nombre = prompt("¿Cuál es tu nombre?");
  if (nombre) {
    document.getElementById("saludoUsuario").textContent = "¡Hola " + nombre + "! Bienvenido/a 😊";
  }
}

function bienvenidaEdad() {
  alert("Bienvenido a la galería animada");
  let edad = prompt("¿Cuál es tu edad?");
  if (edad > 20) {
    document.getElementById("mensajeEdad").textContent = "Tienes más de 20 años. ¡Qué experiencia!";
  } else {
    document.getElementById("mensajeEdad").textContent = "Eres menor de 20 años. ¡Qué juventud!";
  }
}

// Funciones de operaciones
function multiplicar() {
  let a = parseFloat(prompt("Ingrese el primer número:"));
  let b = parseFloat(prompt("Ingrese el segundo número:"));
  alert("El resultado de la multiplicación es: " + (a * b));
}

function cuadrado() {
  let num = parseFloat(prompt("Ingrese un número:"));
  alert("El cuadrado de " + num + " es " + (num * num));
}

function restar() {
  let a = parseFloat(prompt("Ingrese el primer número:"));
  let b = parseFloat(prompt("Ingrese el segundo número:"));
  alert("El resultado de la resta es: " + (a - b));
}
