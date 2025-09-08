function tratadorDeCliqueExercicio3() {
    const string = prompt("Digite uma string:");
    
    if (string && string.length >= 2) {
        const stringSemExtremos = string.substring(1, string.length - 1);
        alert(stringSemExtremos);
    } else {
        alert("A string deve ter pelo menos 2 caracteres!");
    }
}
