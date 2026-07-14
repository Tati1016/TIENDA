function formatearPrecio(precio) {
  return `$${precio.toLocaleString("es-CO")}`;
}

function esEmailValido(email) {
  return email.includes("@") && email.includes(".");
}

function calcularDescuento(precio, porcentajeDescuento) {
  return precio - (precio * porcentajeDescuento) / 100;
}

module.exports = {
  formatearPrecio,
  esEmailValido,
  calcularDescuento
};