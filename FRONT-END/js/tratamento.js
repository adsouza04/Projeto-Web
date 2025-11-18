document.addEventListener("DOMContentLoaded", () => {
    const infoDiv = document.getElementById("infoTratamento");

    // Recupera o último tipo de cabelo selecionado (simulação)
    const usuario = JSON.parse(localStorage.getItem("usuario"));
    const tipoCabelo = localStorage.getItem("tipoCabeloSelecionado") || "Liso";

    const produto = buscarProdutoPorTipo(tipoCabelo);

    if (produto) {
        infoDiv.innerHTML = `
      <h3>${produto.nome}</h3>
      <p><strong>Tipo de cabelo:</strong> ${tipoCabelo}</p>
      <p><strong>Indicação:</strong> ${produto.recomendacao}</p>
      <p>Esse produto ajuda a manter a saúde e o brilho dos seus fios, trazendo resultados visíveis desde o primeiro uso.</p>
    `;
    } else {
        infoDiv.innerHTML = `
      <p>Não foi possível encontrar um produto para o tipo de cabelo informado.</p>
    `;
    }
});
