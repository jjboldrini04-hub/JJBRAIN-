document.addEventListener("DOMContentLoaded", () => {
  const toggleBtn = document.getElementById("jj-bot-toggle");
  const closeBtn = document.getElementById("jj-bot-close");
  const chatWindow = document.getElementById("jj-bot-window");
  const form = document.getElementById("jj-bot-form");
  const input = document.getElementById("jj-bot-input");
  const messagesBox = document.getElementById("jj-bot-messages");
  const suggestionBtns = document.querySelectorAll(".sug-btn");

  // 1. Abrir e fechar a janela
  toggleBtn.addEventListener("click", () => {
    chatWindow.classList.remove("hidden");
    toggleBtn.classList.add("hidden");
    input.focus();
  });

  closeBtn.addEventListener("click", () => {
    chatWindow.classList.add("hidden");
    toggleBtn.classList.remove("hidden");
  });

  // 2. Base de conhecimento (Regras de palavras-chave)
  const conhecimento = [
    {
      palavras: ["oi", "ola", "olá", "eai", "bom dia", "boa tarde", "boa noite"],
      resposta: "E aí! Bem-vindo ao JJBRAIN. Quer explorar alguma simulação específica?"
    },
    {
      palavras: ["jjbrain", "projeto", "site", "sobre", "o que e"],
      resposta: "O JJBRAIN é um laboratório interativo com 14 simulações visuais de física, matemática 3D e sistemas complexos."
    },
    {
      palavras: ["fisica", "física", "mecanica", "mecânica"],
      resposta: "Na aba Física & Mecânica você encontra experimentos interativos de movimento, forças e dinâmica. Use os filtros no topo para isolar essa categoria!"
    },
    {
      palavras: ["3d", "matematica", "matemática", "geometria"],
      resposta: "Em Matemática & 3D exploramos geometria espacial, proporções arquitetônicas e formas visuais interativas."
    },
    {
      palavras: ["dados", "sistemas", "neural"],
      resposta: "A categoria Dados & Sistemas reúne simulações de redes, estruturas lógicas e visualização de informação."
    },
    {
      palavras: ["autor", "criador", "quem fez", "github"],
      resposta: "Desenvolvido por JJBoldrini com código aberto disponível no GitHub."
    }
  ];

  // 3. Função que decide a resposta (no futuro, trocaremos só isso pela API real!)
  function gerarResposta(textoUsuario) {
    const textoLimpo = textoUsuario.toLowerCase().trim();

    for (const item of conhecimento) {
      const encontrou = item.palavras.some((palavra) => textoLimpo.includes(palavra));
      if (encontrou) {
        return item.resposta;
      }
    }

    return "Ainda estou em treinamento! Tente perguntar sobre 'Física', 'Matemática 3D', 'Dados' ou 'o que é o JJBRAIN'.";
  }

  // 4. Adiciona balão de mensagem na tela
  function adicionarMensagem(texto, remetente) {
    const div = document.createElement("div");
    div.classList.add("msg", remetente);
    div.textContent = texto;
    messagesBox.appendChild(div);
    messagesBox.scrollTop = messagesBox.scrollHeight;
  }

  // 5. Envio do formulário
  function processarEnvio(texto) {
    if (!texto) return;
    adicionarMensagem(texto, "user");
    input.value = "";

    setTimeout(() => {
      const resposta = gerarResposta(texto);
      adicionarMensagem(resposta, "bot");
    }, 350); // Pequeno atraso para parecer natural
  }

  form.addEventListener("submit", (e) => {
    e.preventDefault();
    processarEnvio(input.value);
  });

  // Botões de sugestão rápida
  suggestionBtns.forEach((btn) => {
    btn.addEventListener("click", () => {
      processarEnvio(btn.textContent);
    });
  });
});
