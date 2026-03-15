let documento = document.querySelector("form");

    documento.addEventListener("submit", function(event){

    event.preventDefault(); 

    let nombre = document.getElementById("nombre").value;
    let correo = document.getElementById("correo").value;
    let edad = document.getElementById("edad").value;

    if(nombre === "" || correo === "" || edad === ""){
        document.getElementById("mensaje").textContent = "Debe completar todos los campos";
   } 
    else{
        let mensaje = "Nombre: " +  nombre + ", Correo: " + correo + ", Edad: " + edad;
        document.getElementById("mensaje").textContent = mensaje;
    }

});