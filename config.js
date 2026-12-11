/*
 * ===========================================================
 *  PRACTICE DETAILS — edit this file to fill in real info.
 *  Anything in [square brackets] is a placeholder.
 *  Texts with { de: ..., en: ... } have a German, English and Turkish version.
 * ===========================================================
 */
window.PRACTICE = {
  // Shows the "draft" banner. Set to false once all details are real.
  // (Also remove the <meta name="robots" ...> line in index.html.)
  draft: true,

  name: "Kinderarztpraxis [Name]",
  doctor: "[Dr. med. Vorname Nachname]",
  specialty: {
    de: "Fachärztin für Kinder- und Jugendmedizin",
    en: "Specialist in Paediatrics and Adolescent Medicine",
    tr: "Çocuk Sağlığı ve Hastalıkları Uzmanı",
  },

  address: {
    street: "[Straße Hausnummer]",
    zip: "[PLZ]",
    city: "Berlin",
    floor: { de: "[Etage, z. B. 2. OG, mit Aufzug]", en: "[Floor, e.g. 2nd floor, lift available]", tr: "[Kat, ör. 2. kat, asansör var]" },
  },

  phone: "[030 123 456 78]",
  fax: "[030 123 456 79]",          // set to "" to hide
  email: "[praxis@beispiel.de]",    // set to "" to hide

  // Online booking link (e.g. Doctolib). Leave "" for phone-only booking.
  bookingUrl: "",

  acceptingNewPatients: true,

  insurance: {
    de: "Alle gesetzlichen Krankenkassen und Privatversicherte",
    en: "All statutory health insurances (GKV) and private patients",
    tr: "Tüm yasal sağlık sigortaları (GKV) ve özel sigortalılar",
  },
  languages: {
    de: "[Deutsch, Englisch, …]",
    en: "[German, English, …]",
    tr: "[Almanca, İngilizce, …]",
  },

  // Opening hours. times: [] means closed. Keys: mo tu we th fr sa su
  hours: [
    { day: "mo", times: ["08:00 – 12:00", "15:00 – 18:00"] },
    { day: "tu", times: ["08:00 – 12:00", "15:00 – 18:00"] },
    { day: "we", times: ["08:00 – 12:00"] },
    { day: "th", times: ["08:00 – 12:00", "15:00 – 18:00"] },
    { day: "fr", times: ["08:00 – 12:00"] },
  ],
  hoursNote: {
    de: "[Beispielzeiten – bitte durch die echten Sprechzeiten ersetzen.] Akutsprechstunde für kranke Kinder täglich ab 08:00 Uhr – bitte vorher anrufen.",
    en: "[Example hours – replace with the real ones.] Same-day appointments for sick children every morning from 08:00 – please call ahead.",
    tr: "[Örnek saatler – lütfen gerçek saatlerle değiştirin.] Hasta çocuklar için her sabah 08:00'den itibaren aynı gün randevu – lütfen önceden arayın.",
  },

  // Optional announcement (holidays, closures). Set to null to hide.
  notice: {
    de: "[Beispiel: Die Praxis ist vom 23.12. bis 02.01. geschlossen. Vertretung: Praxis …]",
    en: "[Example: The practice is closed from 23 Dec to 2 Jan. Cover: Practice …]",
    tr: "[Örnek: Muayenehane 23.12 – 02.01 arasında kapalıdır. Yerine bakan: … Muayenehanesi]",
  },

  transit: {
    de: "[z. B. U2 Spittelmarkt (3 Min. Fußweg), Bus 200/265 …]",
    en: "[e.g. U2 Spittelmarkt (3 min walk), bus 200/265 …]",
    tr: "[ör. U2 Spittelmarkt (yürüyerek 3 dk), otobüs 200/265 …]",
  },

  bio: {
    de: "[Kurzer Text über die Ärztin: Ausbildung, Schwerpunkte, wie lange sie schon in Berlin praktiziert und was ihr in der Betreuung von Kindern und Familien wichtig ist.]",
    en: "[A short text about the doctor: training, areas of focus, how long she has practised in Berlin and what matters to her in caring for children and families.]",
    tr: "[Doktor hakkında kısa bir metin: eğitimi, uzmanlık alanları, ne kadar süredir Berlin'de çalıştığı ve çocuklarla ailelerin bakımında nelere önem verdiği.]",
  },
};
