class Estudiante {

constructor(nombre, programa, nota){
    this.nombre = nombre
    this.programa = programa
    this.nota = nota
}

estado(){

if(this.nota >= 3){
return "Aprobó"
}else{
return "No aprobó"
}

}

}

let estudiantes = []

function registrarEstudiante(){

let nombre = document.getElementById("nombre").value
let programa = document.getElementById("programa").value
let nota = Number(document.getElementById("nota").value)

let estudiante = new Estudiante(nombre, programa, nota)

estudiantes.push(estudiante)

mostrarLista()

}

function consultarEstudiante(){

let nombreBuscar = document.getElementById("buscar").value

let estudiante = estudiantes.find(e => e.nombre === nombreBuscar)

if(estudiante){

document.getElementById("resultado").innerText =
"Nombre: " + estudiante.nombre +
" | Programa: " + estudiante.programa +
" | Nota: " + estudiante.nota +
" | Estado: " + estudiante.estado()

}else{

document.getElementById("resultado").innerText =
"Estudiante no encontrado"

}

}

function mostrarLista(){

let lista = document.getElementById("lista")
lista.innerHTML = ""

for(let e of estudiantes){

let li = document.createElement("li")

li.textContent =
e.nombre + " - " + e.programa + " - Nota: " + e.nota

lista.appendChild(li)

}

}