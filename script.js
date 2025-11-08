
let nombre = "";
let apellido = "";
let telefono = "";
let correo = "";
let direccion = "";
let ciudad = "";
let cp = "";
let mueble = "";
let comentarios = "";
let mensaje = "";
let NumeroMuebleria = "4341004257";

function EnviarMensaje() {

  nombre = document.getElementById("nombre").value;
  apellido = document.getElementById("apellido").value;
  telefono = document.getElementById("telefono").value;
  correo = document.getElementById("correo").value;
  direccion = document.getElementById("direccion").value;
  ciudad = document.getElementById("ciudad").value;
  cp = document.getElementById("cp").value;
  mueble = document.getElementById("mueble").value;
  comentarios = document.getElementById("comentarios").value;

// console.log(nombre);
// console.log(apellido);
// console.log(telefono);
// console.log(correo);
// console.log(mueble);
// console.log(mensaje);
// console.log(NumeroMuebleria);


  // contruimos el mensaje con las variables obtenidas
const mensaje = `hola mi nombre es ${nombre}, quisiera consultar el precio de un mueble ${mueble}`;

  // enviar el alert al usuario para que confirme 
  alert(`estamos a punto de cotizar tu mueble para ti ${nombre}, el mensaje se enviara es el`);
  // ocultar el formulario
  document.querySelector(".formulario-clientes").style.display = "none";
  // mostramos mensaje de espera
  document.getElementById("mensaje").style.display = "block";
  //contruimos el url con el api general de watsapp
  const telefonoMuebleria = "524341004257"
  const url = `https://api.whatsapp.com/send?phone=${telefonoMuebleria}&text=${encodeURIComponent(mensaje)}`;

  // AQUI SUBIMOS EL CLIENTE

  
  // voy a enviar el menseje
  window.open(url,  '_blank');

 }
 