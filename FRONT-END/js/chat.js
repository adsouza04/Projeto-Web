document.addEventListener("DOMContentLoaded", () => {
    const chatBox = document.getElementById("chatBox");
    const input = document.getElementById("mensagemUsuario");
    const botao = document.getElementById("enviarMensagem");

    let ultimoAssunto = null; // guarda o tema anterior

    function adicionarMensagem(texto, classe) {
        const msg = document.createElement("div");
        msg.classList.add("mensagem", classe);
        msg.innerHTML = texto;
        chatBox.appendChild(msg);
        chatBox.scrollTop = chatBox.scrollHeight;
    }

    function gerarResposta(mensagem) {
        const texto = mensagem.toLowerCase().trim();

        // ====== CONVERSA BASEADA EM ASSUNTO ======
        if (texto.includes("hidratação") || texto.includes("ressecado")) {
            ultimoAssunto = "hidratação";
            return `
        💧 A hidratação é essencial para cabelos ressecados.
        <br>Use máscaras hidratantes 1 a 2 vezes por semana e evite água muito quente.
        <br>Quer que eu te indique produtos para isso? (responda "sim")
      `;
        }

        if (texto.includes("oleoso") || texto.includes("oleosidade")) {
            ultimoAssunto = "oleoso";
            return `
        🌿 Cabelos oleosos precisam de shampoos com limpeza equilibrada.
        <br>Evite passar condicionador no couro cabeludo.
        <br>Deseja ver sugestões de produtos indicados para esse tipo?
      `;
        }

        if (texto.includes("cabelo cacheado") || texto.includes("cacheado")) {
            ultimoAssunto = "cacheado";
            return `
        🌀 Cabelos cacheados exigem nutrição e definição.
        <br>Procure usar cremes sem enxágue e produtos que contenham óleos naturais.
        <br>Posso te indicar uma rotina de cuidados para cachos?
      `;
        }

        if (texto.includes("sim") && ultimoAssunto) {
            switch (ultimoAssunto) {
                case "hidratação":
                    return "✨ Sugiro o uso da Máscara Restauradora e do Condicionador Nutritivo. Eles devolvem a maciez e o brilho dos fios!";
                case "oleoso":
                    return "🌿 O Shampoo Equilibrante da linha Essential ajuda a controlar a oleosidade sem ressecar o couro cabeludo.";
                case "cacheado":
                    return "🌀 Experimente o Creme de Pentear Nutritivo da Braé Divine! Ele ajuda na definição e hidratação dos cachos.";
                default:
                    return "Posso indicar mais opções de cuidados se quiser 😉";
            }
        }

        // ====== ASSUNTOS GERAIS ======
        if (texto.includes("oi") || texto.includes("olá") || texto.includes("bom dia")) {
            return "Olá! 😊 Sou o assistente Amrl. Posso te ajudar com dicas de produtos, hidratação, tipos de cabelo ou rotina de cuidados.";
        }

        if (texto.includes("compra") || texto.includes("entrega") || texto.includes("preço")) {
            return "🛒 As compras são realizadas em lojas parceiras seguras. O botão 'Comprar agora' te levará direto ao site da loja com o produto escolhido.";
        }

        if (texto.includes("produtos") || texto.includes("lista")) {
            return "Você pode ver todos os produtos na aba <b>Produtos</b>. Lá é possível filtrar por tipo de cabelo, marca e faixa de preço.";
        }

        if (texto.includes("diagnóstico")) {
            return "Para descobrir os produtos ideais, acesse a aba <b>Diagnóstico</b> e responda as 7 perguntas sobre seu cabelo 💇‍♀️.";
        }

        if (texto.includes("rotina") || texto.includes("tratamento")) {
            return "Na página <b>Tratamento</b> você encontra as rotinas recomendadas conforme o seu tipo de cabelo e produtos indicados.";
        }

        if (texto.includes("obrigado") || texto.includes("valeu") || texto.includes("agradeço") || texto.includes("thanks") || texto.includes("obrigada")) {
            ultimoAssunto = null;
            return "De nada! 😊 Estou aqui para ajudar. Quer saber mais sobre cuidados capilares?";
        }

        if (texto.includes("tchau") || texto.includes("até mais") || texto.includes("adeus") || texto.includes("não")) {
            ultimoAssunto = null;
            return "Até mais! 👋 Se precisar de ajuda, é só chamar.";
        }   

        return "Desculpe, ainda não entendi muito bem. Você pode perguntar sobre hidratação, oleosidade, produtos ou rotina de cuidados.";
    }

    // Enviar mensagem
    botao.addEventListener("click", () => {
        const texto = input.value.trim();
        if (texto === "") return;

        adicionarMensagem(texto, "usuario");
        input.value = "";

        setTimeout(() => {
            const resposta = gerarResposta(texto);
            adicionarMensagem(resposta, "bot");
        }, 800);
    });

    input.addEventListener("keypress", (e) => {
        if (e.key === "Enter") botao.click();
    });
});
