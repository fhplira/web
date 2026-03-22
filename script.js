document.addEventListener("DOMContentLoaded", function() {
    
    // --- 1. TEMA CLARO / ESCURO ---
    const btnTema = document.getElementById("btn-tema");
    const body = document.body;

    btnTema.addEventListener("click", () => {
        body.classList.toggle("tema-escuro");
        // Troca o ícone do botão
        if (body.classList.contains("tema-escuro")) {
            btnTema.textContent = "☀️";
        } else {
            btnTema.textContent = "🌙";
        }
    });

    // --- 2. MENU MOBILE DINÂMICO ---
    const btnMenuMobile = document.getElementById("btn-menu-mobile");
    const navMenu = document.getElementById("nav-menu");

    btnMenuMobile.addEventListener("click", () => {
        navMenu.classList.toggle("show");
    });

    // --- 3. NAVEGAÇÃO E SCROLL SPY (ROLAGEM CONTÍNUA) ---
    const navLinks = document.querySelectorAll(".nav-link");
    const sections = document.querySelectorAll(".section");

    // Fecha o menu mobile ao clicar em um link (não impede a âncora)
    navLinks.forEach(link => {
        link.addEventListener("click", () => {
            navMenu.classList.remove("show");
        });
    });

    // Função que pinta o link do menu correspondente à seção atual lida
    window.addEventListener("scroll", () => {
        let current = "";

        sections.forEach(section => {
            const sectionTop = section.offsetTop;
            // Verifica a rolagem menos um recuo para acender o menu na hora certa
            if (window.scrollY >= sectionTop - 150) { 
                current = section.getAttribute("id");
            }
        });

        navLinks.forEach(link => {
            link.classList.remove("active");
            if (link.getAttribute("href") === `#${current}`) {
                link.classList.add("active");
            }
        });
    });

    // --- 4. FORMULÁRIO E MODAL ---
    const form = document.getElementById("form-contato");
    const btnEnviar = document.getElementById("btn-enviar");
    const modal = document.getElementById("modal-mensagem");
    const btnFecharModal = document.getElementById("fechar-modal");

    form.addEventListener("submit", function(event) {
        event.preventDefault(); // Aqui o event.preventDefault() é correto, pois impede a página de recarregar ao enviar o form

        // Reseta mensagens de erro
        document.getElementById("erro-nome").textContent = "";
        document.getElementById("erro-email").textContent = "";
        document.getElementById("erro-mensagem").textContent = "";

        const nome = document.getElementById("nome").value.trim();
        const email = document.getElementById("email").value.trim();
        const mensagem = document.getElementById("mensagem").value.trim();

        let isValid = true;

        if (nome === "") { document.getElementById("erro-nome").textContent = "Obrigatório."; isValid = false; }
        
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (email === "") { 
            document.getElementById("erro-email").textContent = "Obrigatório."; isValid = false; 
        } else if (!emailRegex.test(email)) { 
            document.getElementById("erro-email").textContent = "E-mail inválido."; isValid = false; 
        }

        if (mensagem === "") { document.getElementById("erro-mensagem").textContent = "Obrigatório."; isValid = false; }

        if (isValid) {
            const textoOriginalBtn = btnEnviar.textContent;
            btnEnviar.textContent = "Enviando...";
            btnEnviar.disabled = true;

            // Simula envio (2 segundos)
            setTimeout(() => {
                form.reset();
                btnEnviar.textContent = textoOriginalBtn;
                btnEnviar.disabled = false;
                
                // Abre o Modal de Sucesso
                modal.classList.remove("hidden");
            }, 2000);
        }
    });

    // Fechar o modal ao clicar no 'X'
    btnFecharModal.addEventListener("click", () => {
        modal.classList.add("hidden");
    });

    // Fechar o modal ao clicar fora da caixa principal do modal
    window.addEventListener("click", (event) => {
        if (event.target === modal) {
            modal.classList.add("hidden");
        }
    });
});