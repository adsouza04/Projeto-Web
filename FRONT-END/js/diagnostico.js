document.addEventListener("DOMContentLoaded", () => {
  const form = document.getElementById("formDiagnostico");
  const resultado = document.getElementById("resultado");

  form.addEventListener("submit", async (e) => {
    e.preventDefault();

    const tipoCabelo = document.getElementById("tipoCabelo").value;
    const oleosidade = document.getElementById("oleosidade").value;

    localStorage.setItem("tipoCabeloSelecionado", tipoCabelo);
    localStorage.setItem("oleosidadeSelecionada", oleosidade);

    const produto = await buscarProdutoCompleto(tipoCabelo, oleosidade);

    resultado.style.display = "block";

    let html = `
      <h3>Resultado do seu diagnóstico</h3>
      <p><strong>Tipo de cabelo:</strong> ${tipoCabelo}</p>
      <p><strong>Condição:</strong> ${oleosidade}</p>
    `;

    if (produto) {
      html += `
        <p><strong>Produto recomendado:</strong> ${produto.nome}</p>
        <p><strong>Indicação:</strong> ${produto.recomendacao}</p>
      `;
    } else {
      html += `
        <p><strong>Produto recomendado:</strong> Nenhum produto exato encontrado para essa combinação.</p>
      `;
    }

    html += `
      <a href="tratamento.html" class="botao">Ver rotina completa</a>
    `;

    resultado.innerHTML = html;
  });
});
