function validarNota(nota){

    if(nota < 0 || nota > 5){
        console.log("Nota inválida");
    }else{
        console.log("Nota válida");
    }

}

validarNota(4);