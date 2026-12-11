// Makes the website work: shows the products, writes the WhatsApp message, changes the language.
(function () {
  var SHOP = window.SHOP;
  var T = window.WORDS, paint = window.paint;
  var lang = "rw", qty = {};
  try { if (localStorage.getItem("lang") === "en") lang = "en"; } catch (e) {}
  SHOP.products.forEach(function (p) { qty[p.id] = 0; });
  var $ = function (id) { return document.getElementById(id); };
  var t = function (k) { return T[lang][k]; };
  var money = function (n) { return String(n).replace(/\B(?=(\d{3})+(?!\d))/g, " ") + " RWF"; };
  function el(tag, cls, text) { var e = document.createElement(tag); if (cls) e.className = cls; if (text != null) e.textContent = text; return e; }

  // ---------- products ----------
  function buildShelf() {
    var box = $("shelf"); box.textContent = "";
    SHOP.products.forEach(function (p, i) {
      var card = el("article", "item" + (i === 0 ? " first" : "")), pic = el("div", "pic"), words = p[lang];
      if (p.photo) { var im = el("img"); im.src = p.photo; im.alt = words.name; im.loading = "lazy"; pic.append(im); }
      else {
        var cv = el("canvas"); cv.width = cv.height = 900; cv.dataset.draw = p.drawing;
        cv.setAttribute("role", "img"); cv.setAttribute("aria-label", words.name); paint(cv); pic.append(cv);
      }
      var about = el("div", "about");
      about.append(el("h3", "", words.name), el("p", "", words.text), el("p", "price", p.price == null ? t("ask") : money(p.price)));
      var q = el("div", "qty"), minus = el("button", "", "−"), out = el("output", "", qty[p.id]), plus = el("button", "", "+");
      minus.type = plus.type = "button"; minus.id = "less-" + p.id; plus.id = "more-" + p.id;
      minus.setAttribute("aria-label", t("less") + ": " + words.name); plus.setAttribute("aria-label", t("more") + ": " + words.name);
      out.setAttribute("aria-label", t("count"));
      function change(d) { qty[p.id] = Math.max(0, Math.min(99, qty[p.id] + d)); out.textContent = qty[p.id]; minus.disabled = !qty[p.id]; updateOrder(); }
      minus.onclick = function () { change(-1); }; plus.onclick = function () { change(1); }; minus.disabled = !qty[p.id];
      q.append(minus, out, plus); card.append(pic, about, q); box.append(card);
    });
  }

  // ---------- order ----------
  function orderText() {
    var chosen = SHOP.products.filter(function (p) { return qty[p.id] > 0; });
    if (!chosen.length) return "";
    var lines = [t("hello")];
    chosen.forEach(function (p) {
      lines.push("• " + p[lang].name + " × " + qty[p.id] + (p.price == null ? "" : " = " + money(p.price * qty[p.id])));
    });
    if (chosen.every(function (p) { return p.price != null; }))
      lines.push(t("mTotal") + money(chosen.reduce(function (s, p) { return s + p.price * qty[p.id]; }, 0)));
    var n = $("f-name").value.trim(), w = $("f-place").value.trim();
    if (n) lines.push(t("mName") + n);
    if (w) lines.push(t("mPlace") + w);
    lines.push(t("thanks"));
    return lines.join("\n");
  }
  function updateOrder() {
    var msg = orderText(), num = String(SHOP.whatsapp || "").replace(/\D/g, "");
    $("preview").textContent = msg || t("empty");
    $("send").hidden = !msg || !num; $("copy").hidden = !msg; $("copy").textContent = t("copy");
    if (msg && num) $("send").href = "https://wa.me/" + num + "?text=" + encodeURIComponent(msg);
    $("order-note").hidden = !!num; $("order-note").textContent = t("noNumber");
  }
  $("copy").onclick = function () {
    var b = $("copy"), fail = function () {
      var s = getSelection(), r = document.createRange(); r.selectNodeContents($("preview")); s.removeAllRanges(); s.addRange(r);
      b.textContent = t("copyFail"); };
    try { navigator.clipboard.writeText(orderText()).then(function () { b.textContent = t("copied"); }, fail); } catch (e) { fail(); }
  };
  $("order-form").addEventListener("input", updateOrder);
  $("order-form").addEventListener("submit", function (e) { e.preventDefault(); });

  // ---------- language ----------
  function setLang(l) {
    lang = l; document.documentElement.lang = l;
    try { localStorage.setItem("lang", l); } catch (e) {}
    document.querySelectorAll("[data-t]").forEach(function (e) { e.textContent = t(e.dataset.t); });
    document.querySelectorAll("[data-alt]").forEach(function (e) { e.alt = t(e.dataset.alt); });
    document.querySelectorAll("[data-lang]").forEach(function (b) { b.setAttribute("aria-pressed", String(b.dataset.lang === l)); });
    buildShelf(); updateOrder(); showManager(); buildGallery();
  }

  // ---------- photos of our work ----------
  function buildGallery() {
    var box = $("gallery"), list = SHOP.gallery || [];
    $("photos").hidden = !list.length; box.textContent = "";
    list.forEach(function (g) {
      var fig = el("figure", g.wide ? "wide" : ""), im = el("img");
      im.src = g.photo; im.alt = g[lang]; im.loading = "lazy";
      fig.append(im, el("figcaption", "", g[lang])); box.append(fig);
    });
  }

  // ---------- manager ----------
  function showManager() {
    var m = SHOP.manager, num = String(SHOP.whatsapp || "").replace(/\D/g, "");
    $("team").hidden = !m || !m.photo;
    if ($("team").hidden) return;
    $("manager-pic").src = m.photo;
    $("manager-name").textContent = m.name || "";
    $("manager-name").hidden = !m.name;
    $("manager-role").textContent = m[lang];
    $("manager-wa").hidden = !num;
    if (num) $("manager-wa").href = "https://wa.me/" + num;
  }
  document.querySelectorAll("[data-lang]").forEach(function (b) { b.onclick = function () { setLang(b.dataset.lang); }; });
  document.querySelectorAll("[data-shop]").forEach(function (e) { e.textContent = SHOP[e.dataset.shop]; });
  // ---------- contacts at the bottom ----------
  function contactList(box, items, href, show) {
    $(box).hidden = !items || !items.length;
    (items || []).forEach(function (v) {
      var a = el("a", "", show(v)); a.href = href(v); var p = el("p"); p.append(a); $(box).append(p);
    });
  }
  var nice = function (n) { n = String(n).replace(/\D/g, ""); return "+" + n.replace(/^(\d{3})(\d{3})(\d{3})(\d+)$/, "$1 $2 $3 $4"); };
  $("foot-place").textContent = SHOP.place || "";
  contactList("foot-phones", SHOP.phones, function (n) { return "tel:+" + String(n).replace(/\D/g, ""); }, nice);
  contactList("foot-emails", SHOP.emails, function (m) { return "mailto:" + m; }, function (m) { return m; });
  document.title = SHOP.name;
  setLang(lang);
})();
