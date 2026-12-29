/* NEXAIONai — menú móvil minimalista: copia los enlaces del header (≤760 px). */
(function () {
  var nav = document.querySelector(".nxnav");
  if (!nav) return;
  var links = nav.querySelectorAll(".nxhide a, a.nxhide");
  if (!links.length) return;
  var menu = document.createElement("div");
  menu.className = "nxmenu"; menu.id = "nxmenu";
  links.forEach(function (a) {
    var c = document.createElement("a");
    c.href = a.getAttribute("href"); var im = a.querySelector("img[alt]"); c.textContent = (a.textContent + (im ? im.alt : "")).replace(/\s+/g, " ").trim();
    menu.appendChild(c);
  });
  var btn = document.createElement("button");
  btn.type = "button"; btn.className = "nxmenubtn";
  btn.setAttribute("aria-label", "Menu"); btn.setAttribute("aria-expanded", "false"); btn.setAttribute("aria-controls", "nxmenu");
  btn.innerHTML = "<span></span>";
  var right = nav.lastElementChild;
  right.appendChild(btn);
  nav.style.position = "relative";
  nav.appendChild(menu);
  function close() { menu.classList.remove("open"); btn.setAttribute("aria-expanded", "false"); }
  btn.addEventListener("click", function () {
    var open = menu.classList.toggle("open");
    btn.setAttribute("aria-expanded", open ? "true" : "false");
  });
  menu.addEventListener("click", function (e) { if (e.target.tagName === "A") close(); });
  document.addEventListener("keydown", function (e) { if (e.key === "Escape") close(); });
  /* El idioma traduce los textos del header; el menú repite el texto al abrir */
  btn.addEventListener("click", function () {
    var i = 0; menu.querySelectorAll("a").forEach(function (c) { var a = links[i++], im = a.querySelector("img[alt]"); c.textContent = (a.textContent + (im ? im.alt : "")).replace(/\s+/g, " ").trim(); });
  });
})();

/* Header fijo: fondo negro en cuanto la página baja, para que el menú se lea sobre el contenido. */
(function () {
  var header = document.querySelector("header");
  if (!header) return;
  function paint() { header.classList.toggle("nxscrolled", window.scrollY > 8); }
  window.addEventListener("scroll", paint, { passive: true });
  paint();
})();
