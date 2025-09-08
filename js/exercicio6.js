function tratadorDeCliqueExercicio6() {
    const string = prompt("Digite uma string para inverter:");
    
    if (string) {
        const stringInvertida = string.split('').reverse().join('');
        console.log(`String original: ${string}`);
        console.log(`String invertida: ${stringInvertida}`);
    } else {
        console.log("Nenhuma string foi informada.");
    }
}
