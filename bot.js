document.addEventListener("DOMContentLoaded", () => {
  const toggleBtn = document.getElementById("jj-bot-toggle");
  const closeBtn = document.getElementById("jj-bot-close");
  const chatWindow = document.getElementById("jj-bot-window");
  const form = document.getElementById("jj-bot-form");
  const input = document.getElementById("jj-bot-input");
  const messagesBox = document.getElementById("jj-bot-messages");
  const suggestionBtns = document.querySelectorAll(".sug-btn");

  // Função auxiliar de normalização (usa a do app.js se existir, ou cria uma local)
  const normalizar = window.normalizarTexto || ((str) =>
    str.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "").trim()
  );

  toggleBtn.addEventListener("click", () => {
    chatWindow.classList.remove("hidden");
    toggleBtn.classList.add("hidden");
    input.focus();
  });

  closeBtn.addEventListener("click", () => {
    chatWindow.classList.add("hidden");
    toggleBtn.classList.remove("hidden");
  });

  // 1. Ativa o filtro de área na página usando o atributo data-area
  function ativarFiltroReal(nomeArea) {
    const campoBusca = document.getElementById("campoBusca");
    if (campoBusca) campoBusca.value = "";

    const botaoAlvo = document.querySelector(`.filtro-btn[data-area="${nomeArea}"]`);
    if (botaoAlvo) {
      botaoAlvo.click();
      botaoAlvo.scrollIntoView({ behavior: "smooth", block: "center" });
      return true;
    }
    return false;
  }

  // Função auxiliar para rolar e destacar um card usando a classe do CSS
  function destacarCardPorArquivo(arquivo) {
    ativarFiltroReal("Todos");

    setTimeout(() => {
      // Remove destaque de algum card anterior
      document.querySelectorAll(".card-destaque").forEach(c => c.classList.remove("card-destaque"));

      const cardLink = document.querySelector(`a.card[href="${arquivo}"]`);
      if (cardLink) {
        cardLink.scrollIntoView({ behavior: "smooth", block: "center" });
        cardLink.classList.add("card-destaque");

        setTimeout(() => {
          cardLink.classList.remove("card-destaque");
        }, 3000);
      }
    }, 100);
  }

  // 2. Busca direto no array 'experimentos' do app.js (ignorando acentos)
  function buscarExperimentoCompleto(termoLimpo) {
    if (termoLimpo.length < 3 || typeof experimentos === "undefined") return null;

    const encontrado = experimentos.find(exp =>
      normalizar(exp.titulo).includes(termoLimpo) ||
      normalizar(exp.categoria).includes(termoLimpo) ||
      normalizar(exp.descricao).includes(termoLimpo)
    );

    if (encontrado) {
      destacarCardPorArquivo(encontrado.arquivo);
      return encontrado;
    }
    return null;
  }

  // 3. Regras gerais e comandos (palavras-chave sem acento para bater com a normalização)
  const conhecimento = [
    {
      palavras: ["ciberjj", "quem e voce", "seu nome", "assistente"],
      resposta: "Sou o CiberJJ, a inteligência de navegação do JJBRAIN! Digite o nome de uma simulação, assunto (ex: 'API', 'órbita', 'Big O') ou categoria."
    },
    {
      palavras: ["ajuda", "comandos", "o que voce faz"],
      resposta: "Posso filtrar áreas ('Física', 'Matemática 3D', 'Dados', 'Todos'), contar simulações ('Quantos'), sortear ('Surpresa') ou achar qualquer experimento pelo tema!"
    },
    {
      palavras: ["oi", "ola", "eai", "bom dia", "boa tarde", "boa noite"],
      resposta: "E aí! Qual experimento ou área do laboratório você quer explorar hoje?"
    },
    {
      palavras: ["todos", "todas", "limpar", "mostrar tudo"],
      resposta: "Mostrando todas as simulações no catálogo!",
      acao: () => ativarFiltroReal("Todos")
    },
    {
      palavras: ["fisica", "mecanica"],
      resposta: "Filtrei o catálogo para Física & Mecânica para você!",
      acao: () => ativarFiltroReal("Física")
    },
    {
      palavras: ["3d", "matematica", "geometria"],
      resposta: "Pronto! Exibindo as simulações de Matemática & 3D.",
      acao: () => ativarFiltroReal("Matemática & 3D")
    },
    {
      palavras: ["dados", "sistemas", "neural"],
      resposta: "Ativei o filtro de Dados & Sistemas no laboratório!",
      acao: () => ativarFiltroReal("Dados & Sistemas")
    },
    {
      palavras: ["jjbrain", "projeto", "site", "sobre"],
      resposta: "O JJBRAIN é um laboratório interativo com simulações visuais de física, matemática 3D e sistemas complexos."
    }
  ];

  function gerarResposta(textoUsuario) {
    const textoLimpo = normalizar(textoUsuario);

    // Comando especial: Surpresa / Aleatório
    if (
      (textoLimpo.includes("surpresa") || textoLimpo.includes("aleatorio")) &&
      typeof experimentos !== "undefined" &&
      experimentos.length > 0
    ) {
      const indiceSorteado = Math.floor(Math.random() * experimentos.length);
      const sorteado = experimentos[indiceSorteado];
      destacarCardPorArquivo(sorteado.arquivo);

      return {
        texto: `🎲 Simulação sorteada: "${sorteado.titulo}" (${sorteado.categoria}) — ${sorteado.descricao}`,
        link: sorteado.arquivo
      };
    }

    // Comando especial: Contagem dinâmica do laboratório
    if (
      (textoLimpo.includes("quantos") || textoLimpo.includes("total")) &&
      typeof experimentos !== "undefined"
    ) {
      const total = experimentos.length;
      const qtdFisica = experimentos.filter(item => item.area === "Física").length;
      const qtdMat3D = experimentos.filter(item => item.area === "Matemática & 3D").length;
      const qtdDados = experimentos.filter(item => item.area === "Dados & Sistemas").length;

      return {
        texto: `Hoje o JJBRAIN tem ${total} simulações no total: ${qtdFisica} de Física, ${qtdMat3D} de Matemática & 3D e ${qtdDados} de Dados & Sistemas.`
      };
    }

    // Verifica regras gerais
    for (const item of conhecimento) {
      const encontrou = item.palavras.some((palavra) => textoLimpo.includes(palavra));
      if (encontrou) {
        if (item.acao) item.acao();
        return { texto: item.resposta };
      }
    }

    // Busca por tema, título ou descrição
    const exp = buscarExperimentoCompleto(textoLimpo);
    if (exp) {
      return {
        texto: `Achei "${exp.titulo}" (${exp.categoria}): ${exp.descricao}`,
        link: exp.arquivo
      };
    }

    return {
      texto: "Não achei nada com esse termo. Tente 'Física', '3D', 'Dados', 'Surpresa', 'Quantos' ou palavras como 'órbita', 'API' ou 'pistão'."
    };
  }

  function adicionarMensagem(dados, remetente) {
    const div = document.createElement("div");
    div.classList.add("msg", remetente);

    if (typeof dados === "string") {
      div.textContent = dados;
    } else {
      div.textContent = dados.texto;
      if (dados.link) {
        const btnAbrir = document.createElement("a");
        btnAbrir.href = dados.link;
        btnAbrir.className = "bot-link-simulacao";
        btnAbrir.textContent = "Abrir simulação →";
        div.appendChild(document.createElement("br"));
        div.appendChild(btnAbrir);
      }
    }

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


