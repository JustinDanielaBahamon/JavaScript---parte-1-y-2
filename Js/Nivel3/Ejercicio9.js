let segundos = 0;
let intervalo = null;

function actualizarPantalla() {
    document.getElementById("tiempo").textContent = segundos;
}

// Iniciar temporizador
function iniciar() {
    if (intervalo === null) { // Evita crear varios intervalos
        intervalo = setInterval(function() {
            segundos++;
            actualizarPantalla();
        }, 1000); // 1000 ms = 1 segundo
    }
}

// Detener temporizador
function detener() {
    clearInterval(intervalo);
    intervalo = null;
}

// Reiniciar temporizador
function reiniciar() {
    detener();
    segundos = 0;
    actualizarPantalla();
}