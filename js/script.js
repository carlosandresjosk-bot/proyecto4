// Capturar datos del formulario 
let formulario = document.getElementById("Formulario");


// escuchamos el evento submit
// siempre las llaves dentro del EvenListener
Formulario.addEventListener("submit", function(e){
// (e) Evitar que la pagina se recargue
  e.preventDefault();

// capturar la edad que escribe el usuario
// value solo es para input
let edad = document.getElementById("edad").value;
// capturar el parrafo
let resultado = document.getElementById("resultado");

// Proceso la informacion
// Condicional
if(edad >= 18){
    resultado.textContent = "Eres mayor de edad";
}else{
    resultado.textContent = "Eres menor de edad";
}
})