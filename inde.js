function validarNota(nota){

    if(nota < 0 || nota > 5){
        console.log("Nota inválida");
        console.log("Error")
    }else{
        console.log("Nota válida");
        console.log("Hola mundo")
    }

}

validarNota(4);

