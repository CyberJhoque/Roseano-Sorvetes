const sabores = ["Batom", "Prestígio", "Cacetada", "Romeu e Julieta", "Amendoim", "Açaí com Ninho", "Terremoto", "Chocolate", "Morango", "Misto", "Frutas Vermelhas"];

const lista = document.getElementById("lista-sabores");

sabores.forEach(function (sabor) {
    const item = document.createElement("li");
    item.textContent = sabor;
    lista.appendChild(item);
});

const itens = [
    { nome: "copo", preco: 4.00 },
    { nome: "casquinha", preco: 4.50 },
    { nome: "casção", preco: 5.00 },
    { nome: "sorvete expresso", preco: 6.00 },
    { nome: "pote 1 litro", preco: 21.00 },
    { nome: "pote 1,5 litro", preco: 25.00 },
    { nome: "pote 2 litros", preco: 29.00 },
    { nome: "Dim Dim", preco: 2.00 },
    { nome: "cremosinho", preco: 1.25 },
    { nome: "trufa", preco: 3.00 }
];

const areaItens = document.getElementById("itens-pedido");

itens.forEach(function (item) {
    const linha = document.createElement("label");
    linha.innerHTML = '<input type="checkbox" class="item-pedido" value="' + item.preco + '"> ' + item.nome + " — R$ " + item.preco.toFixed(2).replace(".", ",");
    areaItens.appendChild(linha);
    areaItens.appendChild(document.createElement("br"));
});

function atualizarTotal() {
    let total = 0;
    document.querySelectorAll(".item-pedido:checked").forEach(function (caixa) {
        total = total + Number(caixa.value);
    });
    document.getElementById("total").textContent = "R$" + total.toFixed(2).replace(".", ",");
}

document.querySelectorAll(".item-pedido").forEach(function (caixa) {
    caixa.addEventListener("change", atualizarTotal);
});

document.getElementById("enviar-pedido").addEventListener("click", function () {
  let mensaguem = "Olá, quero fazer um pedido na Roseano Sorvetes:\n";
  let total = 0;
  document.querySelectorAll(".item-pedido:checked").forEach(function (caixa) {
    const texto = caixa.parentElement.textContent.trim();
    mensaguem = mensaguem + "- " + texto + "\n";
    total = total + Number(caixa.value);
  });
  mensaguem = mensaguem + "total: R$ " + total.toFixed(2).replace(".", ",");
  window.open("https://wa.me/5589981359393?text=" + encodeURIComponent(mensaguem));
});
