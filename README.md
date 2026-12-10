# Hip-Hop, R&B & Culture Magazin

Statische Startvorlage: HTML, CSS, JavaScript. Kein Build, keine Abhängigkeiten.

## Online stellen (GitHub Pages)
1. Auf github.com ein neues Repository anlegen (z. B. `mein-magazin`; im Free-Tarif öffentlich).
2. "Add file" > "Upload files": alle Dateien aus diesem Ordner hochladen (nicht die ZIP selbst), dann "Commit changes".
3. "Settings" > "Pages": Source "Deploy from a branch", Branch `main`, Ordner `/ (root)`, speichern.
4. Nach kurzer Zeit erreichbar unter `https://DEIN-NAME.github.io/mein-magazin/`.

## Anpassen
- Logo: Datei als `logo.png` neben `index.html` legen, in `posts.js` `logo: "logo.png"` setzen
- Name, Kategorien, Instagram-Link, Beiträge: `posts.js`
- Farben: oben in `style.css`
- Bilder: Ordner `bilder/` anlegen und im Beitrag `image: "bilder/foto.jpg"` setzen
- Seitentitel: `<title>` in `index.html`

## Vor der Veröffentlichung
- `impressum.html` und `datenschutz.html` ausfüllen
- Platzhaltertexte ersetzen
- Nur Bilder verwenden, für die du die Rechte hast

## Ideen für später
Eigene Domain, eingebettete Player (mit Einwilligung), Newsletter, Umstieg auf Astro oder Jekyll bei vielen Artikeln.
