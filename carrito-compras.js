function Carrito() {
    this.productos = [];
    this.total = 0;

    this.agregarProducto = function (nombre, precio) {
        this.productos.push({
            nombre: nombre,
            precio: precio
        });

        this.total += precio;

        console.log(`${nombre} tiene un precio de: ${precio}`);
    };

    this.calcularDescuento = function () {
        let totalFinal = this.total;

        if (this.total > 100) {
            totalFinal = this.total - (this.total * 0.10);
            console.log("Se aplica un descuento del 10%");
        } else if (this.total > 50 && this.total <= 100) {
            totalFinal = this.total - (this.total * 0.05);
            console.log("Se aplica un descuento del 5%");
        } else {
            console.log("No hay descuento");
        }

        console.log("Total a pagar: " + totalFinal);
    };
}

let carrito = new Carrito();

carrito.agregarProducto("Camisa", 40);
carrito.agregarProducto("Zapatos", 70);
carrito.agregarProducto("Medias", 20);
carrito.calcularDescuento();