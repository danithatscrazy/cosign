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
const slug = (c) => c.toLowerCase().replace(/[^a-z0-9]+/g, "-");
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
  const logo = el("a", { href: "index.html", className: "logo" },
    ...(SITE.logo
      ? [el("img", { src: SITE.logo, alt: SITE.name + SITE.accent })]
      : [SITE.name, el("b", { textContent: SITE.accent })]));
  // Fehlt die Logo-Datei, wird der Name als Text angezeigt.
  const img = logo.querySelector("img");
  if (img) img.onerror = () => logo.replaceChildren(SITE.name, el("b", { textContent: SITE.accent }));
  const search = el("form", { action: "index.html", className: "search" },
    el("input", { type: "search", name: "q", placeholder: "Suchen …", value: params.get("q") || "", ariaLabel: "Suchen" }));
  const nav = el("nav", {}, ...SITE.categories.map((c) =>
    el("a", { href: "index.html#" + slug(c), textContent: c,
      className: params.get("kategorie") === c ? "active" : "" })));
  $("#header").append(el("div", { className: "wrap bar" + (SITE.logoRechts ? " reverse" : "") }, logo, search), el("div", { className: "wrap" }, nav));
  $("#footer").append(el("div", { className: "wrap bar" },
    el("span", { textContent: "© " + new Date().getFullYear() + " " + SITE.name + SITE.accent }),
    el("span", {},
      el("a", { href: SITE.instagram, textContent: "Instagram" }),
      el("a", { href: "impressum.html", textContent: "Impressum" }),
      el("a", { href: "datenschutz.html", textContent: "Datenschutz" }))));
}

// Großes Logo mit Maus-Animation
function heroLogo() {
  const hero = $("#hero");
  const big = el("div", { className: "logo-big" });
  const fallback = () => big.replaceChildren(SITE.name, el("b", { textContent: SITE.accent }));
  if (SITE.logo) {
    const img = el("img", { src: SITE.logo, alt: SITE.name + SITE.accent });
    img.onerror = fallback;
    big.append(img);
  } else fallback();
  const stage = el("div", { className: "stage" }, big);
  hero.append(stage,
    el("p", { className: "claim", textContent: SITE.claim || "" }),
    el("a", { href: "#" + slug(SITE.categories[0]), className: "scroll-hint", textContent: "Scrollen ↓" }));

  const still = matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (still) return;
  const set = (x, y) => {
    hero.style.setProperty("--mx", x.toFixed(3));
    hero.style.setProperty("--my", y.toFixed(3));
  };
  hero.addEventListener("pointermove", (e) => {
    const r = hero.getBoundingClientRect();
    set(((e.clientX - r.left) / r.width) * 2 - 1, ((e.clientY - r.top) / r.height) * 2 - 1);
    hero.classList.add("active");
  });
  hero.addEventListener("pointerleave", () => { set(0, 0); hero.classList.remove("active"); });
}

function home() {
  const category = params.get("kategorie");
  const query = (params.get("q") || "").toLowerCase();

  // Suche oder Kategorie-Filter: Ergebnisliste statt Startscreen
  if (category || query) {
    $("#hero").remove();
    $("#rubriken").remove();
    const list = posts.filter((p) => (!category || p.category === category) &&
      (!query || [p.title, p.teaser, ...p.text].join(" ").toLowerCase().includes(query)));
    $("#results").hidden = false;
    $("#list-title").textContent = category || "Suchergebnisse";
    $("#grid").append(...(list.length ? list.map(card) : [el("p", { textContent: "Noch keine Beiträge." })]));
    return;
  }

  heroLogo();
  $("#rubriken").append(...SITE.categories.map((c, i) => {
    const items = posts.filter((p) => p.category === c).slice(0, 3);
    return el("section", { className: "rubrik c" + (i % 6), id: slug(c) },
      el("div", { className: "wrap" },
        el("span", { className: "nr", textContent: String(i + 1).padStart(2, "0") }),
        el("h2", { textContent: c }),
        el("div", { className: "grid" }, ...(items.length ? items.map(card) : [el("p", { className: "leer", textContent: "Hier kommen bald neue Beiträge." })])),
        el("a", { className: "alle", href: "index.html?kategorie=" + encodeURIComponent(c), textContent: "Alle " + c + " →" })));
  }));

  // Header-Logo erst zeigen, wenn das große Logo aus dem Bild ist
  new IntersectionObserver(([e]) => document.body.classList.toggle("scrolled", !e.isIntersecting),
    { threshold: 0.15 }).observe($("#hero"));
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
