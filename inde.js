function promedioNotas(nota1, nota2, nota3){

    let promedio = (nota1 + nota2 + nota3) / 3;

    console.log("El promedio es: " + promedio);

    if(promedio >= 3){
        console.log("El estudiante APRUEBA");
    }else{
        console.log("El estudiante REPRUEBA");
    }

}

promedioNotas(4,3,2);