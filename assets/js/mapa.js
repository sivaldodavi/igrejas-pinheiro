/* Mapa (Leaflet + OpenStreetMap), rótulos fixos e filtros da lista.
   Lê os dados direto dos itens que o Hugo já renderizou: sem JSON duplicado. */
(function () {
  "use strict";

  /* A seção leva id="mapa" (âncora do menu); o mapa em si é #mapa-canvas. */
  var elMapa = document.getElementById("mapa-canvas") || document.querySelector(".mapa");
  var lista = document.getElementById("itens");
  if (!elMapa || !lista) return;

  var itens = Array.prototype.slice.call(lista.querySelectorAll(".item"));
  var aviso = document.getElementById("vazio");
  var verTodas = document.getElementById("ver-todas");

  if (typeof L === "undefined") {
    elMapa.innerHTML =
      '<p class="mapa-semjs">Não foi possível carregar o mapa agora. ' +
      "Os endereços de cada igreja estão na lista e nas fichas.</p>";
    return;
  }

  var mapa = L.map(elMapa, {
    center: [-2.5213, -45.0818],
    zoom: 15,
    scrollWheelZoom: false,
    zoomControl: true
  });

  L.tileLayer("https://tile.openstreetmap.org/{z}/{x}/{y}.png", {
    maxZoom: 19,
    attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>'
  }).addTo(mapa);

  mapa.on("click", function () { mapa.scrollWheelZoom.enable(); });
  mapa.on("mouseout", function () { mapa.scrollWheelZoom.disable(); });

  var marcadores = [];
  var pontos = [];
  var ultimoZoomRotulo = 0;

  itens.forEach(function (item) {
    var lat = parseFloat(item.dataset.lat);
    var lng = parseFloat(item.dataset.lng);
    if (isNaN(lat) || isNaN(lng)) return;

    var cor = getComputedStyle(item).getPropertyValue("--c").trim() || "#1c2b2e";
    var nome = item.querySelector(".nome").textContent.trim();
    var rotulo = (item.dataset.rotulo || "").trim() || nome;
    var sub = (item.querySelector(".sub") || {}).textContent || "";
    var href = item.getAttribute("href");
    var tipo = item.dataset.tipo;
    var projeto = tipo === "projeto" || tipo === "graca";
    var classePino = tipo === "graca" ? " pino-graca" : projeto ? " pino-projeto" : "";

    var icone = L.divIcon({
      className: "",
      html: '<span class="pino' + classePino + '"></span>',
      iconSize: [20, 20],
      iconAnchor: [10, 10],
      popupAnchor: [0, -12]
    });

    var marcador = L.marker([lat, lng], {
      icon: icone,
      title: nome,
      alt: nome + (sub ? " — " + sub.trim() : ""),
      riseOnHover: true,
      zIndexOffset: projeto ? 0 : 100
    }).addTo(mapa);

    var pino = marcador.getElement().querySelector(".pino");
    if (pino) pino.style.setProperty("--c", cor);

    marcador.bindTooltip(rotulo, {
      permanent: true,
      direction: "right",
      offset: [12, 0],
      className: "rotulo-pino",
      opacity: 1
    });

    marcador.bindPopup(
      "<strong>" + nome + "</strong>" +
      (sub.trim() ? '<span class="pop-sub">' + sub.trim() + "</span>" : "") +
      '<a href="' + href + '">Abrir ficha →</a>'
    );

    marcador.on("click", function () { destacar(item, false); });
    item.addEventListener("mouseenter", function () { destacar(item, false); });
    item.addEventListener("focus", function () { destacar(item, false); });
    item.addEventListener("click", function () { destacar(item, true); });

    marcadores.push({ marcador: marcador, item: item });
    pontos.push([lat, lng]);
  });

  function destacar(item, abrirPopup) {
    itens.forEach(function (i) { i.classList.remove("ativo"); });
    item.classList.add("ativo");
    marcadores.forEach(function (m) {
      if (m.item === item && abrirPopup) m.marcador.openPopup();
    });
  }

  function enquadrar() {
    if (pontos.length === 1) mapa.setView(pontos[0], 16);
    else if (pontos.length > 1) mapa.fitBounds(pontos, { padding: [60, 60], maxZoom: 16 });
  }

  enquadrar();

  /* Esconde os rótulos quando o mapa está muito afastado, para não empilhar. */
  function ajustarRotulos() {
    var mostra = mapa.getZoom() >= 14;
    if (mostra === ultimoZoomRotulo) return;
    ultimoZoomRotulo = mostra;
    marcadores.forEach(function (m) {
      var rotulo = m.marcador.getTooltip();
      if (rotulo) rotulo.getElement().style.display = mostra ? "" : "none";
    });
  }
  mapa.on("zoomend", ajustarRotulos);
  ajustarRotulos();

  /* ---- Filtros ---- */
  var busca = document.getElementById("busca");
  var botoes = Array.prototype.slice.call(document.querySelectorAll(".filtros button"));
  var denAtual = "";

  function aplicar() {
    var termo = (busca && busca.value ? busca.value : "").toLowerCase().trim();
    var visiveis = 0;

    marcadores.forEach(function (m) {
      var item = m.item;
      var texto = item.textContent.toLowerCase();
      var okTexto = !termo || texto.indexOf(termo) !== -1;
      var okDen = !denAtual || item.dataset.den === denAtual;
      var ok = okTexto && okDen;

      item.parentElement.hidden = !ok;
      if (ok) {
        if (!mapa.hasLayer(m.marcador)) m.marcador.addTo(mapa);
        visiveis++;
      } else {
        if (mapa.hasLayer(m.marcador)) m.marcador.remove();
        item.classList.remove("ativo");
      }
    });

    if (aviso) aviso.hidden = visiveis !== 0;
  }

  if (busca) busca.addEventListener("input", aplicar);

  botoes.forEach(function (botao) {
    botao.addEventListener("click", function () {
      denAtual = botao.dataset.den || "";
      botoes.forEach(function (b) {
        b.setAttribute("aria-pressed", b === botao ? "true" : "false");
      });
      aplicar();
      enquadrar();
    });
  });

  if (verTodas) {
    verTodas.addEventListener("click", function () {
      denAtual = "";
      if (busca) busca.value = "";
      botoes.forEach(function (b) {
        b.setAttribute("aria-pressed", b.dataset.den ? "false" : "true");
      });
      aplicar();
      enquadrar();
    });
  }
})();
