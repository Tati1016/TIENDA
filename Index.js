const Producto = require("./producto");
const Usuario = require("./usuario");
const Carrito = require("./carrito");
const { esEmailValido } = require("./utilidades");

const cliente = new Usuario(
  "Jasbleydy",
  "jasbleydy@correo.com",
  true
);

console.log(cliente.saludo());
console.log(`¿Email válido? ${esEmailValido(cliente.email)}`);
console.log();

const tabletaGrafica = new Producto(
  "Tableta gráfica",
  380000,
  "Diseño digital",
  4
);

const miniProyector = new Producto(
  "Mini proyector",
  720000,
  "Imagen y video",
  6
);

const adaptadorUsb = new Producto(
  "Adaptador multipuerto USB-C",
  165000,
  "Conectividad",
  2
);

const carrito = new Carrito(cliente);

console.log(carrito.agregar(tabletaGrafica, 1));
console.log(carrito.agregar(miniProyector, 2));
console.log(carrito.agregar(adaptadorUsb, 5));

console.log();
console.log(carrito.recibo());