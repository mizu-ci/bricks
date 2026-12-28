# Murmelbricks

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

## Sicherheit

Murmeln und kleine Bausteine können verschluckt werden. Nicht für Kinder unter 3 Jahren.

## Lizenz

MIT, siehe `LICENSE`. Verwenden, ändern und forken ist ausdrücklich erlaubt.

## Rechtliches

Privates Projekt ohne Verbindung zu einem Hersteller von Klemmbausteinen oder Murmelbahnen. Datenschutz und Hinweise stehen in `bahnen/hinweise.html`.

Fremde Werke liegen unverändert in `bahnen/fremd/`: three.js (MIT) und die Schrift Baloo 2 (SIL Open Font License 1.1). Die Lizenztexte stehen in `bahnen/fremd/lizenzen.txt`.
