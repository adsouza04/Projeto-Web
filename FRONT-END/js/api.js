// Simulação de API local de produtos

const produtos = [
    { id: 1, nome: "Shampoo Hidratante", tipo: "Seco", marca: "Braé Divine", preco: 38.90, recomendacao: "Hidratação profunda" },
    { id: 2, nome: "Condicionador Nutritivo", tipo: "Crespo", marca: "Braé Divine", preco: 47.94, recomendacao: "Nutrição intensa" },
    { id: 3, nome: "Máscara Restauradora", tipo: "Cacheado", marca: "Braé Essential", preco: 89.94, recomendacao: "Reconstrução capilar" },
    { id: 4, nome: "Shampoo Equilibrante", tipo: "Oleoso", marca: "Braé Essential", preco: 59.92, recomendacao: "Controle da oleosidade" },
    { id: 5, nome: "Leave-in Protetor", tipo: "Liso", marca: "Braé Divine", preco: 76.92, recomendacao: "Proteção térmica" },
    { id: 6, nome: "Óleo Capilar", tipo: "Ondulado", marca: "Braé Essential", preco: 59.95, recomendacao: "Brilho e nutrição" }
];

function buscarProdutos() {
    return produtos;
}

function buscarProdutoPorTipo(tipoCabelo) {
    return produtos.find(p => p.tipo === tipoCabelo);
}

function buscarProdutoPorId(id) {
    return produtos.find(p => p.id === id);
}
