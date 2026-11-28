/* Mapa real (Leaflet + OpenStreetMap) e filtros da lista.
   Sem build step: lê os dados direto dos itens já renderizados pelo Hugo. */
(function () {
  "use strict";

  var elMapa = document.getElementById("mapa");
  var lista = document.getElementById("itens");
  if (!elMapa || !lista) return;

  var itens = Array.prototype.slice.call(lista.querySelectorAll(".item"));
  var aviso = document.getElementById("vazio");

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
  var limite = [];

  itens.forEach(function (item) {
    var lat = parseFloat(item.dataset.lat);
    var lng = parseFloat(item.dataset.lng);
    if (isNaN(lat) || isNaN(lng)) return;

    var cor = getComputedStyle(item).getPropertyValue("--c").trim() || "#1c2b2e";
    var nome = item.querySelector(".nome").textContent.trim();
    var sub = (item.querySelector(".sub") || {}).textContent || "";
    var href = item.getAttribute("href");

    var icone = L.divIcon({
      className: "",
      html: '<span class="pino"></span>',
      iconSize: [18, 18],
      iconAnchor: [9, 9],
      popupAnchor: [0, -10]
    });

    var marcador = L.marker([lat, lng], {
      icon: icone,
      title: nome,
      alt: nome,
      riseOnHover: true
    }).addTo(mapa);

    marcador.getElement().querySelector(".pino").style.setProperty("--c", cor);

    marcador.bindPopup(
      "<strong>" + nome + "</strong>" +
      '<span class="pop-sub">' + sub.trim() + "</span>" +
      '<a href="' + href + '">Abrir ficha →</a>'
    );

    marcador.on("click", function () { destacar(item, false); });
    item.addEventListener("mouseenter", function () { destacar(item, false); });
    item.addEventListener("focus", function () { destacar(item, false); });

    marcadores.push({ marcador: marcador, item: item });
    limite.push([lat, lng]);
  });

  function destacar(item, abrirPopup) {
    itens.forEach(function (i) { i.classList.remove("ativo"); });
    item.classList.add("ativo");
    marcadores.forEach(function (m) {
      if (m.item === item && abrirPopup) m.marcador.openPopup();
    });
  }

  if (limite.length === 1) {
    mapa.setView(limite[0], 16);
  } else if (limite.length > 1) {
    mapa.fitBounds(limite, { padding: [45, 45], maxZoom: 16 });
  }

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
    });
  });
})();
