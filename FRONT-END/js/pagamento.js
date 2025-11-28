document.addEventListener("DOMContentLoaded", async () => {
    const detalhes = document.getElementById("detalhesProduto");
    const botaoCompra = document.getElementById("botaoCompra");

    const produtoId = localStorage.getItem("produtoSelecionado");

    if (!produtoId) {
        detalhes.innerHTML = "<p>Nenhum produto foi selecionado.</p>";
        botaoCompra.style.display = "none";
        return;
    }

    const produto = await buscarProdutoPorId(Number(produtoId));

    if (produto) {
        detalhes.innerHTML = `
            <h3>${produto.nome}</h3>
            <p><strong>Tipo:</strong> ${produto.tipo}</p>
            <p><strong>Marca:</strong> ${produto.marca}</p>
            <p><strong>Preço:</strong> R$ ${produto.preco.toFixed(2)}</p>
            <p><strong>Indicação:</strong> ${produto.recomendacao}</p>
            <p>Esse produto foi desenvolvido para oferecer o melhor cuidado ao seu tipo de cabelo.</p>
        `;
    } else {
        detalhes.innerHTML = "<p>Produto não encontrado na base de dados (ID: " + produtoId + ").</p>";
    }

    botaoCompra.addEventListener("click", () => {
        alert("Você será redirecionado(a) para a loja parceira!");
        window.location.href = "https://www.brae.com.br/";
    });
});