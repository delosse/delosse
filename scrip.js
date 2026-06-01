function enviar(){

    var nombre = document.getElementById("nombre").value;
    var operacion = document.getElementById("operacion").value;
    var modelo = document.getElementById("modelo").value;

    document.getElementById("mensaje").innerHTML =
    "Gracias " + nombre +
    ". Tu solicitud de " + operacion +
    " para el auto " + modelo +
    " fue enviada correctamente.";
}