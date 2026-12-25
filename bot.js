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

  // 1. Ativa o filtro de área na página e limpa a barra de busca
  function ativarFiltroReal(nomeCategoria) {
    const campoBusca = document.getElementById("campoBusca");
    if (campoBusca) campoBusca.value = "";

    const botoesPagina = document.querySelectorAll("button:not(#jj-bot-widget button)");
    for (const btn of botoesPagina) {
      if (btn.textContent.toLowerCase().includes(nomeCategoria.toLowerCase())) {
        btn.click();
        btn.scrollIntoView({ behavior: "smooth", block: "center" });
        return true;
      }
    }
    return false;
  }

  // Função auxiliar para rolar e destacar um card específico
  function destacarCardPorArquivo(arquivo) {
    ativarFiltroReal("Todos");

    setTimeout(() => {
      const cardLink = document.querySelector(`a.card[href="${arquivo}"]`);
      if (cardLink) {
        cardLink.scrollIntoView({ behavior: "smooth", block: "center" });
        cardLink.style.outline = "2px solid #00ff88";
        cardLink.style.boxShadow = "0 0 20px rgba(0, 255, 136, 0.5)";
        setTimeout(() => {
          cardLink.style.outline = "";
          cardLink.style.boxShadow = "";
        }, 3000);
      }
    }, 100);
  }

  // 2. Busca direto no array 'experimentos' do app.js (título, categoria ou descrição)
  function buscarExperimentoCompleto(termo) {
    if (termo.length < 3 || typeof experimentos === "undefined") return null;

    const encontrado = experimentos.find(exp =>
      exp.titulo.toLowerCase().includes(termo) ||
      exp.categoria.toLowerCase().includes(termo) ||
      exp.descricao.toLowerCase().includes(termo)
    );

    if (encontrado) {
      destacarCardPorArquivo(encontrado.arquivo);
      return encontrado;
    }
    return null;
  }

  // 3. Regras gerais e comandos
  const conhecimento = [
    {
      palavras: ["ciberjj", "quem e voce", "quem é você", "seu nome", "assistente"],
      resposta: "Sou o CiberJJ, a inteligência de navegação do JJBRAIN! Digite o nome de uma simulação, assunto (ex: 'API', 'órbita', 'Big O') ou categoria."
    },
    {
      palavras: ["ajuda", "comandos", "o que voce faz", "o que você faz"],
      resposta: "Posso filtrar áreas ('Física', 'Matemática 3D', 'Dados', 'Todos'), sortear uma simulação ('Surpresa') ou encontrar qualquer experimento pelo tema!"
    },
    {
      palavras: ["oi", "ola", "olá", "eai", "bom dia", "boa tarde", "boa noite"],
      resposta: "E aí! Qual experimento ou área do laboratório você quer explorar hoje?"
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

    // Comando especial: Surpresa / Aleatório
    if (
      (textoLimpo.includes("surpresa") || textoLimpo.includes("aleatorio") || textoLimpo.includes("aleatório")) &&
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

    // 👉 COLE O NOVO BLOCO AQUI (entre o "Surpresa" e o "for") 👈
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
      };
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
      texto: "Não achei nada com esse termo. Tente 'Física', '3D', 'Dados', 'Surpresa' ou palavras como 'órbita', 'API' ou 'piston'."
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
        btnAbrir.textContent = "Abrir simulação →";
        btnAbrir.style.display = "inline-block";
        btnAbrir.style.marginTop = "8px";
        btnAbrir.style.color = "var(--primary, #00ff88)";
        btnAbrir.style.fontWeight = "bold";
        btnAbrir.style.textDecoration = "none";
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
      
 function ativarFiltroReal(nomeArea) {
  const campoBusca = document.getElementById("campoBusca");
  if (campoBusca) campoBusca.value = "";

  // Busca direto pelo atributo data-area! Ex: "Todos", "Física", "Matemática & 3D", "Dados & Sistemas"
  const botaoAlvo = document.querySelector(`.filtro-btn[data-area="${nomeArea}"]`);
  if (botaoAlvo) {
    botaoAlvo.click();
    botaoAlvo.scrollIntoView({ behavior: "smooth", block: "center" });
    return true;
  }
  return false;
}
   });
  });
});

