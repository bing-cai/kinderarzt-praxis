(function () {
  var C = {
    de: { d1: "Atemnot, bewusstlos, Krampfanfall: sofort den Notruf wählen.", d2t: "Mein Kind ist krank", d2: "Rufen Sie uns während der Sprechzeiten an, bevor Sie kommen.", d3: "Die Praxis ist zu und es kann nicht warten: ärztlicher Bereitschaftsdienst.", d4t: "Vorsorge oder Impfung", d4: "Termin vereinbaren." },
    en: { d1: "Trouble breathing, unconscious, seizure: call emergency services now.", d2t: "My child is ill", d2: "Call us during opening hours before you come in.", d3: "We're closed and it can't wait: the on-call medical service.", d4t: "Check-up or vaccine", d4: "Book an appointment." },
    tr: { d1: "Nefes darlığı, bilinç kaybı, nöbet (havale): hemen acil yardımı arayın.", d2t: "Çocuğum hasta", d2: "Gelmeden önce muayene saatlerinde bizi arayın.", d3: "Muayenehane kapalı ve bekleyemiyorsa: nöbetçi doktor hizmeti.", d4t: "Kontrol veya aşı", d4: "Randevu alın." }
  };
  document.addEventListener("rendered", function (e) {
    var c = C[e.detail.lang];
    Object.keys(c).forEach(function (k) { document.getElementById(k).textContent = c[k]; });
  });
})();
