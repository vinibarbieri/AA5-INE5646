function obterRegiaoFiscalAtravesDoCPFInformado(cpfInformado) {
    //edite esta função!
    let regiaoFiscal = undefined
    console.log(cpfInformado)
    
    // Remove caracteres não numéricos
    const cpfLimpo = cpfInformado.replace(/\D/g, '');
    
    // Verifica se tem 11 dígitos
    if (cpfLimpo.length !== 11) {
        return "CPF deve ter 11 dígitos";
    }
    
    // Pega o 9º dígito (índice 8)
    const nonoDigito = parseInt(cpfLimpo.charAt(8));
    
    // Mapeia o dígito para a região fiscal
    const regioes = {
        0: "10ª Região Fiscal (RS)",
        1: "1ª Região Fiscal (DF, GO, MT, MS e TO)",
        2: "2ª Região Fiscal (AC, AP, AM, PA, RO e RR)",
        3: "3ª Região Fiscal (CE, MA e PI)",
        4: "4ª Região Fiscal (AL, PB, PE e RN)",
        5: "5ª Região Fiscal (BA e SE)",
        6: "6ª Região Fiscal (MG)",
        7: "7ª Região Fiscal (ES e RJ)",
        8: "8ª Região Fiscal (SP)",
        9: "9ª Região Fiscal (PR e SC)"
    };
    
    regiaoFiscal = regioes[nonoDigito] || "Região fiscal não identificada";
    
    //----------------------------
    return regiaoFiscal
}



function tratadorDeCliqueExercicio8() {
    let textCPF = document.getElementById("textCPF")
	let textRegiao = document.getElementById("regiaoFiscal")

    const regiaoFiscal = obterRegiaoFiscalAtravesDoCPFInformado(textCPF.value);
    textRegiao.textContent = "Região fiscal: "+regiaoFiscal
}
