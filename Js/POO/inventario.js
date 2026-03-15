class Producto {

constructor(nombre, precio, cantidad){
    this.nombre = nombre
    this.precio = precio
    this.cantidad = cantidad
}

valorTotal(){
    return this.precio * this.cantidad
}

}

let inventario = []

function registrarProducto(){

    let nombre = document.getElementById("nombre").value
    let precio = Number(document.getElementById("precio").value)
    let cantidad = Number(document.getElementById("cantidad").value)

    let producto = new Producto(nombre, precio, cantidad)

    inventario.push(producto)

    document.getElementById("resultado").innerText =
    "Producto registrado correctamente"
}

function consultarProducto(){

    let nombreBuscar = document.getElementById("buscar").value

    let producto = inventario.find(p => p.nombre === nombreBuscar)

    if(producto){
        document.getElementById("resultado").innerText =
        "Producto: " + producto.nombre +
        " | Precio: $" + producto.precio +
        " | Cantidad: " + producto.cantidad
    }else{
        document.getElementById("resultado").innerText =
        "Producto no encontrado"
    }

}

function valorInventario(){

    let total = 0

    for(let producto of inventario){
    total += producto.valorTotal()

}

    document.getElementById("resultado").innerText =
    "Valor total del inventario: $" + total

}