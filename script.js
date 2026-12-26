const sabores = ["Batom", "Prestígio", "Cacetada", "Romeu e Julieta", "Amendoim", "Açaí com Ninho", "Terremoto", "Chocolate", "Morango", "Misto", "Frutas Vermelhas"];

const lista = document.getElementById("lista-sabores");

sabores.forEach(function(sabor) {
    const item = document.createElement("li");
    item.textContent = sabor;
    lista.appendChild(item);
});