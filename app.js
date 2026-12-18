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


