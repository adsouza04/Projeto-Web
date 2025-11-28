document.addEventListener("DOMContentLoaded", async () => {
  const infoDiv = document.getElementById("infoTratamento");

  const tipoCabelo = localStorage.getItem("tipoCabeloSelecionado") || "Não informado";
  const oleosidade = localStorage.getItem("oleosidadeSelecionada") || "Não informado";

  const produto = await buscarProdutoCompleto(tipoCabelo, oleosidade);

  let html = `
    <h3>Rotina recomendada</h3>
    <p><strong>Tipo de cabelo:</strong> ${tipoCabelo}</p>
    <p><strong>Condição:</strong> ${oleosidade}</p>
  `;

  if (produto) {
    html += `
      <h4>Produto recomendado</h4>
      <p><strong>${produto.nome}</strong></p>
      <p>${produto.recomendacao}</p>
    `;
  } else {
    html += `
      <p><strong>Nenhum produto específico encontrado para essa combinação.</strong></p>
      <p>Recomendamos iniciar com uma rotina básica de hidratação e nutrição.</p>
    `;
  }

  infoDiv.innerHTML = html;
});
