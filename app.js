const experimentos = [
  {
    arquivo: "espelho.html",
    area: "Física",
    categoria: "Ótica & Geometria",
    titulo: "Simulador Ótico de Espelho",
    descricao: "Cálculo de ângulo de reflexão e inclinação física a partir da distorção vertical aparente."
  },
  {
    arquivo: "fibonacci.html",
    area: "Matemática & 3D",
    categoria: "Biomimética & Matemática",
    titulo: "Espiral de Fibonacci (137,5°)",
    descricao: "Visualização interativa de filotaxia, distribuição de massa contra a gravidade e ângulo áureo."
  },
  {
    arquivo: "gravidade.html",
    area: "Física",
    categoria: "Física & Vetores",
    titulo: "Simulador de Gravidade e Força Centrífuga",
    descricao: "Modelagem vetorial de órbita, atração gravitacional e velocidade tangencial em tempo real."
  },
  {
    arquivo: "arquitetura.html",
    area: "Matemática & 3D",
    categoria: "Arquitetura & Espaço",
    titulo: "Calculadora de Vãos e Proporções",
    descricao: "Projeção espacial em escala, cálculo de diagonal por Pitágoras e proporção áurea de ambientes."
  },
  {
    arquivo: "predio3d.html",
    area: "Matemática & 3D",
    categoria: "Geolocalização & 3D",
    titulo: "Maquete 3D por Coordenadas",
    descricao: "Extrusão 3D rotativa 360° a partir de latitude/longitude real com edição de altura e cores."
  },
  {
    arquivo: "motor.html",
    area: "Física",
    categoria: "Mecânica & Termodinâmica",
    titulo: "Simulador de Motor (Ciclo Otto)",
    descricao: "Cinemática de pistão, biela, virabrequim, válvulas e combustão em 4 tempos com controle de RPM."
  },
  {
    arquivo: "ondas.html",
    area: "Física",
    categoria: "Acústica & Frequência",
    titulo: "Simulador de Ondas e Interferência",
    descricao: "Superposição construtiva e destrutiva de ondas senoidais com ajuste de frequência e fase."
  },
  {
    arquivo: "idiomas.html",
    area: "Dados & Sistemas",
    categoria: "Linguística & Semântica",
    titulo: "Matriz Poliglota",
    descricao: "Comparação simultânea de raízes, estruturas e pronúncias em Português, Inglês, Espanhol, Italiano e Francês."
  },
  {
    arquivo: "clima.html",
    area: "Dados & Sistemas",
    categoria: "APIs & Dados ao Vivo",
    titulo: "Estação Atmosférica",
    descricao: "Leitura em tempo real de temperatura, pressão barométrica, umidade e vetores de vento via API."
  },
  {
    arquivo: "paralaxe.html",
    area: "Matemática & 3D",
    categoria: "Geometria Espacial & Ótica",
    titulo: "Seção Transversal & Paralaxe",
    descricao: "Corte espacial em camadas profundas e distorção perspectiva com controle de ângulo."
  },
  {
    arquivo: "neuralese.html",
    area: "Dados & Sistemas",
    categoria: "IA & Espaço Latente",
    titulo: "Neuralês & Espaço Vetorial",
    descricao: "Decodificador de vetores 4D, fronteiras positivo/negativo na origem, feixes paralelos e álgebra semântica."
  },
  {
    arquivo: "algoritmos.html",
    area: "Dados & Sistemas",
    categoria: "Algoritmos & Big O",
    titulo: "Algoritmos & Estruturas de Dados",
    descricao: "Visualização passo a passo de ordenação de arrays e corrida de complexidade entre Busca Linear O(n) e Binária O(log n)."
  },
  {
    arquivo: "estruturas.html",
    area: "Dados & Sistemas",
    categoria: "Estruturas Lineares • O(1)",
    titulo: "Pilha (LIFO) & Fila (FIFO)",
    descricao: "Simulação visual de controle de fluxo na memória com operações Push, Pop, Enqueue, Dequeue e ponteiros dinâmicos."
  },
  {
    arquivo: "arvore.html",
    area: "Dados & Sistemas",
    categoria: "Estruturas Hierárquicas • O(log n)",
    titulo: "Árvore Binária de Busca (BST)",
    descricao: "Construtor visual de nós hierárquicos no Canvas com rastreamento de busca binária e percurso In-Order."
  }
];

const grid = document.getElementById("gridExperimentos");
const campoBusca = document.getElementById("campoBusca");
const filtrosContainer = document.getElementById("filtrosContainer");
let areaAtual = "Todos";

function renderizarCards(lista) {
  if (lista.length === 0) {
    grid.innerHTML = `
      <div class="sem-resultados">
        Nenhum experimento encontrado com esses filtros.
      </div>
    `;
    return;
  }

  grid.innerHTML = lista.map(item => `
    <a href="${item.arquivo}" class="card">
      <div>
        <div class="card-tag">${item.categoria}</div>
        <h2>${item.titulo}</h2>
        <p>${item.descricao}</p>
      </div>
      <div class="card-link">Abrir experimento &rarr;</div>
    </a>
  `).join("");
}

function aplicarFiltros() {
  const termo = campoBusca.value.toLowerCase().trim();

  const filtrados = experimentos.filter(item => {
    const bateArea = areaAtual === "Todos" || item.area === areaAtual;
    const bateTexto = 
      item.titulo.toLowerCase().includes(termo) ||
      item.categoria.toLowerCase().includes(termo) ||
      item.descricao.toLowerCase().includes(termo);

    return bateArea && bateTexto;
  });

  renderizarCards(filtrados);
}

campoBusca.addEventListener("input", aplicarFiltros);

filtrosContainer.addEventListener("click", (evento) => {
  const botao = evento.target.closest(".filtro-btn");
  if (!botao) return;

  filtrosContainer.querySelector(".ativo").classList.remove("ativo");
  botao.classList.add("ativo");

  areaAtual = botao.dataset.area;
  aplicarFiltros();
});

renderizarCards(experimentos);

const btnTodos = document.getElementById("btnTodos");
if (btnTodos) btnTodos.textContent = `Todos (${experimentos.length})`;

// ==========================================
// ANIMAÇÃO HERO: GRADE CIBERNÉTICA + CÉREBRO
// ==========================================
const canvas = document.getElementById("brainCanvas");

if (canvas) {
  const ctx = canvas.getContext("2d");
  const heroContent = document.getElementById("heroContent");
  const btnRepetir = document.getElementById("btnRepetir");

  let width, height;
  function resize() {
    width = canvas.width = canvas.offsetWidth;
    height = canvas.height = canvas.offsetHeight;
  }
  window.addEventListener("resize", resize);
  resize();

  function gerarPontosCerebro(qtd) {
    const pontos = [];
    const escala = Math.min(width, height) * 0.34;
    const anguloAureo = Math.PI * (3 - Math.sqrt(5));

    for (let i = 0; i < qtd; i++) {
      const ehCerebelo = i >= Math.floor(qtd * 0.86);
      let x, y;

      if (!ehCerebelo) {
        const totalCortex = Math.floor(qtd * 0.86);
        const proporcao = i / totalCortex;
        const angulo = i * anguloAureo;
        const raio = Math.sqrt(proporcao);

        x = Math.cos(angulo) * raio;
        y = Math.sin(angulo) * raio * 0.78;

        if (y > 0.12) {
          y *= 0.42;
        }
        if (x < 0 && y > -0.2) {
          y -= 0.08 * Math.abs(x);
        }

        const sulco = 1 + 0.05 * Math.sin(angulo * 6 + raio * 4);
        x *= sulco * escala;
        y *= sulco * escala;
      } else {
        const idxCerebelo = i - Math.floor(qtd * 0.86);
        const totalCerebelo = qtd - Math.floor(qtd * 0.86);
        const angulo = idxCerebelo * anguloAureo;
        const raio = Math.sqrt(idxCerebelo / totalCerebelo) * 0.30;

        x = (0.44 + Math.cos(angulo) * raio) * escala;
        y = (0.34 + Math.sin(angulo) * raio * 0.75) * escala;
      }

      pontos.push({
        x: Math.random() * width,
        y: height + Math.random() * 200,
        targetX: x,
        targetY: y,
        vx: (Math.random() - 0.5) * 1.5,
        vy: -1.5 - Math.random() * 2
      });
    }
    return pontos;
  }

  let particulas = gerarPontosCerebro(120);
  let gradeOffset = 0;
  let inicio = Date.now();
  let cerebroFormado = false;

  if (btnRepetir) {
    btnRepetir.addEventListener("click", () => {
      particulas = gerarPontosCerebro(120);
      inicio = Date.now();
      cerebroFormado = false;
      heroContent.classList.remove("visivel");
    });
  }

  function animar() {
    const tempo = (Date.now() - inicio) / 1000;
    ctx.fillStyle = "rgba(5, 8, 7, 0.28)";
    ctx.fillRect(0, 0, width, height);

    gradeOffset = (gradeOffset - 1.2) % 40;
    ctx.strokeStyle = "rgba(0, 255, 136, 0.08)";
    ctx.lineWidth = 1;
    for (let x = 0; x < width; x += 40) {
      ctx.beginPath();
      ctx.moveTo(x, 0);
      ctx.lineTo(x, height);
      ctx.stroke();
    }
    for (let y = gradeOffset; y < height; y += 40) {
      ctx.beginPath();
      ctx.moveTo(0, y);
      ctx.lineTo(width, y);
      ctx.stroke();
    }

    const centroX = width / 2;
    const centroY = height / 2 - 45;

    particulas.forEach((p, i) => {
      if (tempo < 2.5) {
        p.x += p.vx;
        p.y += p.vy;
        if (p.y < 0) p.y = height;
      } else {
        const destX = centroX + p.targetX;
        const destY = centroY + p.targetY + Math.sin(tempo * 2 + i) * 2;
        p.x += (destX - p.x) * 0.06;
        p.y += (destY - p.y) * 0.06;
      }

      ctx.fillStyle = "#00ff88";
      ctx.beginPath();
      ctx.arc(p.x, p.y, 2, 0, Math.PI * 2);
      ctx.fill();

      for (let j = i + 1; j < particulas.length; j++) {
        const p2 = particulas[j];
        const dist = Math.hypot(p.x - p2.x, p.y - p2.y);
        if (dist < 48) {
          ctx.strokeStyle = `rgba(0, 255, 136, ${(1 - dist / 48) * 0.65})`;
          ctx.lineWidth = 0.75;
          ctx.beginPath();
          ctx.moveTo(p.x, p.y);
          ctx.lineTo(p2.x, p2.y);
          ctx.stroke();
        }
      }
    });

    if (tempo > 3.5 && !cerebroFormado) {
      cerebroFormado = true;
      heroContent.classList.add("visivel");
    }
// 1. Função utilitária compartilhada (fica disponível para o app.js e para o bot.js!)
window.normalizarTexto = (str) =>
  str.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "").trim();

// 2. Busca principal agora ignora acentos e maiúsculas
function aplicarFiltros() {
  const termo = window.normalizarTexto(campoBusca.value);

  const filtrados = experimentos.filter(item => {
    const bateArea = areaAtual === "Todos" || item.area === areaAtual;
    const bateTexto = 
      window.normalizarTexto(item.titulo).includes(termo) ||
      window.normalizarTexto(item.categoria).includes(termo) ||
      window.normalizarTexto(item.descricao).includes(termo);

    return bateArea && bateTexto;
  });

  renderizarCards(filtrados);
}

// 3. Otimização de performance no loop de partículas do Canvas (sem Math.hypot)
// Substitua o loop interno (for j) dentro de animar() por este:
const distMax = 48;
const distMaxSq = distMax * distMax; // 2304

for (let j = i + 1; j < particulas.length; j++) {
  const p2 = particulas[j];
  const dx = p.x - p2.x;
  const dy = p.y - p2.y;
  const distSq = dx * dx + dy * dy; // Muito mais rápido que Math.hypot()

  if (distSq < distMaxSq) {
    const dist = Math.sqrt(distSq); // Só calcula raiz quadrada quando realmente vai desenhar a linha!
    ctx.strokeStyle = `rgba(0, 255, 136, ${(1 - dist / distMax) * 0.65})`;
    ctx.lineWidth = 0.75;
    ctx.beginPath();
    ctx.moveTo(p.x, p.y);
    ctx.lineTo(p2.x, p2.y);
    ctx.stroke();
  }
}

    requestAnimationFrame(animar);
  }

  animar();
}






