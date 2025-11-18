document.addEventListener("DOMContentLoaded", () => {
    const loginSection = document.getElementById("login-section");
    const cadastroSection = document.getElementById("cadastro-section");
    const mostrarCadastro = document.getElementById("mostrarCadastro");
    const mostrarLogin = document.getElementById("mostrarLogin");

    // alternar entre login e cadastro
    mostrarCadastro?.addEventListener("click", () => {
        loginSection.style.display = "none";
        cadastroSection.style.display = "block";
    });

    mostrarLogin?.addEventListener("click", () => {
        cadastroSection.style.display = "none";
        loginSection.style.display = "block";
    });

    // Cadastro
    const cadastroForm = document.getElementById("cadastroForm");
    cadastroForm?.addEventListener("submit", (e) => {
        e.preventDefault();

        const nome = document.getElementById("cadastroNome").value;
        const email = document.getElementById("cadastroEmail").value;
        const senha = document.getElementById("cadastroSenha").value;

        const usuario = { nome, email, senha };
        localStorage.setItem("usuario", JSON.stringify(usuario));

        alert("Cadastro realizado com sucesso!");
        cadastroForm.reset();
        cadastroSection.style.display = "none";
        loginSection.style.display = "block";
    });

    // Login
    const loginForm = document.getElementById("loginForm");
    loginForm?.addEventListener("submit", (e) => {
        e.preventDefault();

        const email = document.getElementById("loginEmail").value;
        const senha = document.getElementById("loginSenha").value;
        const usuarioSalvo = JSON.parse(localStorage.getItem("usuario"));

        if (!usuarioSalvo) {
            alert("Nenhum usuário cadastrado!");
            return;
        }

        if (usuarioSalvo.email === email && usuarioSalvo.senha === senha) {
            alert(`Bem-vindo(a), ${usuarioSalvo.nome}!`);
            window.location.href = "diagnostico.html";
        } else {
            alert("E-mail ou senha incorretos!");
        }
    });
});
