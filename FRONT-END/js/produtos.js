document.addEventListener("DOMContentLoaded", async () => {
    const lista = document.getElementById("listaProdutos");
    const filtroTipo = document.getElementById("filtroTipo");
    const filtroMarca = document.getElementById("filtroMarca");
    const filtroPreco = document.getElementById("filtroPreco");

    function exibirProdutos(produtos) {
        lista.innerHTML = "";

        if (!Array.isArray(produtos) || produtos.length === 0) {
            lista.innerHTML = "<p>Nenhum produto encontrado. Verifique se a API está rodando.</p>";
            return;
        }

        produtos.forEach(prod => {
            const card = document.createElement("div");
            card.classList.add("produto-card");
            card.innerHTML = `
                <h3>${prod.nome}</h3>
                <p><strong>Tipo:</strong> ${prod.tipo}</p>
                <p><strong>Marca:</strong> ${prod.marca}</p>
                <p><strong>Preço:</strong> R$ ${prod.preco.toFixed(2)}</p>
                <button onclick="verProduto(${prod.id})">Ver detalhes</button>
            `;
            lista.appendChild(card);
        });
    }

    async function filtrarProdutos() {
        const tipo = filtroTipo.value;
        const marca = filtroMarca.value;
        const preco = filtroPreco.value;

        let resultado = await buscarProdutos();

        if (tipo) resultado = resultado.filter(p => p.tipo === tipo);
        if (marca) resultado = resultado.filter(p => p.marca === marca);

        if (preco) {
            const [min, max] = preco.split("-").map(Number);
            resultado = resultado.filter(p => {
                if (!max) return p.preco >= min;
                return p.preco >= min && p.preco <= max;
            });
        }

        exibirProdutos(resultado);
    }

    filtroTipo.addEventListener("change", filtrarProdutos);
    filtroMarca.addEventListener("change", filtrarProdutos);
    filtroPreco.addEventListener("change", filtrarProdutos);

    exibirProdutos(await buscarProdutos());
});

function verProduto(id) {
    localStorage.setItem("produtoSelecionado", id);
    window.location.href = "pagamento.html";
}