document.addEventListener("DOMContentLoaded", function() {

    const form = document.getElementById("form-contato");
    const mensagemSucesso = document.getElementById("mensagem-sucesso");
    const btnEnviar = document.getElementById("btn-enviar");

    form.addEventListener("submit", function(event) {

        // Impede o recarregamento da página
        event.preventDefault();

        // Reseta as mensagens de erro
        document.getElementById("erro-nome").textContent = "";
        document.getElementById("erro-email").textContent = "";
        document.getElementById("erro-mensagem").textContent = "";
        mensagemSucesso.classList.add("hidden");

        // Captura os valores dos campos
        const nome = document.getElementById("nome").value.trim();
        const email = document.getElementById("email").value.trim();
        const mensagem = document.getElementById("mensagem").value.trim();

        let isValid = true;

        // Validação do Nome
        if (nome === "") {
            document.getElementById("erro-nome").textContent = "O campo nome é obrigatório.";
            isValid = false;
        }

        // Validação do E-mail (formato simples)
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (email === "") {
            document.getElementById("erro-email").textContent = "O campo e-mail é obrigatório.";
            isValid = false;
        } else if (!emailRegex.test(email)) {
            document.getElementById("erro-email").textContent = "Por favor, insira um e-mail válido.";
            isValid = false;
        }

        // Validação da Mensagem
        if (mensagem === "") {
            document.getElementById("erro-mensagem").textContent = "A mensagem não pode estar vazia.";
            isValid = false;
        }

        // Se tudo estiver válido, simula o envio
        if (isValid) {

            // Altera o estado do botão para dar feedback visual
            const textoOriginalBtn = btnEnviar.textContent;
            btnEnviar.textContent = "Enviando...";
            btnEnviar.disabled = true;

            // Simula um delay de servidor (ex: 2 segundos)
            setTimeout(() => {
                
                // Mostra mensagem de sucesso
                mensagemSucesso.classList.remove("hidden");
                
                // Limpa o formulário
                form.reset();

                // Restaura o botão
                btnEnviar.textContent = textoOriginalBtn;
                btnEnviar.disabled = false;

                // Esconde a mensagem de sucesso após 5 segundos
                setTimeout(() => {
                    mensagemSucesso.classList.add("hidden");
                }, 5000);

            }, 2000); // 2000 milissegundos = 2 segundos
        }
    });
});