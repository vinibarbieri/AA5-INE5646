function tratadorDeCliqueExercicio2() {
    // atualize esta função para
    // exibir um alerta com a hora 
    // atual no seguinte formato:
    // Horário: 8 PM : 40m : 28s
    
    const agora = new Date();
    const horas = agora.getHours();
    const minutos = agora.getMinutes();
    const segundos = agora.getSeconds();
    
    // Converter para formato 12h
    const horas12 = horas === 0 ? 12 : horas > 12 ? horas - 12 : horas;
    const periodo = horas < 12 ? 'AM' : 'PM';
    
    const horarioFormatado = `Horário: ${horas12} ${periodo} : ${minutos}m : ${segundos}s`;
    alert(horarioFormatado);
}