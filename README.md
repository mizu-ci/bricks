# bricks

Murmelbahnen aus Klemmbausteinen für Kinder zum Nachbauen, Schritt für Schritt in drehbarem 3D.

- `SPEC.md`: Spezifikation, Entscheidungen und Changelog
- `bahnen/bahn-XX.json`: die Bahnen
- `bahnen/bahnen-bauen.mjs`, `bahnen/strecke.mjs`: erzeugen Bahnen aus einem Streckenverlauf
- `bahnen/bauen.mjs`: prüft alle Bahnen und baut die App nach `bahnen/fertig/`
- `entwurf-stufe6/`: Suchprogramme für große Bahnen
- `testbahn/`: erste Testanleitung

## Bauen

Nur Node nötig, keine Pakete.

```bash
node bahnen/bauen.mjs
```

Danach `bahnen/fertig/index.html` öffnen. Bei jedem Push auf `main` prüft GitHub Actions die Bahnen und aktualisiert die GitHub-Seite.
