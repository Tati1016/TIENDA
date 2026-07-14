const { formatearPrecio, calcularDescuento } = require("./utilidades");

class Carrito {
  constructor(usuario) {
    this.usuario = usuario;
    this.items = [];
  }

  agregar(producto, cantidad) {
    if (!producto.hayStock(cantidad)) {
      return `Sin stock:  hay ${producto.stock} unidades del siguiente ${producto.nombre}`;
    }

    this.items.push({ producto, cantidad });

    return `Agregado: ${producto.nombre} x${cantidad}`;
  }

  subtotal() {
    let suma = 0;

    for (const item of this.items) {
      suma += item.producto.precio * item.cantidad;
    }

    return suma;
  }

  total() {
    if (this.usuario.esVip) {
      return calcularDescuento(this.subtotal(), 10);
    }

    return this.subtotal();
  }

  recibo() {
    let texto = `--- RECIBO DE COMPRA ---
${this.usuario.saludo()}

`;

    for (const item of this.items) {
      const valorProducto = item.producto.precio * item.cantidad;

      texto += `${item.producto.nombre} x${item.cantidad}: ${formatearPrecio(valorProducto)}
`;
    }

    texto += `
Total: ${formatearPrecio(this.total())}`;

    if (this.usuario.esVip) {
      texto += `
Descuento VIP aplicado: 10%`;
    }

    return texto;
  }
}

module.exports = Carrito;