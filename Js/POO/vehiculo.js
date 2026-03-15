class Vehiculo{

    constructor(marca, velocidad){
        this.marca = marca
        this.velocidad = velocidad
    }

    acelerar(valor){
        this.velocidad += valor
    }

    frenar(valor){

        if(this.velocidad - valor < 0){
           this.velocidad = 0
        }else{
           this.velocidad -= valor
        }

    }

    estado(){
        return "Velocidad actual: " + this.velocidad + " km/h"
    }

}

let vehiculos = []

function registrarVehiculo(){

    let marca = document.getElementById("marca").value
    let velocidad = Number(document.getElementById("velocidad").value)
    let vehiculo = new Vehiculo(marca, velocidad)

    vehiculos.push(vehiculo)

    document.getElementById("resultado").innerText = "Vehículo registrado"

}

function buscar(){

    let marca = document.getElementById("buscarVehiculo").value
    return vehiculos.find(v => v.marca === marca)

}

function acelerar(){

    let vehiculo = buscar()

    let cambio = Number(document.getElementById("cambio").value)

    if(vehiculo){
        vehiculo.acelerar(cambio)
        document.getElementById("resultado").innerText = vehiculo.estado()
    }else{
        document.getElementById("resultado").innerText = "Vehículo no encontrado"
    }

}

function frenar(){

    let vehiculo = buscar()

    let cambio = Number(document.getElementById("cambio").value)

    if(vehiculo){
        vehiculo.frenar(cambio)
        document.getElementById("resultado").innerText = vehiculo.estado()
    }else{
        document.getElementById("resultado").innerText = "Vehículo no encontrado"
    }

}

function mostrarEstado(){

let resultado = ""

vehiculos.forEach(v => {
resultado += v.marca + " - " + v.estado() + "<br>"
})

document.getElementById("resultado").innerHTML = resultado

}