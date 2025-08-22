let totalCompra = 0;
let seguirComprando = true;

// Precios de los servicios

const precios = {
  1: 70000, // Alquiler de Vehiculo
  2: 50000, // Alojamientos
  3: 100000 // Combos (Vehiculo + Alojamiento)
};

function solicitarCantidad(servicioNombre, precioUnitario) {
  let cantidad = Number(prompt(`¿Cuántos ${servicioNombre} desea reservar? (Precio unitario: $${precioUnitario})`));
  
  if (!isNaN(cantidad) && cantidad > 0) {
    totalCompra += cantidad * precioUnitario;
    alert(`Se añadieron ${cantidad} ${servicioNombre} por un total de $${cantidad * precioUnitario}`);
  } else {
    alert("Debe ingresar un número válido mayor a 0");
  }
}

while (seguirComprando) {
  let opcion = Number(prompt(
    "Por favor seleccione el servicio a facturar:\n" +
    "1 - Alquiler de Vehiculo ($70,000)\n" +
    "2 - Alojamiento ($50,000)\n" +
    "3 - Combos Vehiculo + Alojamiento ($100,000)\n" +
    "4 - Ver Total y Salir"
  ));

  if (!isNaN(opcion)) {
    switch (opcion) {
      case 1:
        solicitarCantidad("Alquiler de Vehiculo", precios[1]);
        break;
      case 2:
        solicitarCantidad("Alojamiento", precios[2]);
        break;
      case 3:
        solicitarCantidad("Combos Vehiculo + Alojamiento", precios[3]);
        break;
      case 4:
        seguirComprando = false;
        break;
      default:
        alert("Por favor, seleccione una opción válida (1 al 4)");
    }
  } else {
    alert("Debe ingresar un número correcto");
  }
}

alert(`El total de su compra es: $${totalCompra}`);