function calcular (){

   let resultado;

   let n1 = parseFloat(document.getElementById("num1").value);
   let n2 = parseFloat(document.getElementById ("num2").value);
  
   let operacion = document.getElementById ("operacion").value;
   if(operacion ==="suma"){
    resultado = n1 + n2;
   }else if (operacion === "resta"){
    resulta = n1 - n2 ;
   }else if (operacion == "multiplicacion"){
    resultado = n1 * n2;
   }else if (operacion == "division"){
     resultado = n1 / n2 ;
   }

   if(operacion === "division"&& n2 === 0){
    resultado = "No se puede dividir por 0 :)"
   }

   document.getElementById("mensaje").textContent ="Resultado"+resultado;
}