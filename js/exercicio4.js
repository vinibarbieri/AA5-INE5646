function tratadorDeCliqueExercicio4() {
    const numero = prompt("Digite um número:");
    
    if (numero === null || numero === "") {
        console.log("Nenhum número foi informado.");
        return;
    }
    
    const num = parseInt(numero);
    
    if (isNaN(num)) {
        console.log("O valor informado não é um número válido.");
        return;
    }
    
    if (num >= 30 && num <= 50) {
        console.log(`${num} está no intervalo [30,50].`);
    } else if (num >= 60 && num <= 100) {
        console.log(`${num} está no intervalo [60,100].`);
    } else {
        console.log("O número informado não está em nenhum dos dois intervalos.");
    }
}
