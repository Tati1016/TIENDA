class Usuario {
  constructor(nombre, email, esVip) {
    this.nombre = nombre;
    this.email = email;
    this.esVip = esVip; // true o false: el carrito lo usará para el descuento
  }

  saludo() {
    return `¡Hola, ${this.nombre}! Bienvenido/a a la tienda "SUPERMARKET", es un placer tenerlos aca.`;
  }
}

module.exports = Usuario;
