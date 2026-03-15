function calcularSuma() {
    const numero1 = parseFloat(document.getElementById("num1").value);
    const numero2 = parseFloat(document.getElementById("num2").value);
    const suma = numero1 + numero2;
            
    document.getElementById("resultadoSuma").textContent = "La suma es: " + suma;
}

 