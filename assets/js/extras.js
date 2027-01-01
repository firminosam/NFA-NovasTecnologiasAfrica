/* Glossário, mapa, simulador e «Viagem pelas Tecnologias» (Guia e Template, 2.1 e 2.3) */
(function () {
  var root = document.getElementById("extras");
  if (!root) return;
  var T = ["Nanotecnologia", "Inteligência Artificial", "IoT e Drones", "Biotecnologia", "Impressão 3D"];
  var G = [
    ["Algoritmo", "Conjunto de passos que um computador segue para resolver um problema."],
    ["Biogás", "Gás combustível obtido da decomposição de resíduos por microrganismos."],
    ["Biotecnologia", "Utilização de organismos vivos, ou de partes deles, para criar produtos e resolver problemas."],
    ["DNA (ADN)", "Molécula que guarda a informação genética dos seres vivos."],
    ["Drone", "Aeronave sem piloto a bordo, comandada à distância ou automaticamente."],
    ["Impressão 3D", "Fabrico de objetos camada a camada, a partir de um modelo digital."],
    ["Inteligência Artificial", "Sistemas que aprendem com dados para reconhecer padrões, prever e apoiar decisões."],
    ["Internet das Coisas", "Objetos e sensores ligados à rede, que recolhem e trocam dados."],
    ["Nanómetro", "A milésima milionésima parte do metro."],
    ["Nanotecnologia", "Ciência que trabalha com materiais à escala de cerca de 1 a 100 nanómetros."],
    ["Sensor", "Dispositivo que mede algo, como a temperatura ou a humidade, e envia o valor."],
    ["Vacina", "Preparação que ensina o sistema imunitário a defender-se de uma doença."]
  ];
  var M = [
    ["Senegal", -14.5, 14.5, "Biotecnologia", "O Institut Pasteur de Dakar produz a vacina contra a febre-amarela, pré-qualificada pela OMS."],
    ["Togo", 1.0, 8.6, "Impressão 3D", "Em 2013, no WoeLab, em Lomé, Afate Gnikou criou uma impressora 3D com lixo eletrónico."],
    ["Ruanda", 30.0, -2.0, "IoT e Drones", "Desde 2016, drones entregam sangue a hospitais em zonas de difícil acesso."],
    ["Tanzânia", 35.0, -6.5, "Inteligência Artificial", "Agricultores usam a aplicação PlantVillage Nuru para identificar doenças da mandioca, mesmo sem rede."]
  ];
  var S = [
    ["Água contaminada", [[0, "Membranas muito finas filtram contaminantes."], [2, "Sensores acompanham a qualidade da água."]]],
    ["Perdas nas colheitas", [[1, "Deteta pragas em fotografias."], [2, "Sensores medem a humidade do solo."], [3, "Culturas mais resistentes à seca."]]],
    ["Diagnóstico tardio", [[1, "Apoia a leitura de exames médicos."], [3, "Testes rápidos."], [0, "Ajuda a obter imagens mais detalhadas."]]],
    ["Medicamentos que não chegam", [[2, "Drones entregam em zonas remotas."], [0, "Leva medicamentos diretamente às células doentes."]]],
    ["Falta de peças e próteses", [[4, "Produz peças e próteses à medida, perto de quem precisa."]]]
  ];
  var V = [
    ["nano-hero", "Trabalha à escala do nanómetro: filtra água e leva medicamentos às células doentes."],
    ["inteligencia-artificial", "Aprende com muitos exemplos: apoia médicos e agricultores."],
    ["agricultura", "Sensores e drones recolhem dados e chegam a zonas remotas."],
    ["biotecnologia", "Usa a vida para criar vacinas, testes e culturas resistentes."],
    ["impressao-3d", "Transforma um modelo digital num objeto real, camada a camada."]
  ];
  function el(id) { return document.getElementById(id); }
  function head(tag, title) { return '<span class="eyebrow">' + tag + "</span><h2>" + title + "</h2>"; }
  root.innerHTML =
    '<div class="x-block" id="viagem">' + head("INTERATIVO", "Viagem pelas Tecnologias") +
    '<input type="range" id="v-range" min="0" max="4" value="0" aria-label="Escolher tecnologia"><div class="x-card x-trip" id="v-out" aria-live="polite"></div></div>' +
    '<div class="x-block" id="simulador">' + head("SIMULADOR", "Que problema resolvo?") + '<div class="x-options">' +
    S.map(function (s, i) { return '<button type="button" data-s="' + i + '" aria-pressed="false">' + s[0] + "</button>"; }).join("") +
    '</div><div class="x-card" id="s-out" aria-live="polite">Escolha um problema.</div></div>' +
    '<div class="x-block" id="mapa">' + head("MAPA", "Tecnologias em África") + '<div class="x-map-wrap"><div class="x-map"><img src="../assets/images/mapa-af.svg" alt="Mapa de África com exemplos reais de aplicação tecnológica" loading="lazy">' +
    M.map(function (m, i) {
      var x = 4 + (m[1] + 17.5) / 68.9 * 92, y = 5 + (37.3 - m[2]) / 72.1 * 90;
      return '<button type="button" data-m="' + i + '" style="left:' + x + "%;top:" + y + '%" aria-label="' + m[0] + ' — ' + m[3] + '" aria-pressed="false"></button>';
    }).join("") + '</div><div class="x-card" id="m-out" aria-live="polite">Clique num ponto do mapa.</div></div></div>' +
    '<div class="x-block" id="glossario">' + head("GLOSSÁRIO", "Palavras-chave") +
    '<input type="search" id="g-q" placeholder="Pesquisar um termo" aria-label="Pesquisar no glossário"><div id="g-list"></div></div>';

  function trip() {
    var i = +el("v-range").value;
    el("v-out").innerHTML = '<img src="../assets/images/' + V[i][0] + '.webp" alt="Ilustração sobre ' + T[i] + '" loading="lazy"><div><small>' + (i + 1) + " de 5</small><h3>" + T[i] + "</h3><p>" + V[i][1] + "</p></div>";
  }
  el("v-range").addEventListener("input", trip);
  trip();

  function plain(t) { return t.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase(); }
  function list() {
    var q = plain(el("g-q").value.trim());
    var found = G.filter(function (g) { return plain(g.join(" ")).indexOf(q) !== -1; });
    el("g-list").innerHTML = found.map(function (g) { return "<details><summary>" + g[0] + "</summary><p>" + g[1] + "</p></details>"; }).join("") || "<p>Nenhum termo encontrado.</p>";
  }
  el("g-q").addEventListener("input", list);
  list();

  root.addEventListener("click", function (e) {
    var b = e.target.closest("button");
    if (!b) return;
    if (b.dataset.s) {
      var s = S[b.dataset.s];
      el("s-out").innerHTML = "<h3>" + s[0] + "</h3><ul>" + s[1].map(function (r) { return "<li><strong>" + T[r[0]] + ":</strong> " + r[1] + "</li>"; }).join("") + "</ul>";
    }
    if (b.dataset.m) {
      var m = M[b.dataset.m];
      el("m-out").innerHTML = "<small>" + m[3] + "</small><h3>" + m[0] + "</h3><p>" + m[4] + "</p>";
    }
    if (b.dataset.s || b.dataset.m) {
      b.parentNode.querySelectorAll("button").forEach(function (o) { o.setAttribute("aria-pressed", o === b); });
    }
  });
})();
