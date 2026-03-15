class Libro{

    constructor(titulo, autor){
        this.titulo = titulo
        this.autor = autor
        this.disponible = true
    }

    prestar(){

        if(this.disponible){
           this.disponible = false
           return "Libro prestado"
        }else{
           return "El libro no está disponible"
        }

    }

    devolver(){

        this.disponible = true
        return "Libro devuelto"

    }

    estado(){

        if(this.disponible){
           return "Disponible"
        }else{
           return "Prestado"
        }

    }

}
    let libros = []

    function registrarLibro(){

        let titulo = document.getElementById("titulo").value.trim()
        let autor = document.getElementById("autor").value.trim()

        let existe = libros.find(l => l.titulo.toLowerCase() === titulo.toLowerCase())

        if(existe){
            document.getElementById("resultadoLibro").innerText =
            "El libro ya está registrado"
             return
        }

        let libro = new Libro(titulo, autor)

        libros.push(libro)

        document.getElementById("resultadoLibro").innerText = "Libro registrado correctamente"

    }

    function buscarLibro(){
        let titulo = document.getElementById("buscarLibro").value
        titulo = titulo.trim().toLowerCase()
        return libros.find(l => l.titulo.toLowerCase() === titulo)
    }

    function consultarLibro(){

        let libro = buscarLibro()

        if(libro){

            document.getElementById("resultadoLibro").innerText =
            "Titulo: " + libro.titulo +
            " | Autor: " + libro.autor +
            " | Estado: " + libro.estado()

        }else{

            document.getElementById("resultadoLibro").innerText =
            "Libro no encontrado"
        }

    }

    function prestarLibro(){

        let libro = buscarLibro()

        if(libro){
            document.getElementById("resultadoLibro").innerText = libro.prestar()
        }else{
            document.getElementById("resultadoLibro").innerText = "Libro no encontrado"
        }

    }

    function devolverLibro(){

        let libro = buscarLibro()

        if(libro){
            document.getElementById("resultadoLibro").innerText = libro.devolver()
        }else{
            document.getElementById("resultadoLibro").innerText = "Libro no encontrado"
        }   
    }

function mostrarLibros(){

    if(libros.length === 0){
        document.getElementById("resultadoLibro").innerText =
        "No hay libros registrados"
        return
    }

    let resultado = ""

    libros.forEach(libro => {

        resultado += 
        "Título: " + libro.titulo +
        " | Autor: " + libro.autor +
        " | Estado: " + libro.estado() +
        "\n"

    })

    document.getElementById("resultadoLibro").innerText = resultado
}
    