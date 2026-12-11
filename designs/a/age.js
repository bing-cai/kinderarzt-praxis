// Slider position -> child's age. U-check-up windows follow the German schedule (G-BA).
(function () {
  var M = 30.44; // days per month
  var U = [
    ["U1", 0, 1, "direkt nach der Geburt", "right after birth", "doğumdan hemen sonra"],
    ["U2", 3, 10, "3.–10. Lebenstag", "day 3 to 10", "3.–10. gün"],
    ["U3", 28, 35, "4.–5. Lebenswoche", "week 4 to 5", "4.–5. hafta"],
    ["U4", 3 * M, 4 * M, "3.–4. Monat", "month 3 to 4", "3.–4. ay"],
    ["U5", 6 * M, 7 * M, "6.–7. Monat", "month 6 to 7", "6.–7. ay"],
    ["U6", 10 * M, 12 * M, "10.–12. Monat", "month 10 to 12", "10.–12. ay"],
    ["U7", 21 * M, 24 * M, "21.–24. Monat", "month 21 to 24", "21.–24. ay"],
    ["U7a", 34 * M, 36 * M, "34.–36. Monat", "month 34 to 36", "34.–36. ay"],
    ["U8", 46 * M, 48 * M, "46.–48. Monat", "month 46 to 48", "46.–48. ay"],
    ["U9", 60 * M, 64 * M, "60.–64. Monat", "month 60 to 64", "60.–64. ay"],
    ["J1", 144 * M, 168 * M, "12–14 Jahre", "age 12 to 14", "12–14 yaş"]
  ];
  var s = document.getElementById("age"), lang = "de";
  function $(id) { return document.getElementById(id); }
  function draw() {
    function t(d, e, r) { return { de: d, en: e, tr: r }[lang]; }
    var days = Math.floor(Math.pow(s.value / 100, 2.6) * 168 * M); // finer steps for babies
    var age = days < 60 ? days + t(" Tage", " days", " günlük")
      : days < 24 * M ? Math.floor(days / M) + t(" Monate", " months", " aylık")
      : Math.floor(days / (12 * M)) + t(" Jahre", " years", " yaşında");
    var next = U.filter(function (u) { return days <= u[2]; })[0];
    $("q").textContent = t("Welche Untersuchung steht an?", "Which check-up is next?", "Sırada hangi kontrol var?");
    $("age-label").textContent = t("Alter Ihres Kindes", "Your child's age", "Çocuğunuzun yaşı");
    $("age-out").textContent = age;
    s.setAttribute("aria-valuetext", age);
    $("u-name").textContent = next ? next[0] : "–";
    $("u-when").textContent = next ? t(next[3], next[4], next[5]) : "";
    $("u-what").textContent = !next ? t("Fragen Sie uns nach weiteren Vorsorgen.", "Ask us about further check-ups.", "Diğer kontrolleri bize sorun.")
      : days >= next[1] ? t("Jetzt ist der richtige Zeitraum. Bitte vereinbaren Sie einen Termin.", "Now is the time. Please book an appointment.", "Tam zamanı. Lütfen randevu alın.")
      : t("Das ist die nächste. Am besten früh einen Termin sichern.", "This is the next one. Book early.", "Sıradaki bu. Erken randevu alın.");
  }
  s.addEventListener("input", draw);
  document.addEventListener("rendered", function (e) { lang = e.detail.lang; draw(); });
})();
