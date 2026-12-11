(function () {
  "use strict";
  var P = window.PRACTICE;

  var T = {
    de: {
      skip: "Zum Inhalt springen",
      draft: "Entwurf – Platzhalter-Website. Angaben sind noch nicht echt.",
      "nav.services": "Leistungen", "nav.hours": "Sprechzeiten", "nav.about": "Praxis", "nav.contact": "Kontakt",
      callShort: "Anrufen", call: "Anrufen:", book: "Termin vereinbaren",
      "hero.eyebrow": "Kinder- und Jugendmedizin in Berlin",
      "hero.title": "Gut aufgehoben – vom ersten Tag bis zur Volljährigkeit.",
      "hero.lead": "Wir begleiten Ihr Kind mit Ruhe, Zeit und Erfahrung: bei Vorsorge, Impfungen und wenn es krank ist.",
      newPatients: "Wir nehmen neue Patientinnen und Patienten auf.",
      today: "Heute", addressLabel: "Adresse", insuranceLabel: "Versicherung",
      noticeLabel: "Aktueller Hinweis:",
      "services.title": "Unsere Leistungen",
      "services.lead": "Alles, was Kinder und Jugendliche für ein gesundes Aufwachsen brauchen.",
      "s1.t": "Vorsorge (U1–U9, J1)", "s1.d": "Alle Früherkennungsuntersuchungen nach dem gelben U-Heft, plus J1 für Jugendliche.",
      "s2.t": "Impfungen", "s2.d": "Impfberatung und alle von der STIKO empfohlenen Impfungen.",
      "s3.t": "Akutsprechstunde", "s3.d": "Wenn Ihr Kind krank ist, sehen wir es am selben Tag. Bitte rufen Sie vorher an.",
      "s4.t": "Neugeborene & Säuglinge", "s4.d": "Beratung zu Ernährung, Schlaf und Entwicklung in den ersten Lebensmonaten.",
      "s5.t": "Entwicklung", "s5.d": "Hör- und Sehtests, Entwicklungsdiagnostik, Beratung bei Auffälligkeiten.",
      "s6.t": "Atteste & Bescheinigungen", "s6.d": "Kita- und Schulbescheinigungen, Sportatteste, Krankmeldungen für Eltern.",
      "hours.title": "Sprechzeiten", closed: "geschlossen",
      "visit.title": "Ihr Besuch", "visit.lead": "Bitte bringen Sie zu jedem Termin mit:",
      "visit.1": "Versichertenkarte Ihres Kindes", "visit.2": "Gelbes Kinder-Untersuchungsheft (U-Heft)",
      "visit.3": "Impfpass", "visit.4": "Bei Erstbesuch: Arztbriefe und Befunde, falls vorhanden",
      "visit.sick": "Hat Ihr Kind Fieber, einen Ausschlag oder Durchfall? Bitte melden Sie sich an der Anmeldung, damit wir andere Kinder schützen können.",
      "about.title": "Über die Praxis", languagesLabel: "Sprachen", accessLabel: "Zugang",
      "contact.title": "Kontakt & Anfahrt", phoneLabel: "Telefon", emailLabel: "E-Mail",
      transitLabel: "Öffentliche Verkehrsmittel:", map: "Auf der Karte ansehen ↗",
      emailNote: "Bitte senden Sie keine Gesundheitsdaten per E-Mail. Für Termine rufen Sie uns bitte an.",
      "emerg.title": "Außerhalb der Sprechzeiten",
      "emerg.112": "Lebensbedrohlicher Notfall – Rettungsdienst",
      "emerg.116": "Ärztlicher Bereitschaftsdienst, wenn die Praxis geschlossen ist",
      "emerg.poison": "Giftnotruf Berlin, rund um die Uhr",
      privacy: "Datenschutz",
      openNow: "Jetzt geöffnet", openUntil: "bis", closedNow: "Jetzt geschlossen", opensAt: "öffnet um", closedToday: "Heute geschlossen",
      days: { mo: "Montag", tu: "Dienstag", we: "Mittwoch", th: "Donnerstag", fr: "Freitag", sa: "Samstag", su: "Sonntag" },
    },
    en: {
      skip: "Skip to content",
      draft: "Draft – placeholder website. Details are not real yet.",
      "nav.services": "Services", "nav.hours": "Hours", "nav.about": "About", "nav.contact": "Contact",
      callShort: "Call", call: "Call:", book: "Book an appointment",
      "hero.eyebrow": "Paediatrics in Berlin",
      "hero.title": "In good hands – from day one until they're grown up.",
      "hero.lead": "We care for your child calmly, with time and experience: for check-ups, vaccinations and when they're unwell.",
      newPatients: "We are accepting new patients.",
      today: "Today", addressLabel: "Address", insuranceLabel: "Insurance",
      noticeLabel: "Notice:",
      "services.title": "Our services",
      "services.lead": "Everything children and teenagers need to grow up healthy.",
      "s1.t": "Check-ups (U1–U9, J1)", "s1.d": "All developmental check-ups from the yellow U-booklet, plus the J1 for teenagers.",
      "s2.t": "Vaccinations", "s2.d": "Vaccination advice and all vaccines recommended by STIKO.",
      "s3.t": "Same-day appointments", "s3.d": "If your child is ill, we'll see them the same day. Please call ahead.",
      "s4.t": "Newborns & infants", "s4.d": "Advice on feeding, sleep and development in the first months.",
      "s5.t": "Development", "s5.d": "Hearing and vision tests, developmental assessments, advice when something seems off.",
      "s6.t": "Certificates", "s6.d": "Kita and school forms, sports certificates, sick notes for parents.",
      "hours.title": "Opening hours", closed: "closed",
      "visit.title": "Your visit", "visit.lead": "Please bring to every appointment:",
      "visit.1": "Your child's health insurance card", "visit.2": "The yellow check-up booklet (U-Heft)",
      "visit.3": "Vaccination record (Impfpass)", "visit.4": "First visit: previous doctors' letters and results, if any",
      "visit.sick": "Does your child have a fever, rash or diarrhoea? Please tell reception so we can protect other children.",
      "about.title": "About the practice", languagesLabel: "Languages", accessLabel: "Access",
      "contact.title": "Contact & directions", phoneLabel: "Phone", emailLabel: "Email",
      transitLabel: "Public transport:", map: "View on map ↗",
      emailNote: "Please don't send health information by email. To book, please call us.",
      "emerg.title": "Outside opening hours",
      "emerg.112": "Life-threatening emergency – ambulance",
      "emerg.116": "On-call doctor service when the practice is closed",
      "emerg.poison": "Berlin poison control, 24/7",
      privacy: "Privacy",
      openNow: "Open now", openUntil: "until", closedNow: "Closed now", opensAt: "opens at", closedToday: "Closed today",
      days: { mo: "Monday", tu: "Tuesday", we: "Wednesday", th: "Thursday", fr: "Friday", sa: "Saturday", su: "Sunday" },
    },
    tr: {
  "skip": "İçeriğe geç",
  "draft": "Taslak – örnek web sitesi. Bilgiler henüz gerçek değil.",
  "nav.services": "Hizmetler",
  "nav.hours": "Saatler",
  "nav.about": "Hakkımızda",
  "nav.contact": "İletişim",
  "callShort": "Ara",
  "call": "Arayın:",
  "book": "Randevu alın",
  "hero.eyebrow": "Berlin'de çocuk sağlığı",
  "hero.title": "Güvenli ellerde – ilk günden yetişkinliğe kadar.",
  "hero.lead": "Çocuğunuza sakinlikle, zaman ayırarak ve deneyimle eşlik ediyoruz: sağlık kontrollerinde, aşılarda ve hastalandığında.",
  "newPatients": "Yeni hasta kabul ediyoruz.",
  "today": "Bugün",
  "addressLabel": "Adres",
  "insuranceLabel": "Sigorta",
  "noticeLabel": "Duyuru:",
  "services.title": "Hizmetlerimiz",
  "services.lead": "Çocukların ve gençlerin sağlıklı büyümesi için gereken her şey.",
  "s1.t": "Sağlık kontrolleri (U1–U9, J1)",
  "s1.d": "Sarı U-Heft'teki tüm erken tanı muayeneleri ve gençler için J1.",
  "s2.t": "Aşılar",
  "s2.d": "Aşı danışmanlığı ve STIKO'nun önerdiği tüm aşılar.",
  "s3.t": "Acil muayene saati",
  "s3.d": "Çocuğunuz hastaysa aynı gün görürüz. Lütfen önce arayın.",
  "s4.t": "Yenidoğanlar ve bebekler",
  "s4.d": "İlk aylarda beslenme, uyku ve gelişim danışmanlığı.",
  "s5.t": "Gelişim",
  "s5.d": "İşitme ve görme testleri, gelişim değerlendirmesi, bir sorun fark edildiğinde danışmanlık.",
  "s6.t": "Rapor ve belgeler",
  "s6.d": "Kita ve okul belgeleri, spor raporları, ebeveynler için hastalık raporu.",
  "hours.title": "Muayene saatleri",
  "closed": "kapalı",
  "visit.title": "Ziyaretiniz",
  "visit.lead": "Lütfen her randevuya şunları getirin:",
  "visit.1": "Çocuğunuzun sağlık sigortası kartı",
  "visit.2": "Sarı muayene defteri (U-Heft)",
  "visit.3": "Aşı karnesi (Impfpass)",
  "visit.4": "İlk ziyarette: varsa doktor mektupları ve sonuçlar",
  "visit.sick": "Çocuğunuzda ateş, döküntü veya ishal mi var? Diğer çocukları koruyabilmemiz için lütfen kayıt masasına bildirin.",
  "about.title": "Muayenehanemiz",
  "languagesLabel": "Diller",
  "accessLabel": "Erişim",
  "contact.title": "İletişim ve ulaşım",
  "phoneLabel": "Telefon",
  "emailLabel": "E-posta",
  "transitLabel": "Toplu taşıma:",
  "map": "Haritada gör ↗",
  "emailNote": "Lütfen e-postayla sağlık bilgisi göndermeyin. Randevu için bizi arayın.",
  "emerg.title": "Muayene saatleri dışında",
  "emerg.112": "Hayati tehlike – ambulans",
  "emerg.116": "Muayenehane kapalıyken nöbetçi doktor hizmeti",
  "emerg.poison": "Berlin zehir danışma hattı, 7/24",
  "privacy": "Gizlilik",
  "openNow": "Şu an açık",
  "openUntil": "– kapanış",
  "closedNow": "Şu an kapalı",
  "opensAt": "açılış",
  "closedToday": "Bugün kapalı",
  "days": {
    "mo": "Pazartesi",
    "tu": "Salı",
    "we": "Çarşamba",
    "th": "Perşembe",
    "fr": "Cuma",
    "sa": "Cumartesi",
    "su": "Pazar"
  }
},
  };

  // A design can override any text by defining window.COPY before this script.
  Object.keys(window.COPY || {}).forEach(function (l) { Object.assign(T[l], window.COPY[l]); });

  var DAY_KEYS = ["su", "mo", "tu", "we", "th", "fr", "sa"];
  var saved = null;
  try { saved = localStorage.getItem("lang"); } catch (e) {}
  var browser = (navigator.language || "").slice(0, 2);
  var lang = saved || (browser === "en" || browser === "tr" ? browser : "de");
  if (!T[lang]) lang = "de";

  function get(obj, path) {
    return path.split(".").reduce(function (o, k) { return o == null ? o : o[k]; }, obj);
  }
  function txt(v) { return v && typeof v === "object" ? v[lang] : v; }
  function isPlaceholder(s) { return typeof s === "string" && s.indexOf("[") !== -1; }

  function renderFields() {
    document.querySelectorAll("[data-field]").forEach(function (el) {
      var v = txt(get(P, el.getAttribute("data-field"))) || "";
      el.textContent = v;
      el.classList.toggle("placeholder", P.draft && isPlaceholder(v));
    });
  }

  function renderI18n() {
    document.querySelectorAll("[data-i18n]").forEach(function (el) {
      var v = T[lang][el.getAttribute("data-i18n")];
      if (v) el.textContent = v;
    });
    document.documentElement.lang = lang;
    document.getElementById("lang-toggle").value = lang;
  }

  function renderHours() {
    var tbody = document.querySelector("#hours-table tbody");
    tbody.innerHTML = "";
    var byDay = {};
    P.hours.forEach(function (h) { byDay[h.day] = h.times; });
    var todayKey = DAY_KEYS[new Date().getDay()];
    ["mo", "tu", "we", "th", "fr", "sa", "su"].forEach(function (d) {
      var times = byDay[d] || [];
      if (!times.length && (d === "sa" || d === "su")) return;
      var tr = document.createElement("tr");
      if (d === todayKey) tr.className = "today";
      var th = document.createElement("th");
      th.scope = "row";
      th.textContent = T[lang].days[d];
      var td = document.createElement("td");
      if (times.length) {
        times.forEach(function (t, i) { if (i) td.appendChild(document.createElement("br")); td.appendChild(document.createTextNode(t)); });
      } else {
        td.textContent = T[lang].closed;
        td.className = "closed";
      }
      tr.appendChild(th); tr.appendChild(td);
      tbody.appendChild(tr);
    });
  }

  function toMin(s) { var m = s.trim().match(/(\d{1,2}):(\d{2})/); return m ? +m[1] * 60 + +m[2] : null; }

  function renderStatus() {
    var el = document.getElementById("today-status");
    // Use Berlin time regardless of visitor's timezone.
    var now = new Date(new Date().toLocaleString("en-US", { timeZone: "Europe/Berlin" }));
    var key = DAY_KEYS[now.getDay()];
    var mins = now.getHours() * 60 + now.getMinutes();
    var entry = P.hours.filter(function (h) { return h.day === key; })[0];
    var times = entry ? entry.times : [];
    var t = T[lang];
    el.className = "today-status";
    if (!times.length) { el.textContent = t.closedToday; el.classList.add("closed"); return; }
    for (var i = 0; i < times.length; i++) {
      var parts = times[i].split(/[–-]/);
      var a = toMin(parts[0]), b = toMin(parts[1] || "");
      if (a == null || b == null) continue;
      if (mins >= a && mins < b) { el.textContent = t.openNow + " " + t.openUntil + " " + parts[1].trim(); el.classList.add("open"); return; }
      if (mins < a) { el.textContent = t.closedNow + " · " + t.opensAt + " " + parts[0].trim(); el.classList.add("closed"); return; }
    }
    el.textContent = t.closedNow; el.classList.add("closed");
  }

  function setupLinks() {
    var tel = "tel:" + String(P.phone).replace(/[^\d+]/g, "");
    document.querySelectorAll('[data-href="tel"]').forEach(function (a) { a.href = tel; });
    document.querySelectorAll('[data-href="mailto"]').forEach(function (a) { a.href = "mailto:" + P.email; });
    var book = document.getElementById("book-btn");
    if (P.bookingUrl) { book.href = P.bookingUrl; book.target = "_blank"; book.rel = "noopener"; }
    else { book.href = tel; }
    var q = [P.address.street, P.address.zip, P.address.city].join(" ");
    document.getElementById("map-link").href = "https://www.openstreetmap.org/search?query=" + encodeURIComponent(q);
    document.getElementById("fax-row").hidden = !P.fax;
    document.getElementById("email-row").hidden = !P.email;
    document.getElementById("new-patients").hidden = !P.acceptingNewPatients;
    document.getElementById("notice").hidden = !P.notice;
    document.getElementById("draft-banner").hidden = !P.draft;
    document.getElementById("year").textContent = new Date().getFullYear();
    document.title = P.name + " – " + { de: "Kinderarzt in Berlin", en: "Paediatrician in Berlin", tr: "Berlin'de çocuk doktoru" }[lang];
  }

  function render() { renderI18n(); renderFields(); renderHours(); renderStatus(); setupLinks(); document.dispatchEvent(new CustomEvent("rendered", { detail: { lang: lang } })); }

  // Turn the toggle button into a three-language menu.
  var picker = document.createElement("select");
  picker.id = "lang-toggle";
  picker.className = "lang";
  picker.setAttribute("aria-label", "Sprache / Language / Dil");
  [["de", "Deutsch"], ["en", "English"], ["tr", "Türkçe"]].forEach(function (o) { picker.add(new Option(o[1], o[0])); });
  document.getElementById("lang-toggle").replaceWith(picker);
  picker.addEventListener("change", function () {
    lang = picker.value;
    try { localStorage.setItem("lang", lang); } catch (e) {}
    render();
  });

  render();
})();
