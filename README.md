# Kario Kart 8

Kart Rennspiel im Browser für PC, Handy und Fernseher, mit eigenen Figuren, Strecken und Items.

- **Solo:** 30 Strecken, jede mit eigenem Thema, eigenem Lied und eigenen Hindernissen, gegen bis zu 11 Bots.
- **Zeitfahren:** allein gegen die Uhr, mit drei Pilzen und eigenen Bestzeiten.
- **Splitscreen:** 2 bis 4 Spieler an einem Bildschirm, jeder mit eigenem Controller.
- **Cups:** 6 Cups mit je vier Rennen, Punkten, Zwischenstand und Siegerehrung, allein, im Splitscreen und im Raum mit Freunden. Vier Tempi.
- **Fahrer:** 20 eigene Figuren, alle fahren gleich. Dazu 17 Autos und Bikes, 10 Räder und 8 Gleiter zum Kombinieren, mit kleinen, ausgeglichenen Unterschieden.
- **Mit Freunden:** bis zu 8 Fahrer über einen Raumcode, dazu Zuschauer am Fernseher.
- **Selber bauen:** Editor für Strecken und Figuren.

`index.html` ist das Spiel, `haus.js` baut das Rüebli Warenhaus, `stil.css` die Oberfläche. Die Strecken liegen als einzelne Dateien in `welten/` (Werkzeugkasten `kit.js`, Reihenfolge in `alle.js`), ihre Bilder für die Auswahl in `vorschau/`, gross für den Ladebildschirm in `vorschau/gross/`. `netz.js` ist der Umweg für Geräte, die sich nicht direkt verbinden können.

`kisten.js` baut die Itemboxen und alle Schanzen.

`cups.js` enthält Cups, Punkte und Tempi, `wagen.js` die Fahrzeugteile mit ihren Werten und die neueren Figuren.

Menüs: `menue.js` steuert Hintergründe, Knöpfe und die Leiste unten. Die Hintergrundbilder je Menüpunkt liegen in `menue/` und sind wie die Streckenbilder echte Aufnahmen aus dem Spiel. Die Cup Embleme in `cups/` und die Icons in `symbole/` stammen aus der Gemini App.

Ton: `lieder/` enthält die mit Gemini aufgenommenen Lieder als MP3 (Liste und Schleifenlängen in `lieder/liste.js`). Fehlt eine Aufnahme, erzeugt `klang.js` das Lied aus den Noten in `noten.js`. `sfx/` enthält echte, gemeinfreie Aufnahmen für Motor, Reifen, Aufprall, Boost und Items (Lautstärken in `sfx/liste.js`, Herkunft in `sfx/QUELLEN.md`). `effekte.js` enthält die Rezepte für Melodien und Pieptöne und springt ein, wenn eine Aufnahme fehlt. `symbole.js` enthält die gezeichneten Symbole. Lieder, Effekte und Symbole entstanden mit Gemini. Nach einer Änderung an einer dieser Dateien die Zahl hinter `?v=` in `index.html` erhöhen.

Eigener Server: `index.html?server=meinserver.ch:9000` und `?broker=wss://meinserver.ch:8084/mqtt`

Handy als Lenkrad (zum Beispiel im Tesla, dessen echtes Lenkrad Webseiten nicht lesen können): `lenkrad.js` im Spiel, `lenkrad.html` auf dem Handy, `qr.js` ist der QR Code Generator von Kazuhiko Arase (MIT Lizenz).

Splitscreen: `sofa.js`. Die Hauptseite liest alle Controller und zeigt Mitmachen, Strecke, Pause und Resultat, im Rennen läuft je Spieler ein Rahmen, `index.html?sofa=0` bis `?sofa=3`. Im Code heisst dort die Hauptseite `S2` und der Spieler `NB`.

Laden: `sw.js` ist der Zwischenspeicher im Browser. Alles mit `?v=` in der Adresse kommt beim zweiten Besuch aus dem Speicher, `index.html` immer vom Server. Eine geänderte Datei braucht weiterhin eine neue Zahl hinter `?v=`, sonst sehen Spieler sie erst nach rund einer halben Stunde und einem weiteren Besuch. `lib/` enthält three.js 0.160 und PeerJS 1.5.4 (beide MIT Lizenz), damit das Spiel keinen fremden Dienst braucht.

Fehler: unerwartete Fehler merkt sich der Browser für den offenen Tab (sessionStorage `kk_fehler`, nie im Spielstand), der letzte steht in Einstellungen, Grafik, «Leistung anzeigen».
