(function () {
  "use strict";
  var UI = {
    vi: { nav1: "Sản phẩm", nav2: "Liên hệ", lead: "Trà, bột, viên ngậm, gia vị và cà phê được làm từ nguyên liệu tự nhiên, chọn lọc từ vườn và núi rừng.",
          cta: "Xem sản phẩm", h2: "Danh mục sản phẩm", all: "Tất cả", ing: "Thành phần", use: "Cách dùng", more: "Xem chi tiết", close: "Đóng",
          h3: "Liên hệ", csub: "Liên hệ để đặt hàng hoặc hợp tác phân phối.", tbd: "Đang cập nhật",
          lbl: { address: "Địa chỉ", phone: "Điện thoại", zalo: "Zalo", email: "Email", hours: "Giờ làm việc", facebook: "Facebook" }, count: " sản phẩm" },
    en: { nav1: "Products", nav2: "Contact", lead: "Teas, powders, lozenges, spices and coffee made from carefully selected natural ingredients from our orchards and mountains.",
          cta: "View products", h2: "Product catalog", all: "All", ing: "Ingredients", use: "Directions", more: "View details", close: "Close",
          h3: "Contact", csub: "Get in touch to place an order or discuss distribution.", tbd: "To be updated",
          lbl: { address: "Address", phone: "Phone", zalo: "Zalo", email: "Email", hours: "Business hours", facebook: "Facebook" }, count: " products" }
  };
  var state = { lang: "vi", cat: "all" };
  try { var saved = localStorage.getItem("np-lang"); if (saved === "en" || saved === "vi") state.lang = saved; } catch (e) {}

  var $ = function (id) { return document.getElementById(id); };
  function el(tag, cls, text) { var n = document.createElement(tag); if (cls) n.className = cls; if (text != null) n.textContent = text; return n; }
  function img(p, alt) {
    var i = el("img"); i.alt = alt; i.loading = "lazy"; i.width = 640; i.height = 480;
    var triedSvg = false; i.src = "images/products/" + p.id + ".jpg";
    i.addEventListener("error", function () { if (!triedSvg) { triedSvg = true; i.src = "images/products/" + p.id + ".svg"; } });
    return i;
  }
  function catName(id) { var c = CATEGORIES.filter(function (x) { return x.id === id; })[0]; return c ? c[state.lang] : ""; }

  function renderFilters() {
    var box = $("filters"); box.textContent = "";
    var items = [{ id: "all", label: UI[state.lang].all, n: PRODUCTS.length }].concat(CATEGORIES.map(function (c) {
      return { id: c.id, label: c[state.lang], n: PRODUCTS.filter(function (p) { return p.cat === c.id; }).length };
    }));
    items.forEach(function (it) {
      var b = el("button", "chip", it.label + " (" + it.n + ")"); b.type = "button";
      b.setAttribute("aria-pressed", String(state.cat === it.id));
      b.addEventListener("click", function () { state.cat = it.id; renderFilters(); renderProducts(); });
      box.appendChild(b);
    });
  }
  function renderProducts() {
    var L = state.lang, box = $("products"); box.textContent = "";
    PRODUCTS.filter(function (p) { return state.cat === "all" || p.cat === state.cat; }).forEach(function (p) {
      var card = el("article", "card");
      var btn = el("button", "thumb"); btn.type = "button"; btn.setAttribute("aria-label", UI[L].more + ": " + p.name[L]);
      btn.appendChild(img(p, p.name[L])); btn.addEventListener("click", function () { openDetail(p); });
      var body = el("div", "card-body");
      body.appendChild(el("span", "tag", catName(p.cat)));
      body.appendChild(el("h3", null, p.name[L]));
      body.appendChild(el("p", "en", p.name[L === "vi" ? "en" : "vi"]));
      var more = el("button", "link", UI[L].more); more.type = "button"; more.addEventListener("click", function () { openDetail(p); });
      body.appendChild(more); card.appendChild(btn); card.appendChild(body); box.appendChild(card);
    });
  }
  function openDetail(p) {
    var L = state.lang, d = $("detail"), c = $("detail-body"); c.textContent = "";
    var pic = el("div", "d-pic"); pic.appendChild(img(p, p.name[L]));
    var info = el("div", "d-info");
    info.appendChild(el("span", "tag", catName(p.cat)));
    info.appendChild(el("h3", null, p.name[L]));
    info.appendChild(el("p", "en", p.name[L === "vi" ? "en" : "vi"]));
    var ip = el("p"); ip.appendChild(el("b", null, UI[L].ing + ": ")); ip.appendChild(document.createTextNode(p.ing[L])); info.appendChild(ip);
    var ul = el("ul"); p.points[L].forEach(function (t) { ul.appendChild(el("li", null, t)); }); info.appendChild(ul);
    if (p.usage) { var up = el("p"); up.appendChild(el("b", null, UI[L].use + ": ")); up.appendChild(document.createTextNode(p.usage[L])); info.appendChild(up); }
    c.appendChild(pic); c.appendChild(info);
    $("detail-close").textContent = UI[L].close;
    if (d.showModal) d.showModal(); else d.setAttribute("open", "");
  }
  function renderContact() {
    var L = state.lang, C = SITE.contact, dl = $("contact-list"); dl.textContent = "";
    ["address", "phone", "zalo", "email", "hours", "facebook"].forEach(function (k) {
      var v = C[k]; if (v && typeof v === "object") v = v[L];
      dl.appendChild(el("dt", null, UI[L].lbl[k]));
      var dd = el("dd");
      if (!v) { dd.textContent = UI[L].tbd; dd.className = "tbd"; }
      else if (k === "phone") { var a = el("a", null, v); a.href = "tel:" + v.replace(/[^\d+]/g, ""); dd.appendChild(a); }
      else if (k === "zalo") { var z = el("a", null, v); z.href = "https://zalo.me/" + v.replace(/[^\d]/g, ""); z.target = "_blank"; z.rel = "noopener"; dd.appendChild(z); }
      else if (k === "email") { var m = el("a", null, v); m.href = "mailto:" + v; dd.appendChild(m); }
      else if (k === "facebook") { var f = el("a", null, v); f.href = v; f.target = "_blank"; f.rel = "noopener"; dd.appendChild(f); }
      else dd.textContent = v;
      dl.appendChild(dd);
    });
  }
  function render() {
    var L = state.lang; document.documentElement.lang = L; document.title = SITE.name[L];
    document.querySelectorAll("[data-t]").forEach(function (n) { n.textContent = UI[L][n.getAttribute("data-t")]; });
    document.querySelectorAll("[data-site]").forEach(function (n) { n.textContent = SITE.name[L]; });
    $("lang").textContent = L === "vi" ? "EN" : "VI";
    renderFilters(); renderProducts(); renderContact();
  }
  $("lang").addEventListener("click", function () {
    state.lang = state.lang === "vi" ? "en" : "vi";
    try { localStorage.setItem("np-lang", state.lang); } catch (e) {}
    render();
  });
  $("detail-close").addEventListener("click", function () { $("detail").close(); });
  $("detail").addEventListener("click", function (e) { if (e.target === this) this.close(); });
  $("year").textContent = new Date().getFullYear();
  render();
})();
