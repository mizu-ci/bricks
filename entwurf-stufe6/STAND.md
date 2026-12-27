# Stufe 6 „Murmelschloss“

Fertig als `bahn-19`, siehe SPEC.md. Dieser Ordner enthält nur die Suche: `s6pool3.mjs` erzeugt Abschnitte, `s6lns10.mjs` sucht passende Kombinationen, `s6gut-*.json` sind weitere gültige Schlösser, `wahl.mjs` vergleicht sie.

# Stufe 6 „Bergrennen“

Fertig als `bahn-20`. `berg2.mjs` erzeugt lange Einzelbahnen, `paar6.mjs` sucht Paare auf einer Platte, `paar6.json` enthält die gefundenen Paare, `karte.mjs` zeichnet ihren Grundriss.

# Stufe 6 „Bergbahn“

Ersetzt das Bergrennen als `bahn-20`. `trep2.mjs` sucht lange Bahnen mit Treppen aus Platten (Zeichen `p` = eine Platte tiefer), `basis3.mjs` prüft sie schnell, `reib.mjs` und `wahl20.mjs` testen, wie viel zusätzliche Reibung sie vertragen.

Alle Skripte aus diesem Ordner heraus starten: `cd entwurf-stufe6 && node trep2.mjs 0 12 30`.
