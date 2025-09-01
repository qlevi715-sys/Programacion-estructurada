const productos = {
    detalles: {
    nombre: "Arroz",
    precio: "$1.00",
    categoria: "comida",
    inventario: {
        stock: "20 unidades",
        proveedor: "pan sinai",
        ubicacion: "avenida rousbel",
     Historial: {
        fechaIngreso: "01/01/2024",
        ultimaVenta: "15/06/2024",
        ventasTotales: 25,
    }
    }
}

}

productos.detalles.inventario.stock = 75;
productos.detalles.categoria  = `Electronica`;
const {nombre, precio} = productos.detalles;
console.log(productos.detalles);

