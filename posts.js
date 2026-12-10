// HIER pflegst du die Seite. Alle Inhalte unten sind erfundene Platzhalter.
const SITE = {
  name: "DEIN",
  accent: "MAG",
  logo: "logo.svg",  // Pfad zu eurem Logo, z. B. "logo.png" (leer = Text)
  logoRechts: true,  // true = Logo rechts, Suche links
  categories: ["News", "Features", "Reviews", "Releases", "Culture", "Events"],
  claim: "Hip-Hop · R&B · Culture",
  instagram: "https://instagram.com/cosign_collective"
};

// Neuer Beitrag = neuen Block kopieren. "id" muss eindeutig sein.
// image: z. B. "bilder/cover.jpg" (leer = Farbfläche). top: true = Meistgelesen.
const POSTS = [
  { id: "szene-portrait", title: "Aus dem Keller auf die große Bühne: Ein Szene-Porträt", category: "Features", date: "2026-12-07", author: "Redaktion", image: "", top: true,
    teaser: "Platzhalter-Story über eine erfundene Crew und ihren Weg.",
    text: ["Das ist ein Beispielabsatz. Ersetze ihn durch deinen eigenen Text.", "Jeder Eintrag in der Liste wird zu einem eigenen Absatz."] },
  { id: "album-review", title: "Review: Das Beispielalbum »Nachtschicht«", category: "Reviews", date: "2026-12-05", author: "Redaktion", image: "", top: true,
    teaser: "So könnte eine Albumkritik aussehen.", text: ["Beispieltext für deine Review."] },
  { id: "release-friday", title: "Release Friday: Die Tracks der Woche", category: "Releases", date: "2026-12-04", author: "Redaktion", image: "", top: false,
    teaser: "Deine wöchentliche Übersicht neuer Musik.", text: ["Beispieltext."] },
  { id: "sneaker-kultur", title: "Sneaker und Rap: Mehr als nur Schuhe", category: "Culture", date: "2026-12-02", author: "Redaktion", image: "", top: true,
    teaser: "Wie Mode und Musik zusammenhängen.", text: ["Beispieltext."] },
  { id: "rnb-news", title: "R&B-News: Beispielmeldung zur neuen Single", category: "News", date: "2026-11-30", author: "Redaktion", image: "", top: false,
    teaser: "Kurz und knapp, was passiert ist.", text: ["Beispieltext."] },
  { id: "jam-termine", title: "Jams und Konzerte: Termine im Überblick", category: "Events", date: "2026-11-28", author: "Redaktion", image: "", top: false,
    teaser: "Platz für deinen Eventkalender.", text: ["Beispieltext."] }
];
