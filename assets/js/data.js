/* ==========================================================================
   NFA — Dados do Website (assets/js/data.js)
   Edite este ficheiro para atualizar tecnologias, curiosidades, galeria ou perguntas do quiz.
   ========================================================================== */

/* Prefixo para chegar à raiz do site: vazio no index.html e "../" nas páginas dentro de html/ */
var ROOT = window.location.pathname.indexOf("/html/") !== -1 ? "../" : "";


window.NFA_DATA = {
  /* ---------- Tecnologias (5) ---------- */
  techs: [
    {
      id: "nanotecnologia",
      title: "Nanotecnologia",
      tag: "À ESCALA DO ÁTOMO",
      image: ROOT + "assets/images/nano-hero.webp",
      detail: "A nanotecnologia trabalha com materiais entre cerca de 1 e 100 nanómetros. Um fio de cabelo tem cerca de 80 000 nanómetros de espessura. A essa escala, os materiais podem ganhar novas propriedades, como mais resistência ou melhor condução elétrica.",
      exemplos: ["Telemóveis e baterias", "Painéis solares", "Protetores solares"],
      africa: [
        { text: "Filtrar água com membranas muito finas", estado: "em-uso" },
        { text: "Levar medicamentos diretamente às células doentes", estado: "investigacao" },
        { text: "Conservar os alimentos durante mais tempo", estado: "investigacao" }
      ]
    },
    {
      id: "inteligencia-artificial",
      title: "Inteligência Artificial",
      tag: "MÁQUINAS QUE APRENDEM",
      image: ROOT + "assets/images/inteligencia-artificial.webp",
      detail: "Em vez de seguir apenas regras fixas, um sistema de inteligência artificial aprende com exemplos. Depois de analisar muitos dados, reconhece padrões, faz previsões e apoia decisões, que devem continuar a ser acompanhadas por pessoas.",
      exemplos: ["Tradução automática", "Assistentes de voz", "Recomendações nas redes sociais"],
      africa: [
        { text: "Apoiar os médicos na leitura de exames", estado: "em-uso" },
        { text: "Detetar pragas a partir de fotografias", estado: "em-uso" },
        { text: "Prever o consumo de energia e as avarias", estado: "em-uso" }
      ]
    },
    {
      id: "iot-drones",
      title: "IoT e Drones",
      tag: "O MUNDO LIGADO",
      image: ROOT + "assets/images/agricultura.webp",
      detail: "A Internet das Coisas (IoT) liga objetos e sensores à rede, para medir e agir à distância. Os drones levam esses sensores e câmaras pelo ar e chegam a locais de difícil acesso.",
      exemplos: ["Relógios inteligentes", "Localização de veículos", "Fotografia aérea"],
      africa: [
        { text: "Entregar medicamentos em zonas remotas", estado: "em-uso" },
        { text: "Medir a humidade do solo e poupar água", estado: "em-uso" },
        { text: "Detetar fugas e inspecionar pontes", estado: "em-uso" }
      ]
    },
    {
      id: "biotecnologia",
      title: "Biotecnologia",
      tag: "A VIDA COMO TECNOLOGIA",
      image: ROOT + "assets/images/biotecnologia.webp",
      detail: "A biotecnologia usa organismos vivos, ou partes deles, para criar produtos e resolver problemas. Permite produzir medicamentos, diagnosticar doenças e melhorar culturas agrícolas.",
      exemplos: ["Vacinas e insulina", "Testes rápidos", "Sementes melhoradas"],
      africa: [
        { text: "Produzir vacinas e testes rápidos", estado: "em-uso" },
        { text: "Criar culturas mais resistentes à seca", estado: "investigacao" },
        { text: "Transformar resíduos em biogás", estado: "em-uso" }
      ]
    },
    {
      id: "impressao-3d",
      title: "Impressão 3D",
      tag: "DO DIGITAL AO REAL",
      image: ROOT + "assets/images/impressao-3d.webp",
      detail: "A impressora lê um modelo digital e deposita material, camada sobre camada, até formar o objeto. Pode usar plástico, metal, resina ou até betão, e fabrica peças únicas sem precisar de moldes.",
      exemplos: ["Próteses e aparelhos dentários", "Peças de reposição", "Protótipos"],
      africa: [
        { text: "Fabricar próteses à medida", estado: "em-uso" },
        { text: "Produzir peças de reposição perto de quem precisa", estado: "em-uso" },
        { text: "Construir casas com componentes de betão impresso", estado: "investigacao" }
      ]
    }
  ],

  /* ---------- Perguntas do Quiz (2 por tecnologia) ---------- */
  questions: [
    {
      question: "Qual é a escala em que a nanotecnologia geralmente trabalha?",
      options: ["Entre 1 e 100 nanómetros", "Entre 1 e 100 metros", "Entre 1 e 100 quilómetros"],
      answer: 0,
      info: "Um nanómetro equivale a 10⁻⁹ m. É uma escala invisível a olho nu!"
    },
    {
      question: "Como podem os nanomateriais ajudar no acesso à água potável?",
      options: ["Aumentando a quantidade de chuva", "Com membranas que filtram contaminantes", "Tornando a água doce em água salgada"],
      answer: 1,
      info: "Membranas com nanomateriais podem reter bactérias, metais pesados e outros contaminantes."
    },
    {
      question: "Como aprende um sistema de inteligência artificial?",
      options: ["Adivinhando sem dados", "Copiando o cérebro de uma pessoa", "Encontrando padrões em muitos exemplos"],
      answer: 2,
      info: "Quanto melhores e mais variados forem os dados, mais fiáveis tendem a ser os resultados."
    },
    {
      question: "Como pode a IA apoiar os médicos?",
      options: ["Ajudando a analisar exames médicos", "Substituindo todos os hospitais", "Eliminando a necessidade de doentes"],
      answer: 0,
      info: "A IA pode assinalar sinais suspeitos num exame, mas a decisão continua a ser do médico."
    },
    {
      question: "O que significa «Internet das Coisas»?",
      options: ["Uma loja online de objetos", "Objetos e sensores ligados à rede", "Uma rede social para empresas"],
      answer: 1,
      info: "Sensores, relógios e contadores recolhem dados e enviam-nos pela rede."
    },
    {
      question: "Que vantagem tem um drone na entrega de medicamentos?",
      options: ["Produz os medicamentos em voo", "Nunca precisa de energia", "Chega a zonas com estradas difíceis"],
      answer: 2,
      info: "O Ruanda usa drones para entregar sangue a hospitais desde 2016."
    },
    {
      question: "O que utiliza a biotecnologia para criar produtos?",
      options: ["Organismos vivos ou partes deles", "Apenas metais", "Apenas programas de computador"],
      answer: 0,
      info: "Vacinas, insulina e muitos testes de diagnóstico resultam da biotecnologia."
    },
    {
      question: "Como pode a biotecnologia ajudar a agricultura?",
      options: ["Parando a chuva", "Desenvolvendo culturas mais resistentes à seca", "Substituindo o solo por plástico"],
      answer: 1,
      info: "Plantas mais resistentes ajudam a proteger as colheitas em climas difíceis."
    },
    {
      question: "Como é criado um objeto na impressão 3D?",
      options: ["Esculpido numa pedra", "Colado a partir de papel", "Camada a camada, a partir de um modelo digital"],
      answer: 2,
      info: "A impressora segue o modelo digital e deposita material até completar o objeto."
    },
    {
      question: "Qual destas é um uso da impressão 3D na medicina?",
      options: ["Próteses feitas à medida", "Previsão do tempo", "Purificação do ar"],
      answer: 0,
      info: "Cada prótese pode ser desenhada para a pessoa que a vai usar."
    }
  ],

  /* ---------- Curiosidades (Galeria) ---------- */
  facts: [
    { number: "01", title: "Invisível, mas presente.", text: "Um fio de cabelo humano tem cerca de 80 000 nanómetros de espessura. A nanotecnologia trabalha, em geral, entre 1 e 100." },
    { number: "02", title: "Aprender com exemplos.", text: "Para reconhecer uma praga numa folha, um sistema de IA analisa primeiro muitas fotografias de folhas saudáveis e doentes." },
    { number: "03", title: "Sangue que chega pelo ar.", text: "Desde 2016, o Ruanda usa drones para entregar sangue a hospitais em zonas de difícil acesso." },
    { number: "04", title: "Bactérias que ajudam a tratar.", text: "A insulina humana pode ser produzida por bactérias modificadas. Chegou aos doentes na década de 1980." },
    { number: "05", title: "Uma invenção dos anos 80.", text: "A impressão 3D nasceu na década de 1980. Hoje usa-se para criar próteses, peças de máquinas e até casas." },
    { number: "06", title: "Inovação com responsabilidade.", text: "Avaliar o impacto de cada tecnologia na saúde, no ambiente e na privacidade é tão importante como criar novas soluções." }
  ],

  /* ---------- Cenas da Apresentação Visual Interativa ---------- */
  scenes: [
    { label: "01 / APRESENTAÇÃO DA NFA", title: "Aproximar a ciência de todos os africanos.", text: "A NFA — Novas Tecnologias para o Futuro de África nasce na UCAN para explicar as tecnologias emergentes de forma clara, educativa e acessível." },
    { label: "02 / CINCO TECNOLOGIAS EMERGENTES", title: "Cinco tecnologias que já estão a mudar o mundo.", text: "Nanotecnologia, inteligência artificial, Internet das Coisas e drones, biotecnologia e impressão 3D." },
    { label: "03 / TECNOLOGIAS NO DIA A DIA", title: "Já fazem parte da nossa vida.", text: "Estão no telemóvel, no relógio inteligente, nas vacinas, no tradutor automático e nas próteses impressas em 3D." },
    { label: "04 / FUTURO EXTRAORDINÁRIO", title: "O amanhã começa no que criamos hoje.", text: "Novas tecnologias hoje, um futuro extraordinário para África!" }
  ],

  /* ---------- Imagens da Galeria ---------- */
  galleryImages: [
    { src: ROOT + "assets/images/nano-hero.webp", tag: "NANOTECNOLOGIA", title: "O universo à escala nano" },
    { src: ROOT + "assets/images/inteligencia-artificial.webp", tag: "INTELIGÊNCIA ARTIFICIAL", title: "A ligação entre o humano e a tecnologia" },
    { src: ROOT + "assets/images/agricultura.webp", tag: "IOT E DRONES", title: "O futuro também se cultiva" },
    { src: ROOT + "assets/images/biotecnologia.webp", tag: "BIOTECNOLOGIA", title: "A vida como tecnologia" },
    { src: ROOT + "assets/images/impressao-3d.webp", tag: "IMPRESSÃO 3D", title: "Do digital ao real, camada a camada" },
    { src: ROOT + "assets/images/analise-dados.webp", tag: "ANÁLISE E DADOS", title: "Monitorização inteligente em tempo real" },
    { src: ROOT + "assets/images/medicina.webp", tag: "SAÚDE E DIAGNÓSTICO", title: "Precisão digital na medicina" },
    { src: ROOT + "assets/images/agua-energia.webp", tag: "ENERGIA E SUSTENTABILIDADE", title: "Energia solar e água limpa para África" },
    { src: ROOT + "assets/images/industria-construcao.webp", tag: "MATERIAIS AVANÇADOS", title: "Novos materiais para novas cidades" },
    { src: ROOT + "assets/images/agricultura-campo.webp", tag: "SEGURANÇA ALIMENTAR", title: "Inovação ao serviço do campo" },
    { src: ROOT + "assets/images/ressonancia.webp", tag: "IMAGIOLOGIA MÉDICA", title: "Equipamentos de diagnóstico de alta precisão" },
    { src: ROOT + "assets/images/tecnologia.webp", tag: "ELETRÓNICA", title: "Criar, reparar e ligar o futuro" }
  ]
};
