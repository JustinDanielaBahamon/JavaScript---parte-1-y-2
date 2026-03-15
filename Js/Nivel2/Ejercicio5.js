function agregar() {

    let texto = document.getElementById("tarea").value;

    if(texto === ""){
        return;
    }

    let elemento = document.createElement("li");

    elemento.textContent = texto;

    document.getElementById("lista").appendChild(elemento);

    document.getElementById("tarea").value = "";

}