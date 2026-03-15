function agregarTarea() {

    let input = document.getElementById("tareaInput");
    let texto = input.value.trim();

    if(texto === "") return;

    let li = document.createElement("li");
    li.textContent = texto;

    let botonEliminar = document.createElement("button");
    botonEliminar.textContent = "Eliminar";

    // clase para estilo
    botonEliminar.classList.add("btn-eliminar");

    botonEliminar.addEventListener("click", function() {
        li.remove();
    });

    li.appendChild(botonEliminar);

    document.getElementById("listaTareas").appendChild(li);

    input.value = "";
}