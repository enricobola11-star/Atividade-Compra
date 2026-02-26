let produto = window.prompt("Digite o nome do produto:");
let valorProduto = Number(window.prompt("Digite o valor do produto:"));
let estadoProduto = window.prompt("Digite o estado de Destino (Sigla):").toUpperCase();

let frete = 0;

if (valorProduto > 500) {
    frete = 0;
}
else if (estadoProduto !== "SP"){
    frete = valorProduto * 0.10;
}
else{
    frete = 0;
}

let totalCompra = valorProduto + frete;

window.document.writeln(`Produto: ${produto} <br/>`);
window.document.writeln(`Valor do Produto: ${valorProduto} <br/>`);
window.document.writeln(`Estado de Destino: ${estadoProduto} <br/>`);
window.document.writeln(`Valor do Frete: R$ ${frete} <br/>`);
window.document.writeln(`Total da compra: ${totalCompra}`);