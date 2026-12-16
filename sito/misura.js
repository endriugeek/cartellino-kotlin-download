// Misura della fluidità del sito (dopo la prova 19, «il sito è troppo lento»): si accende solo con `?misura`
// nell'indirizzo. Ogni secondo mostra in alto i fotogrammi al secondo, quanto lavora l'app per ogni fotogramma
// (composizione, misure e comandi di disegno di Compose: tutto quello che gira nei requestAnimationFrame) e la scheda
// grafica che il browser usa. Se il lavoro è poco ma i fotogrammi sono pochi, il tempo va nel disegno dei pixel.
(function () {
  var attiva = false;
  try { attiva = new URLSearchParams(location.search).has("misura"); } catch (error) {}
  if (!attiva) return;
  var pixelVeri = window.devicePixelRatio || 1;
  var originale = window.requestAnimationFrame.bind(window);
  window.__rafLibero = originale; // le feste (`feste.js`) girano a parte: non contano come lavoro dell'app
  var lavoro = 0, massimo = 0, chiamate = 0, conLavoro = 0, inQuesto = 0;
  window.requestAnimationFrame = function (fatto) {
    return originale(function (tempo) {
      var inizio = performance.now();
      try { fatto(tempo); } finally {
        var durata = performance.now() - inizio;
        lavoro += durata; inQuesto += durata; chiamate++;
      }
    });
  };
  var grafica = "?";
  try {
    var gl = document.createElement("canvas").getContext("webgl2") || document.createElement("canvas").getContext("webgl");
    if (!gl) grafica = "nessuna WebGL";
    else {
      var info = gl.getExtension("WEBGL_debug_renderer_info");
      grafica = info ? gl.getParameter(info.UNMASKED_RENDERER_WEBGL) : gl.getParameter(gl.RENDERER);
    }
  } catch (error) { grafica = "errore"; }
  var riquadro = null, fotogrammi = 0, peggiore = 0, ultimo = performance.now(), inizioSecondo = ultimo;
  var stato = { fps: 0, lavoroMedio: 0, lavoroMassimo: 0, ridisegni: 0, peggiore: 0, grafica: grafica };
  window.cartellinoMisura = stato;
  function giro(ora) {
    fotogrammi++;
    peggiore = Math.max(peggiore, ora - ultimo);
    ultimo = ora;
    if (inQuesto > 0) { conLavoro++; massimo = Math.max(massimo, inQuesto); }
    inQuesto = 0;
    if (ora - inizioSecondo >= 1000) {
      var secondi = (ora - inizioSecondo) / 1000;
      stato.fps = Math.round(fotogrammi / secondi);
      stato.ridisegni = Math.round(conLavoro / secondi);
      stato.lavoroMedio = conLavoro ? lavoro / conLavoro : 0;
      stato.lavoroMassimo = massimo;
      stato.peggiore = peggiore;
      if (!riquadro) {
        riquadro = document.createElement("div");
        riquadro.style.cssText = "position:fixed;left:6px;right:6px;top:calc(env(safe-area-inset-top,0px) + 6px);z-index:2147483647;" +
          "pointer-events:none;background:rgba(0,0,0,.72);color:#fff;font:11px/1.35 monospace;padding:5px 7px;border-radius:8px;white-space:pre-wrap";
      }
      // Fuori dal body e sempre per ultimo: l'app aggiunge la sua tela dopo, e sul telefono la copriva.
      if (riquadro.parentNode !== document.documentElement || document.documentElement.lastElementChild !== riquadro) document.documentElement.appendChild(riquadro);
      if (riquadro) {
        var tela = document.querySelector("canvas");
        riquadro.textContent =
          "fotogrammi " + stato.fps + "/s · fotogramma peggiore " + Math.round(peggiore) + " ms\n" +
          "app: " + stato.ridisegni + " ridisegni/s · lavoro " + stato.lavoroMedio.toFixed(1) + " ms (max " + Math.round(massimo) + ")\n" +
          "pixel " + pixelVeri + " → " + (window.devicePixelRatio || 1) + (tela ? " · tela " + tela.width + "×" + tela.height : "") + "\n" +
          "grafica: " + grafica;
      }
      fotogrammi = 0; conLavoro = 0; lavoro = 0; massimo = 0; peggiore = 0; inizioSecondo = ora;
    }
    originale(giro);
  }
  originale(giro);
})();
