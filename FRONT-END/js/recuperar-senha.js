document.addEventListener("DOMContentLoaded", () => {

    const form = document.getElementById("recuperarForm");

    form.addEventListener("submit", (e) => {
        e.preventDefault();

        const email = document.getElementById("recuperarEmail").value;
        const novaSenha = document.getElementById("novaSenha").value;

        const usuario = JSON.parse(localStorage.getItem("usuario"));

        if (!usuario) {
            alert("Nenhum usuário cadastrado!");
            return;
        }

        if (usuario.email !== email) {
            alert("E-mail não encontrado!");
            return;
        }

        usuario.senha = novaSenha;
        localStorage.setItem("usuario", JSON.stringify(usuario));

        alert("Senha atualizada com sucesso!");
        window.location.href = "cadastro.html";
    });
});
