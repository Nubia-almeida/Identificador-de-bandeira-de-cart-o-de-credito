// Padrões de validação para cada bandeira
const bandeiras = {
    visa: { nome: 'Visa', padrao: /^4[0-9]{12}(?:[0-9]{3})?$/ },
    mastercard: { nome: 'Mastercard', padrao: /^5[1-5][0-9]{14}$/ },
    amex: { nome: 'American Express', padrao: /^3[47][0-9]{13}$/ },
    dinersclub: { nome: 'Diners Club', padrao: /^3(?:0[0-5]|[68][0-9])[0-9]{11}$/ },
    discover: { nome: 'Discover', padrao: /^6(?:011|5[0-9]{2})[0-9]{12}$/ },
    enroute: { nome: 'Enroute', padrao: /^2(?:014|149)[0-9]{11}$/ },
    jcb: { nome: 'JCB', padrao: /^35(?:2[89]|[3-8][0-9])[0-9]{12}$/ },
    voyager: { nome: 'Voyager', padrao: /^8699[0-9]{11}$/ },
    hipercard: { nome: 'Hipercard', padrao: /^(38\d{14}|60\d{14,17})$/ },
    aura: { nome: 'Aura', padrao: /^50[0-9]{14}$/ }
};

// Validar algoritmo de Luhn
function validarLuhn(numero) {
    let soma = 0, dobro = false;
    for (let i = numero.length - 1; i >= 0; i--) {
        let digito = parseInt(numero[i], 10);
        if (dobro) digito = digito * 2 > 9 ? digito * 2 - 9 : digito * 2;
        soma += digito;
        dobro = !dobro;
    }
    return soma % 10 === 0;
}

// Limpar número do cartão
function limparNumero(numero) {
    return numero.toString().replace(/[\s-]/g, '');
}

// Identificar bandeira do cartão
function identificarBandeira(numero) {
    numero = limparNumero(numero);

    if (!numero || !/^[0-9]+$/.test(numero)) {
        return { valido: false, bandeira: null, mensagem: '❌ Número inválido' };
    }

    if (!validarLuhn(numero)) {
        return { valido: false, bandeira: null, mensagem: '❌ Cartão inválido (Luhn)' };
    }

    for (const [, bandeira] of Object.entries(bandeiras)) {
        if (bandeira.padrao.test(numero)) {
            return { valido: true, bandeira: bandeira.nome, mensagem: `✅ ${bandeira.nome}` };
        }
    }

    return { valido: false, bandeira: null, mensagem: '❌ Bandeira não identificada' };
}

// Formatar cartão (mascarar)
function formatarCartao(numero) {
    numero = limparNumero(numero);
    if (numero.length < 4) return numero;
    return '*'.repeat(numero.length - 4) + numero.slice(-4);
}

// Exportar funções para Node.js
if (typeof module !== 'undefined' && module.exports) {
    module.exports = { identificarBandeira, formatarCartao, validarLuhn, limparNumero };
}

// Exportar funções para navegador
if (typeof window !== 'undefined') {
    window.identificarBandeira = identificarBandeira;
    window.formatarCartao = formatarCartao;
    window.validarLuhn = validarLuhn;
    window.limparNumero = limparNumero;
} 