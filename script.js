const $ = (s) => document.querySelector(s);
const params = new URLSearchParams(location.search);

// Erstellt ein Element; Texte werden sicher als Text eingefügt.
function el(tag, props = {}, ...children) {
  const node = Object.assign(document.createElement(tag), props);
  node.append(...children.filter(Boolean));
  return node;
}
const link = (p) => "artikel.html?id=" + encodeURIComponent(p.id);
const date = (d) => new Date(d).toLocaleDateString("de-DE");
const posts = [...POSTS].sort((a, b) => b.date.localeCompare(a.date));

function visual(p) {
  const box = el("div", { className: "visual c" + (SITE.categories.indexOf(p.category) % 6) });
  if (p.image) box.append(el("img", { src: p.image, alt: p.title, loading: "lazy" }));
  return box;
}
function card(p) {
  return el("a", { href: link(p), className: "card" }, visual(p),
    el("div", { className: "card-body" },
      el("span", { className: "tag", textContent: p.category }),
      el("h3", { textContent: p.title }),
      el("p", { textContent: p.teaser }),
      el("small", { textContent: date(p.date) })));
}

function layout() {
  const logo = el("a", { href: "index.html", className: "logo" }, SITE.name, el("b", { textContent: SITE.accent }));
  const search = el("form", { action: "index.html", className: "search" },
    el("input", { type: "search", name: "q", placeholder: "Suchen …", value: params.get("q") || "", ariaLabel: "Suchen" }));
  const nav = el("nav", {}, ...SITE.categories.map((c) =>
    el("a", { href: "index.html?kategorie=" + encodeURIComponent(c), textContent: c,
      className: params.get("kategorie") === c ? "active" : "" })));
  $("#header").append(el("div", { className: "wrap bar" }, logo, search), el("div", { className: "wrap" }, nav));
  $("#footer").append(el("div", { className: "wrap bar" },
    el("span", { textContent: "© " + new Date().getFullYear() + " " + SITE.name + SITE.accent }),
    el("span", {},
      el("a", { href: SITE.instagram, textContent: "Instagram" }),
      el("a", { href: "impressum.html", textContent: "Impressum" }),
      el("a", { href: "datenschutz.html", textContent: "Datenschutz" }))));
}

function home() {
  const category = params.get("kategorie");
  const query = (params.get("q") || "").toLowerCase();
  let list = posts.filter((p) => (!category || p.category === category) &&
    (!query || [p.title, p.teaser, ...p.text].join(" ").toLowerCase().includes(query)));
  const filtered = Boolean(category || query);
  if (filtered) {
    $("#hero").remove();
    $("#list-title").textContent = category || "Suchergebnisse";
  } else if (list.length) {
    const [first, ...rest] = list;
    $("#hero").append(card(first));
    list = rest;
  }
  $("#grid").append(...(list.length ? list.map(card) : [el("p", { textContent: "Noch keine Beiträge." })]));
  $("#top").append(...posts.filter((p) => p.top).map((p) =>
    el("li", {}, el("a", { href: link(p), textContent: p.title }))));
}

function article() {
  const p = posts.find((x) => x.id === params.get("id"));
  if (!p) return $("#article").append(el("h1", { textContent: "Beitrag nicht gefunden" }));
  document.title = p.title;
  $("#article").append(
    el("span", { className: "tag", textContent: p.category }),
    el("h1", { textContent: p.title }),
    el("small", { textContent: p.author + " · " + date(p.date) }),
    visual(p),
    ...p.text.map((t) => el("p", { textContent: t })));
}

layout();
if (document.body.dataset.page === "home") home();
if (document.body.dataset.page === "article") article();
