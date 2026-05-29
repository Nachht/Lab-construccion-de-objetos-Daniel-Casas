function ListaDeCompras() {
    this.productos = [];

    this.agregar = function (elemento) {
        this.productos.push(elemento);
    };

    this.mostrar = function () {
        for (let i = 0; i < this.productos.length; i++) {
            console.log(`${i + 1}. ${this.productos[i]}`);
        }
    };
}

Lista = new ListaDeCompras();

Lista.mostrar();

Lista.agregar("Mango");
Lista.agregar("Dulces");
Lista.agregar("Verduras");

console.log(Lista);
Lista.mostrar();