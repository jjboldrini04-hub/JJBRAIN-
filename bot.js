document.addEventListener("DOMContentLoaded", () => {
  const toggleBtn = document.getElementById("jj-bot-toggle");
  const closeBtn = document.getElementById("jj-bot-close");
  const chatWindow = document.getElementById("jj-bot-window");
  const form = document.getElementById("jj-bot-form");
  const input = document.getElementById("jj-bot-input");
  const messagesBox = document.getElementById("jj-bot-messages");
  const suggestionBtns = document.querySelectorAll(".sug-btn");

  toggleBtn.addEventListener("click", () => {
    chatWindow.classList.remove("hidden");
    toggleBtn.classList.add("hidden");
    input.focus();
  });

  closeBtn.addEventListener("click", () => {
    chatWindow.classList.add("hidden");
    toggleBtn.classList.remove("hidden");
  });

  // === FUNÇÕES DE CONEXÃO COM A PÁGINA REAL ===

  // 1. Clica no botão de filtro da página pelo texto dele
  function ativarFiltroReal(nomeCategoria) {
    // Procura todos os botões da página (exceto os de dentro do próprio bot)
    const botoesPagina = document.querySelectorAll("button:not(#jj-bot-widget button)");
    
    for (const btn of botoesPagina) {
      if (btn.textContent.toLowerCase().includes(nomeCategoria.toLowerCase())) {
        btn.click(); // Simula o clique real do usuário!
        btn.scrollIntoView({ behavior: "smooth", block: "center" });
        return true;
      }
    }
    return false;
  }

  // 2. Procura um card na página pelo termo digitado e destaca ele
  function buscarCardReal(termo) {
    if (termo.length < 3) return null;

    // Primeiro reseta o filtro para "Todos" para garantir que o card esteja visível
    ativarFiltroReal("Todos");

    // Procura nos títulos dos cards (ajuste o seletor se seus cards usarem outra classe)
    const titulosCards = document.querySelectorAll("main h2, main h3, .card h2, .card h3, [class*='card'] h3");

    for (const titulo of titulosCards) {
      if (titulo.textContent.toLowerCase().includes(termo)) {
        const card = titulo.closest("div, article, a") || titulo;
        
        // Rola até o card e cria um destaque visual temporário
        card.scrollIntoView({ behavior: "smooth", block: "center" });
        card.style.outline = "2px solid #4da0c4";
        card.style.boxShadow = "0 0 20px rgba(77, 160, 196, 0.6)";
        
        setTimeout(() => {
          card.style.outline = "";
          card.style.boxShadow = "";
        }, 3000);

        return titulo.textContent.trim();
      }
    }
    return null;
  }

  // === BASE DE CONHECIMENTO COM AÇÕES ===
  const conhecimento = [
    {
      palavras: ["ciberjj", "quem e voce", "quem é você", "seu nome", "assistente"],
      resposta: "Sou o CiberJJ, a inteligência de navegação do JJBRAIN! Digite o nome de uma simulação ou categoria e eu levo você até ela."
    },
    
    {
      palavras: ["oi", "ola", "olá", "eai", "bom dia", "boa tarde", "boa noite"],
      resposta: "E aí! Posso filtrar categorias ou achar qualquer simulação para você. Digite o nome de um experimento ou categoria!"

    },
    {
      palavras: ["todos", "todas", "limpar", "mostrar tudo"],
      resposta: "Mostrando todas as 14 simulações no catálogo!",
      acao: () => ativarFiltroReal("Todos")
    },
    {
      palavras: ["fisica", "física", "mecanica", "mecânica"],
      resposta: "Filtrei o catálogo para Física & Mecânica para você!",
      acao: () => ativarFiltroReal("Física")
    },
    {
      palavras: ["3d", "matematica", "matemática", "geometria"],
      resposta: "Pronto! Exibindo as simulações de Matemática & 3D.",
      acao: () => ativarFiltroReal("Matemática")
    },
    {
      palavras: ["dados", "sistemas", "neural"],
      resposta: "Ativei o filtro de Dados & Sistemas no laboratório!",
      acao: () => ativarFiltroReal("Dados")
    },
    {
      palavras: ["jjbrain", "projeto", "site", "sobre"],
      resposta: "O JJBRAIN é um laboratório interativo com 14 simulações visuais de física, matemática 3D e sistemas complexos."
    }
  ];

  function gerarResposta(textoUsuario) {
    const textoLimpo = textoUsuario.toLowerCase().trim();

    // 1º: Verifica se bate com alguma regra/filtro
    for (const item of conhecimento) {
      const encontrou = item.palavras.some((palavra) => textoLimpo.includes(palavra));
      if (encontrou) {
        if (item.acao) item.acao(); // Executa a ação na página!
        return item.resposta;
      }
    }

    // 2º: Se não for uma regra fixa, tenta achar um Card com o nome digitado
    const cardEncontrado = buscarCardReal(textoLimpo);
    if (cardEncontrado) {
      return `Encontrei a simulação "${cardEncontrado}"! Destaquei o card dela na tela para você.`;
    }

    return "Não achei essa simulação específica. Tente digitar 'Física', '3D', 'Dados', 'Todos' ou o nome de um card.";
  }

  function adicionarMensagem(texto, remetente) {
    const div = document.createElement("div");
    div.classList.add("msg", remetente);
    div.textContent = texto;
    messagesBox.appendChild(div);
    messagesBox.scrollTop = messagesBox.scrollHeight;
  }

  function processarEnvio(texto) {
    if (!texto) return;
    adicionarMensagem(texto, "user");
    input.value = "";

    setTimeout(() => {
      const resposta = gerarResposta(texto);
      adicionarMensagem(resposta, "bot");
    }, 300);
  }

  form.addEventListener("submit", (e) => {
    e.preventDefault();
    processarEnvio(input.value);
  });

  suggestionBtns.forEach((btn) => {
    btn.addEventListener("click", () => {
      processarEnvio(btn.textContent);
    });
  });
});

