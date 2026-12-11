// Sky follows Berlin time; the practice windows are lit while it is open.
(function () {
  document.addEventListener("rendered", function () {
    var h = new Date(new Date().toLocaleString("en-US", { timeZone: "Europe/Berlin" })).getHours();
    var m = new Date(new Date().toLocaleString("en-US", { timeZone: "Europe/Berlin" })).getMonth();
    var winter = m < 2 || m > 9;
    var rise = winter ? 8 : 6, set = winter ? 16 : 20;
    var scene = document.querySelector(".scene");
    var asked = new URLSearchParams(location.search).get("sky"); // preview: ?sky=night
    var sky = asked || (h < rise || h > set ? "night" : h === rise || h === set ? "dusk" : "day");
    scene.setAttribute("class", "scene " + sky + (document.querySelector("#today-status.open") ? " lit" : ""));
  });
})();
