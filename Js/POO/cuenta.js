class CuentaBancaria {

constructor(cliente, numeroCuenta, saldoInicial){
    this.cliente = cliente
    this.numeroCuenta = numeroCuenta
    this.saldo = saldoInicial
}

ingresarDinero(monto){
    this.saldo += monto
}

retirarDinero(monto){
    if(monto > this.saldo){
        return "Fondos insuficientes"
    }
    this.saldo -= monto
}

consultarSaldo(){
    return this.saldo
}

}

let cuenta = null

function crearCuenta(){

    let cliente = document.getElementById("cliente").value
    let numero = document.getElementById("cuenta").value
    let saldo = Number(document.getElementById("saldo").value)

    cuenta = new CuentaBancaria(cliente,numero,saldo)

    document.getElementById("resultado").innerText =
    "Cuenta creada para " + cliente
}

function depositar(){

    let monto = Number(document.getElementById("monto").value)

    cuenta.ingresarDinero(monto)

    document.getElementById("resultado").innerText =
    "Nuevo saldo: $" + cuenta.consultarSaldo()

}

function retirar(){

    let monto = Number(document.getElementById("monto").value)

    let respuesta = cuenta.retirarDinero(monto)

    if(respuesta){
        document.getElementById("resultado").innerText = respuesta
    }else{
        document.getElementById("resultado").innerText =
        "Nuevo saldo: $" + cuenta.consultarSaldo()
    }

}

function consultar(){

    document.getElementById("resultado").innerText ="Saldo actual: $" + cuenta.consultarSaldo()

}