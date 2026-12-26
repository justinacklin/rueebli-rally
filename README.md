# Rüebli Rally

Kart Rennspiel im Browser für PC, Handy und Fernseher, mit eigenen Figuren, Strecken und Items.

- **Solo:** 6 Strecken und eine Teststrecke gegen bis zu 7 Bots.
- **Mit Freunden:** bis zu 8 Fahrer über einen Raumcode, dazu Zuschauer am Fernseher.
- **Selber bauen:** Editor für Strecken und Figuren, Regler für das Fahrgefühl.

`index.html` ist das Spiel, `haus.js` baut das Rüebli Warenhaus, `stil.css` die Oberfläche. `netz.js` ist der Umweg für Geräte, die sich nicht direkt verbinden können.

Ton ohne Audiodateien: `noten.js` enthält die Lieder, `effekte.js` die Rezepte der Soundeffekte, `klang.js` erzeugt daraus den Klang. `symbole.js` enthält die gezeichneten Symbole. Lieder, Effekte und Symbole entstanden mit Gemini. Nach einer Änderung an einer dieser Dateien die Zahl hinter `?v=` in `index.html` erhöhen.

Eigener Server: `index.html?server=meinserver.ch:9000` und `?broker=wss://meinserver.ch:8084/mqtt`
