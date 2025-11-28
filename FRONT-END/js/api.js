const API_BASE_URL = "http://localhost:3000/produtos";

async function buscarProdutos() {
    try {
        const response = await fetch(API_BASE_URL);
        if (!response.ok) {
            throw new Error(`Erro ao buscar produtos: ${response.statusText}`);
        }
        return await response.json();
    } catch (error) {
        console.error("Falha ao carregar produtos:", error);
        return [];
    }
}

async function buscarProdutoCompleto(tipoCabelo, oleosidade) {
    try {
        const response = await fetch(`${API_BASE_URL}?tipo=${tipoCabelo}&condicao=${oleosidade}`);

        if (!response.ok) {
            throw new Error(`Erro ao buscar produto: ${response.statusText}`);
        }
        const produtos = await response.json();
        return produtos.length > 0 ? produtos[0] : null;
    } catch (error) {
        console.error("Falha ao buscar produto:", error);
        return null;
    }
}

async function buscarProdutoPorId(id) {
    try {
        const response = await fetch(`${API_BASE_URL}?id=${id}`);

        if (!response.ok) {
            throw new Error(`Erro ao buscar produto por ID: ${response.statusText}`);
        }

        const produtos = await response.json();
        return produtos.length > 0 ? produtos[0] : null;
    } catch (error) {
        console.error("Falha ao buscar produto por ID:", error);
        return null;
    }
}