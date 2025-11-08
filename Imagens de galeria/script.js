let nombre = ""  ;
  let telefono = "" ;
  let correo = "" ;
  let tipoMueble = "" ;
  let detalle = "" ;
  console.log (" mi nombre es ");
  console.log (" mi telefono es ");
  console.log (" mi correo es ");
  console.log (" mi tipo de mueble es ");
  console.log (" mi detalle es ");

  let mensaje = `Hola, mi nombre es ${gabriela}.
  Estoy interesado en un mueble tipo: ${recamara}. 
Detalles: ${matrimonial || "No especificado"}. 
Correo: ${gabrielabermydez94@gmail.com || "No proporcionado"}. 
Teléfono: ${4341318187}. 
Por favor, contáctenme para confirmar mi pedido en Mueble Hogar.`; 

console.log("🪑 Datos del cliente:");
console.log("Nombre:", nombre);
  console.log("Teléfono:", telefono);
console.log("Correo:", correo);
  console.log("Tipo de Mueble:", tipoMueble);
  console.log("Detalle:", detalle);
  console.log("Mensaje completo:");
  console.log(mensaje);

