let produtos = document.querySelector("select#produtos");

for (let dado of dados) {
    let novoOption = document.createElement('option');
    novoOption.innerHTML = dado.nome;
    novoOption.value = dado.nome;
    produtos.appendChild(novoOption);
}

// =====================================================================================

let nome = document.querySelector("input#nome");
let msg = document.querySelector("div#msg");

nome.addEventListener('blur', function () {
    const nomeDigitado = nome.value.trim();
    if (nomeDigitado.length > 0) {
        msg.innerHTML = boasVindas(nomeDigitado);
    }
});

function boasVindas(nome) {
    return `Olá ${nome}, seja bem vindo!!`;
};

// ========================================================================================

const listaProdutos = document.querySelector('ul#listaProdutos');
const dadosPedido = document.querySelector('div#dadosPedido');
const selectProdutos = document.querySelector('select#produtos');
const btnAdicionar = document.querySelector("input#adicionar");
const inputQuantidade = document.querySelector("input#quantidade");

let inputSubtotal = document.querySelector('input#subTotal');
const inputImposto = document.querySelector('input#imposto');
const btnImposto = document.querySelector('input#btnImposto');
const inputDistancia = document.querySelector('input#distancia');
const inputTaxaEntrega = document.querySelector('input#taxaEntrega');
const btnTaxaEntrega = document.querySelector('input#btnTaxaEntrega');
const inputDesconto = document.querySelector('input#desconto');
const btnDesconto = document.querySelector('input#btnDesconto');
const btnFrete = document.querySelector('input#btnFrete');
const txtValorFrete = document.querySelector('input#valorFrete');
const inputValorFinal = document.querySelector('input#valorFinal');
const btnValorFinal = document.querySelector('input#btnValorFinal');

let sTotal = 0;

btnAdicionar.addEventListener('click', function () {
    const selecionado = selectProdutos.value;
    const qtd = inputQuantidade.value;
    listaProdutos.appendChild(adicionarProduto(selecionado, qtd));
});

function adicionarProduto(produto, quantidade) {
    let resProduto = retornaProduto(dados, produto);

    const elementoLI = document.createElement('li');
    const elementoSPAN = document.createElement('span');

    const quantidadeSPAN = document.createElement('span');
    const precoSPAN = document.createElement('span');

    elementoSPAN.setAttribute('id', 'liProduto');
    quantidadeSPAN.setAttribute('id', 'spanQuantidade');
    precoSPAN.setAttribute('id', 'spanPreco');

    elementoSPAN.textContent = produto;
    quantidadeSPAN.textContent = ` Qtd: ${quantidade}`;
    precoSPAN.textContent = ` Preço: ${resProduto.preco}`

    sTotal += (subTotal(resProduto.preco, quantidade));
    inputSubtotal.value = sTotal;

    elementoLI.appendChild(elementoSPAN);
    elementoLI.appendChild(quantidadeSPAN);
    elementoLI.appendChild(precoSPAN);

    return elementoLI;
}

function retornaProduto(arr, item) {
    // console.log(item);
    for (let produto of arr) {
        if (produto.nome === item) {
            return produto;
        }

    }

}

//********** Atividade 1: Funções Básicas para Cálculos **********
//==== CÁLCULAR SUBTOTAL ============================================

function subTotal(precoProduto, quantidade) {
    return precoProduto * quantidade;
}

//==== CÁLCULO DE IMPOSTO ============================================

btnImposto.addEventListener('click', () => {
    let totalCompra = inputSubtotal.value;
    let valorDesconto = totalCompra * (8 / 100);
    inputImposto.value = valorDesconto.toFixed(2);
});

//==== CÁLCULO DE TAXA DE ENTREGA ============================================

btnTaxaEntrega.addEventListener('click', () => {
    let distancia = inputDistancia.value;
    let taxa = 15;
    if (distancia <= 10) {
        taxa = 3;
    } else if (distancia <= 20) {
        taxa = 10;
    }

    inputTaxaEntrega.value = taxa;
});


//=== CÁLCULO DE DESCONTO ========================================
btnDesconto.addEventListener('click', () => {
    let desconto = 0;
    let totalCompra = inputSubtotal.value;

    if (totalCompra >= 100) {
        desconto = 0.15;
    } else if (totalCompra >= 50) {
        desconto = 0.10;
    } else if (totalCompra >= 30) {
        desconto = 0.03;
    }

    inputDesconto.value = totalCompra * desconto;
})

//=== CÁLCULO DE FRETE GRATIS ========================================

btnFrete.addEventListener('click', () => {
    let totalCompra = inputSubtotal.value;
    let frete = 10;
    if (totalCompra > 50) {
        frete = "Frete Grátis";
    }
    txtValorFrete.value = frete;
});

//=== CÁLCULO DE TOTAL A PAGAR ========================================

btnValorFinal.addEventListener('click', () => {
    let total = parseFloat(inputSubtotal.value);
    let imposto = parseFloat(inputImposto.value);
    let taxa = parseFloat(inputTaxaEntrega.value);
    let desconto = parseFloat(inputDesconto.value);
    let somaTotal = total + imposto + taxa - desconto;

    if (txtValorFrete.value !== 'Frete Grátis') {
        let frete = parseFloat(txtValorFrete.value);
        somaTotal += frete;
    }

    inputValorFinal.value = somaTotal.toFixed(2);
}); 