document.addEventListener("DOMContentLoaded", () => {
  const form = document.getElementById("formDiagnostico");
  const resultado = document.getElementById("resultado");

  form.addEventListener("submit", (e) => {
    e.preventDefault();

    const tipoCabelo = document.getElementById("tipoCabelo").value;

    localStorage.setItem("tipoCabeloSelecionado", tipoCabelo);

    const produto = buscarProdutoPorTipo(tipoCabelo);

    if (produto) {
      resultado.style.display = "block";
      resultado.innerHTML = `
        <h3>Resultado do seu diagnóstico</h3>
        <p><strong>Tipo de cabelo:</strong> ${tipoCabelo}</p>
        <p><strong>Produto recomendado:</strong> ${produto.nome}</p>
        <p><strong>Indicação:</strong> ${produto.recomendacao}</p>
        <a href="tratamento.html" class="botao">Ver rotina completa</a>
      `;
    } else {
      resultado.style.display = "block";
      resultado.innerHTML = `
        <p>Não encontramos uma recomendação para este tipo de cabelo.</p>
      `;
    }
  });
});
