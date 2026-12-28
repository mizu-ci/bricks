# Spec: Murmelbricks

| | |
|---|---|
| **Status** | Entwurf |
| **Owner** | Mizu |
| **Version** | 0.94 |
| **Referenzen** | Foto der Teileliste aus dem Anleitungsheft (504er-Set) |

> Mit **[Annahme]** markierte Punkte sind Vorschläge und noch nicht bestätigt.

## 1. User Story

Als Kind von 3 bis 5 Jahren möchte ich eine Murmelbahn aussuchen und sie Schritt für Schritt nach Bildern und Ton nachbauen, damit ich ohne Lesen und ohne ständige Hilfe eine Bahn schaffe, durch die meine Murmel wirklich rollt.

Als Elternteil möchte ich vorab sehen, welche Teile nötig sind, damit ich weiß, ob unser Set passt.

## 2. Background

- Vorhanden ist ein Murmelbahn-Set mit 504 Teilen, dazu Murmeln, Bauplatte und vermutlich ein Steinetrenner.
- Das Heft zeigt große Modelle in festen Ansichten. Für 3- bis 5-Jährige sind sie vermutlich zu umfangreich, verdeckte Teile sind schwer zu erkennen.
- Es gibt noch keinen Code und kein Design.

## 3. Ziele und Nicht-Ziele

**Ziele Version 1**
- 9 geprüfte Bahnen in den Stufen 1 bis 3, dazu Stufe 4 mit mindestens 1 Bahn, baubar mit einem 504er-Set
- 3D-Anleitung mit höchstens 2 neuen Teilen pro Schritt
- Bedienung im Kinderbereich ohne Lesen
- Datenmodell, auf dem ein Generator später aufsetzen kann

**Erfolgskriterium [Annahme]:** Ein Kind der Zielgruppe baut eine Bahn der Stufe 1 nach dem Start ohne Hilfe bei der Bedienung fertig. Hilfe beim Zusammenstecken ist erlaubt.

**Nicht-Ziele Version 1**
- Freier Editor, Generator, Hochladen eigener Bausteine
- Weitere Sets, weitere Sprachen
- Offline-Betrieb, App-Store-Version
- Konten, Werbung, Tracking, Teilen-Funktion
- Vorgeschriebene Steinfarben
- Physikalisch exakte Simulation der Murmel

## 4. Entscheidungen

| Nr. | Entscheidung | Begründung | Verworfen |
|---|---|---|---|
| D1 | Feste Sammlung fertiger Bahnen | Schnell fertig, verlässlich geprüft | Generator (später), freier Editor |
| D2 | Zielgruppe 3 bis 5 Jahre, nach dem Start allein | Wunsch des Owners | Ältere Kinder, Bedienung durch Eltern |
| D3 | Optimiert für Smartphone | Liegt beim Bauen daneben | Tablet, Desktop (funktionieren, nicht optimiert) |
| D4 | Drehbare 3D-Darstellung | Verdeckte Teile werden sichtbar | Feste Bilder, Lagenpläne |
| D5 | Drei Stufen, 10 bis 60 Teile (erweitert durch D23) | Bahnen wachsen mit | Nur klein, über 100 Teile |
| D6 | 9 Bahnen, 3 pro Stufe (erweitert durch D23) | Überschaubarer Testaufwand | 6 oder 15 |
| D7 | Claude entwirft, Familie baut nach und gibt frei | Regeln fangen Baufehler ab, nur der Realtest belegt das Rollen | Fotos eigener Bahnen, Übernahme aus dem Heft |
| D8 | Farbe egal, nur die Form zählt | Keine Zählung nach Farben | Exakte Farben |
| D9 | Teile werden real erfasst, in Noppen und Plattenhöhen statt mm | Höhen entscheiden, ob Bahnen passen. Zählen ist einfacher als Messen und entspricht dem Raster der App | Messen in mm, Schätzen aus der Zeichnung |
| D10 | Extras: Murmel am Ende, Teile sammeln, Sprachansagen | Belohnung, Vorbereitung, kein Lesen | Offline |
| D11 | Öffentlich, nach privatem Test | Wunsch des Owners | Nur Familie, nur per Link |
| D12 | Nur das 504er-Set | Nur dieses kann getestet werden | Mehrere Sets |
| D13 | Nur Deutsch, Texte und Ton getrennt vom Code | Schnell, erweiterbar | Deutsch und Englisch |
| D14 | Künstliche Stimme, vorab als Audiodateien erzeugt | Klingt überall gleich | Eigene Aufnahme, Gerätestimme |
| D15 | Teile haben ab Version 1 maschinenlesbare Anschlüsse | Prüfregeln jetzt, Generator später | Reine 3D-Modelle |
| D16 | Ausbaustufe: Bausteine hochladen plus Generator | Neue Steine brauchen neue Bahnen | Eltern-Editor, reiner Bestandsabgleich |
| D17 | Kein „Lego“ in Name, Logo oder Domain | Vorsicht beim Markenrecht | – |
| D18 | Statische Web-App: TypeScript, Vite, Three.js, kein Backend | Wenig Abhängigkeiten, keine Serverdaten | UI-Framework, Backend |
| D19 | Elternbereich ohne Sperre | Impressum bleibt leicht erreichbar, der Bereich enthält nichts Riskantes | Rechenaufgabe, langes Drücken |
| D20 | Freigabe einer Bahn erst bei mindestens 9 von 10 erfolgreichen Läufen | Klare Messlatte für den Realtest | Freigabe nur nach Prüfregeln |
| D21 | Fortschritt nur lokal im Browser | Keine Konten, keine Serverdaten | Konto, kein Speichern |
| D22 | Einheitliches Rinnenprofil: Alle Rinnen passen zusammen, erfasst wird nur die Randhöhe je Öffnung | Vom Owner am echten Set bestätigt | Rinnentiefe je Teil messen |
| D23 | Zusätzlich Stufe 4 mit 61 bis 80 Teilen **[Annahme: Obergrenze und mindestens 1 Bahn]** | Wunsch vom Owner nach einer schwereren Bahn | Bei drei Stufen bleiben |
| D24 | Startbildschirm mit langsam drehenden 3D-Modellen, Filter in einer Zeile aus drei selbst gestalteten Auswahlfeldern mit Mehrfachauswahl | Bahnen lassen sich vor dem Bauen einschätzen, Filter nehmen wenig Platz ein | Filterknöpfe über vier Zeilen (vom Owner abgelehnt), Standbilder |
| D25 | Zusätzlich Stufe 5 mit 81 bis 150 Teilen **[Annahme: Grenzen]** und mehreren sich kreuzenden Bahnen (vom Owner so festgelegt), Stufe 4 reicht bis 100 Teile, keine Pflicht für den Build nach AC3 | Wunsch vom Owner nach einer noch größeren Bahn | Bei vier Stufen bleiben |
| D26 | Zusätzlich Stufe 6 mit 151 bis 450 Teilen **[Annahme: Grenzen]**. Ab Stufe 6 dürfen normale Steine über den Bestand des Sets gehen, Sonderteile nicht. Keine Pflicht für den Build nach AC3 | Wunsch vom Owner: noch mehr Steine, noch komplexer | Beim Bestand des Sets bleiben |
| D27 | Treppen: Rinnen dürfen eine Platte tiefer anschließen (`p` im Entwurf). In der Simulation bleiben 30 % des Schwungs der Stufe **[Annahme]** | Idee vom Owner. Lange flache Bahnen rollen weiter, ohne eine ganze Rampe zu brauchen | Nur Rampen, flache Strecken mit Risiko |
| D28 | Ab Stufe 5 Baugruppen: Kleine Einzelobjekte (Säule mit Rampe, Bogen mit zwei Säulen, Trichter mit zwei Säulen, Kreisel) werden erst einzeln gebaut und dann als Ganzes eingesetzt. Wegsteine und Turmringe sind je ein Schritt. Bei Bögen entfällt der Abstandsstein | Wunsch vom Owner: weniger Schritte, geht schneller | Ein Schritt je Säule und Teil |
| D29 | Code im GitHub-Repo `bricks`, die App als GitHub-Seite (GitHub Pages), gebaut per GitHub Actions | Wunsch vom Owner | Anderer statischer Hoster |
| D30 | Baugruppen bekommen oben im 3D-Bild ein Fenster „Erst bauen“: Die Teile sind auseinandergezogen und stecken sich zusammen. Ein Pfeil zeigt auf die Einbaustelle. Das Fenster steht auf der Seite, auf der das Objekt nicht steht. Die kleine Vorschau unten entfällt in diesen Schritten | Kinder sehen, was sie bauen und wohin es kommt | Nur kleine Vorschau neben dem Text |
| D31 | Die Blickrichtung je Schritt wird beim Bauen der App berechnet (`blick.mjs`): gute Sicht auf die neuen Teile bei möglichst wenig Drehung. Licht, Fenster „Erst bauen“ und die Wörter links, rechts, vorne, hinten drehen mit. Bahn 1 bis 9 bleiben im selben Viertel, weil ihre Texte von Hand geschrieben sind. Von Hand drehen geht weiter, der nächste Schritt stellt die Ansicht wieder ein | Neue Teile waren bei hohen Bahnen oft verdeckt | Feste Ansicht für alle Schritte |
| D32 | Ab 3 gleichen Teilen in einer Reihe oder einem Stapel steht die Anzahl als Schild direkt daran, zum Beispiel „11×“. Bei Baugruppen stehen die Schilder für Stapel im Fenster „Erst bauen“. Jede gezählte Gruppe hat einen farbigen Rahmen, ihr Schild dieselbe Farbe. Gezählt wird nur, was wirklich zusammenhängt, die Gesamtzahl steht im Text | Kinder müssen nicht selbst im Bild zählen | Nur Anzahl im Text |
| D33 | Schritte mit Fenster „Erst bauen“ zeigen unter dem Titel eine Teilebox: jedes benötigte Teil als Bild mit Anzahl (der Name nur für Vorleseprogramme), statt der Aufzählung im Text | Kinder können die Teile vor dem Bauen selbst heraussuchen, ohne zu lesen | Aufzählung nur als Text |
| D34 | Bis 700 px Breite oder 520 px Höhe wird ein Schritt mit Objekt auf zwei Seiten gezeigt: „Erst bauen“ mit dem Objekt über das ganze Bild und der Teilebox, nach „Weiter“ dann „Jetzt einbauen“ mit der Bahn. Auf größeren Bildschirmen bleibt es bei einer Seite mit Fenster. Die Schrittzahl der Bahn ändert sich nicht | Objekt und Zahlen waren im Fenster zu klein | Fenster nur vergrößern, verdeckt die Bahn |
| D35 | Stehen neue Teile am Boden nicht direkt an anderen, leuchten die freien Noppen bis zum nächsten Teil gelb, dazu ein Schild mit der Anzahl. Zwei Strecken, eine längs und eine quer, führen immer zum selben Stein und treffen sich möglichst an seiner Ecke. Den setzt man zuerst. Stößt das neue Teil schon irgendwo an, genügt eine Strecke in der anderen Richtung. Das Schild verdeckt möglichst keine neuen Steine. Bei einer Mauer (R15) wird bevorzugt vom Rand der Platte gezählt. Höchstens 10 Noppen (bis 15, wenn ein frei stehendes Teil sonst nur eine Richtung hätte), nur wenn sie in der Ansicht des Schritts sichtbar ist. Nach dem Überblick fährt die Kamera an die Einbaustelle heran. Berechnet in `blick.mjs` | Kinder zählen auf der echten Platte dieselben Noppen ab | Abstand nur als Text |
| D36 | Schrift und 3D-Bibliothek werden mit der Seite ausgeliefert (`bahnen/fremd/`), mit Lizenztexten | Keine Anfragen an Google oder Cloudflare, Datenschutz | Einbindung über fremde Server |
| D37 | Seite `hinweise.html` mit Murmel-Warnung, Herstellerhinweis, Datenschutz und Lizenzen, verlinkt auf dem Startbildschirm. Kein Impressum | Privates Projekt ohne Werbung, Owner trägt das Restrisiko | Impressum mit Name und Anschrift |
| D38 | Die App heißt „Murmelbricks“. Repo und Adresse bleiben `bricks` | Wunsch vom Owner, in kurzer Websuche kein gleichnamiges Produkt gefunden, Markenregister nicht geprüft | Murmelix, Murmelbau, Rollimurmel, Murmelkurve |
| D39 | Der Startbildschirm zeigt die Bahnen nach Stufe 1 bis 6, innerhalb einer Stufe nach Teilezahl, kleine zuerst | Wunsch vom Owner, vom Leichten zum Schweren | Reihenfolge nach Nummer |
| D40 | Jeder Schritt zeigt nur Titel und Teilebox (D33 gilt jetzt für alle Schritte), beim Einbauen Titel und Bild des Objekts. Die Erklärungen, auch die Hinweise für Eltern zum Bauplatz, öffnen sich über den runden Knopf „?“. Beim nächsten Schritt sind sie wieder zu | Zu viel Text, Kinder können nicht lesen | Text kürzen, Text immer zeigen |
| D41 | Nebeneinander stehende Säulen werden verzahnt (R13) | Realtest vom Owner an der Bergbahn: Türme ohne Verbindung wackeln | Jede Lage im Wechsel verlegen: stabiler, aber zu unübersichtlich für Kinder |
| D42 | Die Säulen am Gipfel der Bergbahn werden zusammen Ebene für Ebene gebaut, wie eine Hausmauer (R15). Eine Ebene besteht aus Schritten mit höchstens 10 Steinen, die Kamera schaut dabei von oben wie auf einen Bauplan. Die Bahnteile kommen danach oben drauf | Vorschlag vom Owner beim Bauen: Die Säulen stehen ohnehin nebeneinander. Alles hängt zusammen, nichts wackelt | Säule für Säule mit Querlagen (R13): einzelne Säulen bleiben lose |
| D43 | Objekte (Baugruppen) drehen sich nicht von allein, weder im Fenster „Erst bauen“ noch im kleinen Bild bei „Jetzt einbauen“. Sie stehen wie im großen Bild und drehen sich nur mit dem Finger. Auseinanderziehen und Zusammenstecken bleibt | Hinweis vom Owner: Kinder verstehen ein drehendes Objekt beim Nachbauen schwer | Langsame Drehung (18 s je Runde, 0.67) |
| D44 | Säulen, die sich in einem Objekt berühren, bekommen Querlagen (R16). Im Bild „Erst bauen“ haben die Steine dann weiße Kanten und mehr Abstand zwischen den Lagen | Hinweis vom Owner am Trichter der Bergbahn: nicht nur drei Säulen nebeneinander | Jede Lage im Wechsel: noch fester, aber keine gleichen Lagen mehr zum Nachbauen |
| D45 | Das ganze Murmelschloss wird wie ein Haus gebaut (R15): erst der Weg aus der Ecke, dann alle Säulen als Mauer Ebene für Ebene, zum Schluss die Bahnteile Turm für Turm. Spannt eine Ebene über mehr als 28 Noppen, fährt die Kamera nach dem Überblick an den Abschnitt heran | Wunsch vom Owner, die Mauer der Bergbahn hat sich bewährt | Jeden Turm für sich als Mauer: Türme bleiben untereinander lose |
| D46 | Das Hochhaus wird Ebene für Ebene gebaut, mit denselben Teilen wie bisher. Bahnteile kommen in der Ebene dazu, auf der sie stehen. Höchstens 10 Teile aus 5 Sorten je Schritt, Blick von oben, keine Seite „Erst bauen“ | Wunsch vom Owner. Das Set ist mit allen 2x2, 2x3 und 2x4 schon ausgereizt, die Säulen sind schon verzahnt | Neuer Verband wie bei Stufe 6: dafür fehlen lange Steine |
| D47 | Eigener Code, Bahnen und Spec stehen unter der MIT-Lizenz (`LICENSE`), fremde Werke behalten ihre Lizenzen | Wunsch vom Owner: Jeder darf die App verwenden und forken | Keine Lizenz: Dann darf niemand den Code weiterverwenden |
| D48 | Das Duell der Türme wird Ebene für Ebene gebaut: erst die Mitte, dann je Ebene ein Schritt für den blauen und einer für den roten Turm. Am Boden ist jeder freistehende Turmfuß ein eigener Schritt | Wunsch vom Owner. So hat jeder Turmfuß zwei Abstände am selben Stein (D45) | Beide Türme in einem Schritt: zu viele Teile, zu weit auseinander |
| D49 | Die Karten zeigen nicht, ob eine Bahn real getestet ist. Ein allgemeiner Satz steht auf der Hinweisseite | Wunsch vom Owner: Die Info braucht es in der App nicht | Vermerk auf jeder Karte |
| D50 | Die Riesenbahn (Stufe 4) wird ab den Säulen Ebene für Ebene gebaut, der Weg am Boden bleibt in Einzelschritten. Freistehende Gruppen am Boden sind eigene Schritte und beginnen an dem Stein, der schon anliegt | Wunsch vom Owner | Alle Bahnen der Stufe 4 umstellen: nur auf Wunsch |
| D51 | Im Vierkreuz wächst jede der vier Bahnen für sich Ebene für Ebene, eine nach der anderen. Kreuzungsfeld und Ziele bleiben wie bisher. In Ebenen zeigt die Kamera nur den Bau, an dem gerade gebaut wird, mindestens 15 Noppen breit | Wunsch vom Owner. Die vier Bauten stehen in den vier Ecken | Alle vier zusammen Ebene für Ebene: ständiges Springen um die Platte |
| D52 | Die Kreiselbrücke (Stufe 4) wird wie die Riesenbahn (D50) ab den Säulen Ebene für Ebene gebaut. Liegt der erste Stein bündig oder in einer Ecke an, steht kein Abstand dabei | Wunsch vom Owner | Keine |
| D53 | Der Kreiselturm (Stufe 2) wird ab den Säulen Ebene für Ebene gebaut. Seine drei Türme sind jetzt ein verzahnter Bau: Ebene 2 und 4 liegen quer über den Fugen und überbrücken auch die Lücke zur Startsäule (`kreiselturm`) | Wunsch vom Owner. Lose Türme wackeln | Nur umsortieren: Türme bleiben lose |
| D54 | Die Brückenschlange (Stufe 3) wird ab den Säulen Ebene für Ebene gebaut, der Unterbau ist neu verlegt (`schlange`): hohe Bögen, rote Kurve und Startturm sind ein Bau. Auf Ebene 4 führt ein langer Stein über den Tunnel zum Startturm | Wunsch vom Owner. Lose Türme wackeln | Nur umsortieren: Türme bleiben lose |
| D55 | Bahnen mit freiem Fall und Hügeln (`huegel: true`), zuerst `bahn-21` „Fallturm“. Freier Fall 4 Steine in einem Schacht mit Gitter, danach drei Rampen bergab und zwei Hügel mit je einem Stein. Rampe runter und Rampe hoch stoßen ohne flaches Stück aneinander. Die Hügel werden zuerst gebaut, dann der Turm | Wunsch vom Owner. Der Fall bringt kaum Schwung, der kommt aus den Rampen danach. In der Rechnung kommen so auch leichte, springende Murmeln an | Ein Hügel mit zwei Steinen am Stück: je nach Sprungkraft nur etwa 70 %. Mehr Anlauf: Murmel hebt ab und verliert Schwung. Dritter Hügel: zu knapp |
| D56 | Der freie Fall in `bahn-21` ist 8 statt 4 Steine tief. Hinter dem Schacht läuft die Murmel durch einen Tunnel über 10 Noppen, vorne mit Fenstern (1 Stein hoch). Zwischen den Hügeln geht es zwei Rampen hinunter statt einer | Wunsch vom Owner: höher, die Umbauung hält die Kugel. Mit Abprallen gerechnet springt sie ohne Tunnel aus der Rinne, und mit nur einer Rampe zwischen den Hügeln blieben 10 bis 25 % im Auslauf liegen (D55 rechnete das Abprallen noch nicht mit) | 10 Steine Fall: stark springende Murmeln springen zu oft heraus. Kürzerer Tunnel: ebenso |
| D57 | `bahn-21` ohne Dach und Gitter (ersetzt den Tunnel aus D56): Der Schacht ist vorne offen, links und rechts der Bahn stehen hohe Wände, die zum ersten Hügel hin als Treppe abfallen (9, 8, 7, 6, 5, 4 Steine). Die Startansicht schaut vorne in den Schacht | Hinweis vom Owner: Unter dem Überbau sieht man die Kugel nicht | Tunnel mit Fenstern (D56): hält auch stark springende Murmeln, verdeckt sie aber. Hohe Wände auch am Hügel: verdecken den Hügel |

## 5. Struktur

```
murmelbahn/
  SPEC.md
  src/
    domain/    Teile, Anschlüsse, Prüfregeln (ohne UI und Three.js)
    viewer/    3D-Darstellung, Kamera, Murmelanimation
    screens/   Auswahl, Vorschau, Sammeln, Bauen, Fertig, Eltern
    audio/     Abspielen der Ansagen
  content/
    parts.json     Teilekatalog
    sets.json      Bestand je Set
    tracks/*.json  eine Datei je Bahn
    de.json        Texte und Ansagen
  public/audio/de/
  tests/
```

`domain` importiert nichts aus den anderen Modulen. Der spätere Generator nutzt dieselben Prüfregeln.

## 6. Daten-/Content-Modell

### 6.1 Teilebestand

Mengen vom Foto abgelesen. Die Namen der Bahnteile sind aus der Zeichnung gedeutet und werden mit F1 bestätigt.

| ID | Teil | Menge |
|---|---|---|
| `brick-2x4` | Stein 2x4 | 12 |
| `brick-2x3` | Stein 2x3 | 12 |
| `brick-2x2` | Stein 2x2 | 78 |
| `brick-1x3` | Stein 1x3 | 18 |
| `brick-1x2` | Stein 1x2 | 144 |
| `plate-2x4` | Platte 2x4 | 18 |
| `plate-2x2` | Platte 2x2 | 96 |
| `track-straight` | Gerade | 36 |
| `track-curve` | Kurve | 24 |
| `track-end` | Endstück | 6 |
| `track-cross` | Kreuzung | 6 |
| `track-arc` | Großer Bogen | 12 |
| `track-ramp` | Rampe | 18 |
| `funnel` | Trichter mit Loch | 6 |
| `turn-a` | Wendekurve, flach | 6 |
| `turn-b` | Wendekurve mit Gefälle, links hoch | 6 |
| `turn-c` | Wendekurve mit Gefälle, rechts hoch (Spiegelbild von `turn-b`) | 6 |
| **Summe** | **17 Bauteiltypen** | **504** |

Nicht mitgezählt: 8 Murmeln (Durchmesser rund 1,5 Noppen, aus dem Foto geschätzt, nur für die Darstellung), 1 Teil (vermutlich Steinetrenner), Bauplatte mit 32x32 Noppen (**[Annahme]** eine Platte).

**Erfassungsstand (F1), aus Fotos abgelesen**

| ID | Grundfläche | Höhe | Öffnungen | Noppen oben | Noch offen |
|---|---|---|---|---|---|
| `track-curve` | 2x2 | Rand bündig mit 1 Stein | 2, an benachbarten Seiten (90°) | keine | nichts |
| `track-straight` | 2x2 | Rand bündig mit 1 Stein | 2, an gegenüberliegenden Seiten | keine | nichts |
| `track-end` | 2x2 | Rand bündig mit 1 Stein | 1, die anderen drei Seiten sind geschlossen | keine | nichts |
| `track-cross` | 2x2 | Rand bündig mit 1 Stein | 4, eine je Seite | keine (aus der Zeichnung) | nichts |
| `track-ramp` | 4x2 | Rand oben bündig mit 2 Steinen, unten mit 1 Stein (Gefälle: 1 Stein) | 2, an den kurzen Seiten | keine | nichts |
| `track-arc` | 4x4, das innere 2x2-Feld bleibt frei | Rand bündig mit 1 Stein | 2, je 2 Noppen breit, an benachbarten Seiten (90°) | keine | nichts (Steckpunkte nur an den beiden Öffnungen: je 1x2 direkt an der Kante, dazwischen keine) |
| `turn-a` | 5x6 (Sockel 2x6 an der Seite der Öffnungen, Bogen ragt 3 Noppen frei heraus) | Beide Öffnungen bündig mit 1 Stein, kein Gefälle | 2, je 2 Noppen breit, beide an derselben langen Seite (180°), dazwischen 2 Noppen Abstand | 2x2, mittig zwischen den Öffnungen | nichts (Steckpunkte 2x6 im Sockel, keine unter dem Bogen) |
| `turn-b` | 5x6, Bogen ragt heraus wie bei `turn-a` | Hohe Öffnung 2 Steine, tiefe Öffnung 1 Stein (Gefälle: 1 Stein). Blick auf die Öffnungen: links hoch, rechts tief | 2, je 2 Noppen breit, beide an derselben langen Seite (180°), dazwischen 2 Noppen Abstand | 2x2, mittig, auf Höhe von 2 Steinen | nichts für die Maße. Steckpunkte 2x4 unter Mitte und tiefer Öffnung. Unter der hohen Öffnung keine Steckpunkte, dort runde Aussparung, vermutlich Durchfahrt für eine Rinne direkt darunter (Test optional) |
| `turn-c` | wie `turn-b`, gespiegelt | wie `turn-b`. Blick auf die Öffnungen: rechts hoch, links tief | wie `turn-b`, gespiegelt | wie `turn-b` | nichts |
| `funnel` | 6x6, rund | Rand und Einlauf bündig mit 2 Steinen | Einlauf 2 Noppen breit, seitlich an einer Ecke. Auslauf durch das Loch in der Mitte nach unten | keine | Direkt unter dem Loch ist zu wenig Platz: Die Murmel kommt nicht heraus, wenn die nächste Ebene auf Höhe der Füße liegt. Mit 1 Stein Abstand zwischen Rinnenrand und Füßen klappt es (F9). Unterseite erfasst: 2 Füße je 1x2, mittig, 2 Noppen Abstand. Durchgang zwischen den Füßen quer zur Einlaufrichtung |

### 6.2 Teil

Raster: `x` und `y` in Noppen, `z` in Höheneinheiten. Eine Höheneinheit ist eine Plattenhöhe, ein Stein ist 3 Einheiten hoch. Bei Anschlüssen ist `z` die Randhöhe.

```json
{
  "id": "track-straight",
  "nameKey": "part.track-straight",
  "size": [2, 2, 3],
  "occupied": [{ "from": [0,0,0], "to": [2,2,3] }],
  "studs": [],
  "sockets": [[0,0],[1,0],[0,1],[1,1]],
  "ports": [
    { "id": "a", "pos": [0,1,3], "dir": "W", "role": "both" },
    { "id": "b", "pos": [2,1,3], "dir": "E", "role": "both" }
  ],
  "paths": [{ "from": "a", "to": "b", "curve": [[0,1,3],[2,1,3]] }]
}
```

Alle Felder sind Pflicht, Listen dürfen leer sein. `role` ist `in`, `out` oder `both`.

### 6.3 Bahn

```json
{
  "id": "bahn-01",
  "level": 1,
  "set": "set-504",
  "status": "draft",
  "steps": [
    { "parts": [{ "uid": "p1", "part": "brick-2x2", "pos": [4,4,0], "rot": 0 }] }
  ],
  "start": { "uid": "p9", "port": "a" },
  "goal": { "uid": "p2" },
  "realTest": null
}
```

- `tags`: Besonderheiten für den Filter „Extras“ (zum Beispiel Wenden, Trichter, Kreuzung, Rennen, Tunnel, Freier Fall, Hügel).
- `crash` (optional, nur mit `race`): Beide Wege enden am selben Punkt, die Murmeln stoßen dort zusammen. Ein Lauf im Realtest zählt, wenn sie zusammenstoßen.
- `removed` (optional): Nummern entfallener Schritte der früheren Fassung, damit ein gespeicherter Baustand passt.
- `umzug` (optional): je Umbau eine Liste mit der neuen Schrittnummer je alter Schrittnummer, nachdem Schritte zu Baugruppen zusammengelegt wurden. `gruppe` je Schritt: eine Baugruppe, das kleine Bild zeigt sie als fertiges Modell.
- `rev` (optional): Nummer des Entwurfs. Ändert sie sich, verfällt der gespeicherte Bauschritt dieser Bahn.
- `place` (optional): Hinweis für Eltern im ersten Schritt, falls die Lage auf der Bauplatte wichtig ist. Ohne `place` steht dort ein allgemeiner Hinweis und die Bahn liegt im Bild mittig auf der Platte. Das 3D-Bild zeigt immer die ganze Platte mit 32x32 Noppen und in den Bauschritten eine weiße Kontur um alle Felder, über denen am Ende ein Teil liegt.
- `area` (optional, je Schritt): kleine Zeile über dem Titel, zum Beispiel „Bahn 2 von 4: Trichter“.
- `huegel` (optional): Bahn mit Hügeln, siehe R6.
- `bridge` (optional): Bahn steht auf Säulen statt auf Mauern, siehe R10.
- `view` (optional): Drehwinkel der Startansicht im Bogenmaß, falls die übliche Ansicht wichtige Teile verdeckt.
- `name`: Anzeigename der Bahn. `note` (optional): Hinweis beim Sammeln, zum Beispiel wenn die Farbe `turn-b` von `turn-c` unterscheidet. `title` und `hint` je Schritt: kurzer Text für den Realtest. `spots`: Stellen, an denen die Murmel im Realtest hängen bleiben kann (nur Doku, wird nicht angezeigt).
- `routes` (optional, statt `start` und `goal`): mehrere Wege, je mit `name` (Richtung für die Testanleitung), `end` (Ziel im Text), `start` und `goal`. `start.dir` ist die Richtung `[x, y]`, in die die Murmel aus einer Kreuzung gestupst wird. Im Realtest kommen die Wege abwechselnd dran, 10 Läufe insgesamt. Mit `race: true` starten alle Wege gleichzeitig, ein Lauf zählt nur, wenn alle Murmeln ankommen.
- `pos`: Ecke der gedrehten Grundfläche mit den kleinsten Werten für `x` und `y`. `rot`: 0, 90, 180 oder 270 Grad im Uhrzeigersinn, von oben gesehen. `status`: `draft` oder `approved`.
- `realTest` enthält nach dem Nachbauen Datum und Ergebnis (`runs`, `successes`), keine Namen.
- Der öffentliche Build enthält alle Bahnen. Der Status `draft` ist in der App nicht sichtbar (D49).

### 6.4 Prüfregeln für Bahnen

| Regel | Inhalt |
|---|---|
| R1 | Bedarf je Teiltyp höchstens so hoch wie der Bestand. Ab Stufe 6 gilt das nur für Sonderteile, nicht für normale Steine |
| R2 | Keine Überschneidungen, alles liegt auf der Bauplatte |
| R3 | Jedes Teil steckt beim Einbau auf der Bauplatte oder mindestens einer Noppe eines früheren Teils |
| R4 | Jedes Teil lässt sich beim Einbau senkrecht von oben aufsetzen |
| R5 | Durchgehender Weg vom Start zum Ziel, verbundene Anschlüsse liegen auf gleicher Höhe und zeigen zueinander. Ausnahme Treppe: Die nächste Rinne darf genau eine Platte tiefer liegen. Ausnahme Trichter: Unter dem Loch liegt eine Rinne mit Gefälle, ihr Rand dort 1 bis 2 Steine unter den Füßen. Bei mehreren Wegen gilt R5 für jeden Weg. In der Kreuzung rollt die Murmel geradeaus. Jede Seite einer Kreuzung ist an eine Rinne angeschlossen oder durch ein Teil verschlossen |
| R6 | Der Weg führt nie bergauf. Ausnahme Hügel (`huegel: true`): Eine Rechnung ab dem Loch im Trichter mit Abprallen, Drall und Abheben (`flug` in `bauen.mjs`) muss bestanden sein. Von 150 normalen Murmeln kommen mindestens 97 % an und 93 % bleiben dabei in der Rinne oder zwischen den Wänden (höchstens 0,7 Noppen über dem Rand oder unter der Wandhöhe), von 150 stark springenden kommen rechnerisch mindestens 75 % an, sie können aber über die Wände springen **[Annahme: Reibung und Sprungkraft geschätzt, Realtest entscheidet]** |
| R7 | 1 bis 2 Teile pro Schritt, bei 2 Teilen vom gleichen Typ. Ab Stufe 5 zusätzlich Baugruppen (`gruppe: true`): bis zu 36 Teile aus höchstens 5 Typen, die über Noppen zusammenhängen, bis zu 6 Steine auf einer Lage und Sätze (`satz: true`): mehrere Teile oder Baugruppen hintereinander, zusammen bis zu 50 Teile aus höchstens 6 Typen. Ausnahme Ebene (`ebene`): schon ab Stufe 2, bis Stufe 4 höchstens 10 Teile (D50, D53). Ausnahme Säule: bis zu 8 gleiche Steine (ab Stufe 5: 12) genau übereinander sind ein Schritt. Ausnahme Reihe: bis zu 5 Geraden (ab Stufe 5: 12) am Boden hintereinander sind ein Schritt |
| R8 | Teilezahl passt zur Stufe: 1 = 10 bis 20, 2 = 21 bis 40, 3 = 36 bis 60, 4 = 61 bis 100, 5 = 81 bis 150, 6 = 151 bis 450. Stufe 5 hat mehrere Bahnen, die sich kreuzen, oder ist sehr hoch |
| R9 | Kein Noppenzählen: Jedes Teil berührt ein Teil aus einem früheren Schritt, außer im ersten Schritt. Der erste Schritt hat bis Stufe 4 genau 1 Teil. Bei einer Säule oder Reihe genügt es, wenn ein Teil davon ein früheres Teil berührt. Kommt es auf die Lage auf der Platte an (`place`), beginnt die Bahn in einer Ecke oder an einem Rand |
| R10 | Große Steine zuerst: Ergeben zwei benachbarte Steine zusammen genau einen größeren, wird der größere verwendet, solange der Bestand reicht. Reihen wie 2er, 4er, 2er sind nur erlaubt, wenn sonst Fugen übereinanderliegen oder die langen Steine ausgehen (nur die Zweierregel prüft `bauen.mjs`, den Rest der Entwurf). Gilt nicht für Bahnen mit `bridge: true`, dort stehen Säulen einzeln |
| R11 | Über jeder Rinne ist mindestens 1 Stein Höhe frei, auch wenn die Bahn unter sich selbst durchläuft. Gleiche blaue oder rote Wendekurven dürfen direkt übereinander stecken (Kreisel, vom Owner bestätigt), eine Runde ist 2 Steine hoch |
| R12 | An die Murmel im Ziel kommt eine Hand heran: Über dem Ziel liegt kein Teil, und auf einer Seite sind 4x4 Noppen frei von Teilen, die mehr als 2 Steine höher reichen. Gilt nicht für Bahnen mit `crash` |
| R13 | Säulen ab 4 Steinen, die sich berühren, werden möglichst verzahnt: Oben liegt eine Lage langer Steine quer über beide, ab 9 Steinen auch eine in der Mitte (nicht bei Schritten ab 40 Teilen, sonst wird das Bild zu voll). Ab Stufe 5 kommen solche Säulen dafür in denselben Schritt (höchstens zwei Bahnteile, drei bei weniger als 29 Teilen, Treppen bis vier). Bis Stufe 4 gilt das für zwei gleich hohe Säulen unter einer Kurve. Ausnahme: Säulen aus verschiedenen Schritten bleiben lose. Regel für den Entwurf (`strecke.mjs`), wird von `bauen.mjs` nicht geprüft |
| R14 | Säulen, die allein stehen, bekommen möglichst lange Steine statt 2x2 (2x4, sonst 2x3), wo Platz ist und bis Stufe 5 der Bestand reicht. Regel für den Entwurf (`stark` in `strecke.mjs`), wird von `bauen.mjs` nicht geprüft |
| R15 | Mauer (`ebene`, ab Stufe 6, beim Hochhaus nur die Reihenfolge, siehe D46): Alle Säulen eines Abschnitts sind eine zusammenhängende Mauer. Kleine Lücken werden gefüllt, die Fugen liegen in jeder Ebene anders. Eine Ebene wird in Abschnitte mit höchstens 10 Steinen geteilt, jeder Abschnitt ist ein Schritt, seine Steine hängen möglichst zusammen (in Ebene 1 immer). Die Kamera zeigt in allen Abschnitten die ganze Ebene (Ausnahme D45). Bei `bahn-19` werden zusätzlich niedrige Lücken gefüllt und schmale Einzelsäulen verbreitert, Wegsteine ohne Funktion fallen weg. Eine Ebene unter 3 Steinen kommt zur vorigen. In Ebene 1 darf ein Stein bis zu 2 Noppen Abstand zu früheren Teilen haben (Ausnahme zu R9), der Abstand wird gelb angezeigt. Entworfen mit `ebenen` in `strecke.mjs` |
| R16 | Berühren sich ab Stufe 5 Säulen im selben Schritt, liegen Steine quer über die Fugen: oben, ab 6 Steinen Höhe auch in der Mitte. Reichen die langen Steine im Set nicht (Stufe 5), bleibt es bei Säulen, zurzeit in `bahn-18` Schritt 17 und 18. Regel für den Entwurf (`querlagen` in `strecke.mjs`), wird von `bauen.mjs` nicht geprüft |
| R17 | Sind lange Steine knapp (Stufe 5, dazu `bahn-13` und `bahn-15`), werden sie so verteilt, dass sie möglichst viele Nachbarsäulen verbinden, möglichst weit oben und an zwei Stellen. Raum und Bahnteile bleiben gleich, freie lange Steine aus dem Set dürfen kleine ersetzen (`verteilen`) |
| R18 | Freier Fall: Unter dem Trichter darf die Murmel tiefer als in R5 fallen, der Rand der schrägen Rampe liegt höchstens 8 Steine unter den Füßen. Der Schacht ist hinten und an beiden Seiten zu, Lücken sind höchstens 1 Stein hoch. Vorne darf er offen sein (D57). Fall über 4 Steine auf eine schräge Rampe vom Owner getestet, tiefer noch nicht |

Die Regeln prüfen Baubarkeit, sie beweisen nicht, dass die Murmel rollt. Das klärt der Realtest (D7).

### 6.5 Lokale Daten

Gespeichert werden nur im Browser: Ton an/aus, letzter Schritt je Bahn, gebaute Bahnen, gewählte Filter. Als gebaut gilt eine Bahn, wenn sie von Hand markiert ist. Am Anfang ist keine Bahn markiert, auch keine freigegebene. Der Elternbereich hat einen Knopf zum Löschen.

## 7. Funktionale Beschreibung

| Screen | Inhalt | Weiter |
|---|---|---|
| **Auswahl** | Alle Bahnen als Karten mit drehendem 3D-Modell, Name, Stufe als 1 bis 4 Murmeln, Teile, Schritte, angefangener Schritt. Filter nach Stufe, gebaut oder offen und Extras. Knopf mit Stern zum Markieren als gebaut, Zähler „x von y gebaut“, kleiner Link „Für Eltern“ | Karte antippen |
| **Vorschau** | Fertige Bahn groß in drehbarem 3D | Zum Sammeln |
| **Sammeln** | Ganzer Bildschirm für die Teile, ohne 3D-Modell der Bahn. Teile als große Bilder mit Anzahl als Punkte und Ziffer, Antippen hakt ab | Pfeil, auch ohne alles abzuhaken |
| **Bauen** | 3D-Modell, neue Teile hervorgehoben, Teilebild, Fortschritt | Vor, Zurück, Ansage wiederholen, Ansicht zurücksetzen, zur Auswahl |
| **Fertig** | Virtuelle Murmel rollt vom Start zum Ziel, kurzer Text zum Anstupsen. Kein Zähler für Testläufe | Murmel nochmal zeigen, als gebaut markieren, zurück, zur Übersicht |
| **Eltern** | Teilebedarf je Bahn, Set mit Bild, Hinweis Farbe egal, Murmel-Warnung, Ton, Daten löschen, Impressum, Datenschutz | Zurück |

**Fehler- und Randfälle**
- Begonnene Bahn: Das Antippen öffnet den zuletzt gezeigten Schritt.
- Ton fehlt oder ist aus: Alles bleibt über Bilder verständlich.
- 3D nicht verfügbar: Bildhinweis für das Kind, kurzer Text für Eltern.
- Bahn lädt nicht: Bild mit Knopf „Nochmal“, kein technischer Fehlertext.
- Filter: Bei Stufe und Extras sind mehrere Werte wählbar (Stufe 2 oder 3), bei „Gebaut?“ einer. Zwischen den Feldern gilt und. Das Menü bleibt bei Mehrfachauswahl offen, Antippen daneben schließt es, ohne eine Bahn zu öffnen. Gewählte Werte bleiben gewählt, auch wenn sie durch ein anderes Feld gerade 0 Treffer haben. Ergibt eine Änderung gar keine Bahn mehr, gilt die letzte Wahl und die anderen Felder werden geleert.
- Filter: Jedes Feld zeigt nur gewählte Werte und Werte, die mit den anderen Feldern mindestens eine Bahn ergeben. Ein Feld, das nichts mehr eingrenzt, wird ausgeblendet. Passt nach dem Markieren keine Bahn mehr, werden die Filter gelöscht. Eine leere Liste gibt es dadurch nicht.
- „Bewegung reduzieren“: Die Modelle auf dem Startbildschirm stehen still.
- Erster Schritt: „Zurück“ führt zum Sammeln.

## 8. Design & UX

- Hochformat zuerst, 360 bis 430 px Breite. Querformat bleibt benutzbar.
- Tippflächen mindestens 64 x 64 px, Abstand mindestens 12 px **[Annahme]**.
- „Weiter“ liegt immer an derselben Stelle unten rechts.
- Neue Teile in kräftiger Farbe mit gleichmäßiger weißer Kontur (knapp 4 px, außen eine feine dunkle Linie) um den sichtbaren Teil der Form samt Noppen, bereits gebaute abgeschwächt. Hervorhebung nie nur über Farbe.
- Kein Text als Voraussetzung im Kinderbereich.
- Mockups gibt es noch nicht, sie entstehen in S2 und werden vom Owner freigegeben.

## 9. Interaktionen

- Ein Finger dreht, zwei Finger zoomen. Das Modell lässt sich nicht aus dem Bild schieben oder von unten ansehen.
- Beim Weiterblättern schweben neue Teile von oben ein, höchstens 1 Sekunde. Die Kamera wählt eine Ansicht, in der sie sichtbar sind.
- Die Teilebilder beim Sammeln und im Bauschritt drehen sich langsam (6 Sekunden je Umdrehung), damit die Form von allen Seiten erkennbar ist. Das gilt nur für einzelne Teile, Objekte stehen still (D43). Das Teil im Bauplatz dreht sich nicht, damit die Ausrichtung eindeutig bleibt.
- Die Murmel am Ende rollt nach vereinfachter Physik: Hangabtrieb, Rollreibung, Fliehkraft in Kurven, Aufprall im Ziel, sichtbare Drehung. Sie läuft in Zeitlupe und sagt nicht voraus, ob die echte Murmel ankommt.
- Die Ansage startet mit dem Schritt. Ein neuer Schritt bricht die alte ab.
- Ansagen sind Bausteine nach Teiltyp und Anzahl, zum Beispiel „Nimm zwei Rampen“.
- Bei „Bewegung reduzieren“ erscheinen Teile ohne Schweben, Teilebilder stehen still und die Murmel rollt nur auf Knopfdruck.
- Ohne JavaScript erscheint ein kurzer Hinweis. Offline ist nicht unterstützt.

## 10. Nicht-funktional

- **Performance [Annahme]:** Auswahl bedienbar in unter 3 s bei simuliertem 4G, Startpaket höchstens 500 KB komprimiert, mindestens 30 Bilder/s bei 60 Teilen auf dem Testgerät (F4).
- **Security:** Nur statische Dateien über HTTPS, Content Security Policy ohne fremde Quellen, keine Geheimnisse im Code.
- **Datenschutz:** Keine Konten, Cookies, Analysedienste oder Anfragen an Dritte. Hoster und Serverprotokolle stehen in der Datenschutzerklärung.
- **Barrierefreiheit:** Kontrast für Bedienelemente mindestens 3:1, für Text 4,5:1. Elternbereich nach WCAG 2.1 AA.
- **Mehrsprachigkeit:** Deutsch, alle Texte und Ansagen über Schlüssel in `de.json`.
- **SEO/GEO:** Seitentitel, Beschreibung und Vorschaubild. Mehr ist für Version 1 nicht relevant.
- **Hosting/Deployment:** GitHub-Seite aus dem Repo `bricks` (D29), gebaut mit `.github/workflows/seite.yml`. Testumgebung vor Livegang passwortgeschützt.
- **Betrieb/Monitoring:** Kein Monitoring in Version 1, weil es keinen Server und kein Tracking gibt.
- **Recht:** Impressum, Datenschutz, Namensprüfung und Rechte an der Stimme vor Livegang klären. Diese Spec ersetzt keine Rechtsberatung.

## 11. Akzeptanzkriterien

| Nr. | Kriterium |
|---|---|
| AC1 | Der Katalog enthält 17 Bauteiltypen mit zusammen 504 Teilen und allen Pflichtfeldern |
| AC2 | Eine Bahn, die gegen eine Regel R1 bis R12 verstößt, lässt den Build fehlschlagen und nennt Bahn, Schritt und Regel |
| AC3 | Der öffentliche Build enthält mindestens 9 Bahnen der Stufen 1 bis 3 und mindestens 1 der Stufe 4. Die Hinweisseite sagt, dass nicht alle Bahnen real erprobt sind |
| AC4 | Jede freigegebene Bahn wurde real nachgebaut, die Murmel erreicht in mindestens 9 von 10 Läufen das Ziel |
| AC5 | Auswahl, Vorschau, Sammeln, Bauen und Fertig sind ohne Text verständlich und bedienbar |
| AC6 | Jeder Schritt zeigt genau die neuen Teile hervorgehoben, Vor und Zurück ergeben den richtigen Bauzustand |
| AC7 | Das Modell lässt sich drehen, zoomen und mit einem Tipp zurücksetzen |
| AC8 | Die Sammelliste stimmt je Teiltyp mit der Summe aller Schritte überein |
| AC9 | Jeder Schritt hat eine passende Ansage, sie ist wiederholbar und abschaltbar |
| AC10 | Nach dem letzten Schritt rollt die Murmel sichtbar vom Start zum Ziel |
| AC11 | Nach Neuladen öffnet eine begonnene Bahn am zuletzt gezeigten Schritt, Löschen entfernt alle lokalen Daten |
| AC12 | Alle Tippflächen im Kinderbereich sind bei 360 px Breite mindestens 64 x 64 px groß |
| AC13 | Die App sendet keine Anfragen an fremde Domains und setzt keine Cookies |
| AC14 | Die Performance-Werte aus Abschnitt 10 werden eingehalten |
| AC15 | Datenschutz und Murmel-Warnung sind mit höchstens 2 Tipps ab der Auswahl erreichbar |
| AC16 | Fehlt 3D oder scheitert das Laden, erscheint die Fehleransicht aus Abschnitt 7 |

## 12. Testfälle

Alle Testfälle starten rot.

| ID | Prüft | Typ | Inhalt |
|---|---|---|---|
| TC-01 | AC1 | Unit | Schema, Anzahl Typen und Summe des Katalogs |
| TC-02 | AC2 | Unit | Je Regel eine gültige und eine ungültige Beispielbahn |
| TC-03 | AC2 | Integration | Build mit fehlerhafter Bahn bricht mit vollständiger Meldung ab |
| TC-04 | AC3 | Integration | Anzahl und Stufen im Build, `draft` trägt den Vermerk |
| TC-05 | AC4 | Manuell | Nachbauen und 10 Läufe je Bahn, Ergebnis in `realTest` |
| TC-06 | AC5 | Manuell | Kind der Zielgruppe bedient eine Bahn der Stufe 1 von Auswahl bis Fertig |
| TC-07 | AC6 | Integration | Alle Schritte vor und zurück, Teile je Zustand vergleichen |
| TC-08 | AC7 | Manuell | Drehen, Zoomen, Zurücksetzen auf dem Testgerät |
| TC-09 | AC8 | Unit | Sammelliste gegen Summe der Schritte für alle Bahnen |
| TC-10 | AC9 | Integration | Audiodatei je Schritt vorhanden, Wiederholen und Stumm wirken |
| TC-11 | AC10 | Integration | Animation startet am Start und endet am Ziel |
| TC-12 | AC11 | Integration | Neuladen mitten in der Bahn, danach Daten löschen |
| TC-13 | AC12 | Integration | Größe aller Tippflächen bei 360 px messen |
| TC-14 | AC13 | Integration | Netzwerk und Cookies über einen kompletten Durchlauf prüfen |
| TC-15 | AC14 | Manuell | Ladezeit, Paketgröße und Bildrate messen |
| TC-16 | AC15 | Integration | Wege zu beiden Inhalten zählen |
| TC-17 | AC16 | Integration | 3D abschalten, Bahndatei blockieren |

## 13. Implementierungsplan

| Slice | Ergebnis | AC | Voraussetzung |
|---|---|---|---|
| S1 | Real erfasster Teilekatalog und Prüfregeln, Teileübersicht als Testseite | AC1, AC2 | F1, F2 |
| S2 | Eine Bahn der Stufe 1 komplett baubar in 3D, Mockups freigegeben | AC6, AC7, AC12, AC16 | S1, F4 |
| S3 | Auswahl, Vorschau, Sammeln, Fortschritt | AC8, AC11 | S2 |
| S4 | Ansagen und rollende Murmel, Test mit Kind | AC5, AC9, AC10 | S3, F3 |
| S5 | Alle 9 Bahnen, real getestet | AC3, AC4 | S4 |
| S6 | Elternbereich, Recht, Performance, Livegang | AC13, AC14, AC15 | S5, F5, F6, F7 |

S1 bis S5 laufen nur in der Testumgebung. In S2 wird eine Bahn real nachgebaut, bevor weitere entstehen.

**Ausbaustufe (eigene Spec):** Bausteine hochladen, dann Generator. Offen sind Dateiformat, Erfassung der Anschlüsse und Prüfung fremder Inhalte.

## 14. Offene Fragen

| Nr. | Frage | Wer | Bis |
|---|---|---|---|
| F1 | Beantwortet: Teile erfasst (6.1), 3 Platten = 1 Stein | – | erledigt |
| F2 | Beantwortet: Bauplatte 32x32 Noppen | – | erledigt |
| F3 | Welcher Anbieter für die Stimme, mit Rechten zur öffentlichen Nutzung? | Claude schlägt vor, Owner entscheidet | vor S4 |
| F4 | Welches Smartphone ist das Testgerät? | Owner | vor S2 |
| F5 | Hoster beantwortet: GitHub-Seite (D29). Offen: eigene Domain? | Owner | vor S6 |
| F6 | Beantwortet: Murmelbricks (D38) | – | erledigt |
| F7 | Beantwortet: ohne Impressum, Datenschutz und Hinweise nach D37 | – | erledigt |
| F8 | Restliche Annahmen bestätigen: Erfolgskriterium (3), Tippflächen (8), Performance (10) | Owner | vor S2 |
| F9 | Beantwortet: Die Murmel rollt aus dem Trichter, wenn die Füße 2 Steine über der Grundfläche der Rinne stehen | – | erledigt |

## 15. Agenten / Rollen

- **Claude:** Umsetzung, Bahnentwürfe, automatische Tests
- **Owner:** Teile erfassen, Bahnen nachbauen, Freigabe je Slice
- **Kinder:** Test der Bedienung (TC-06)
- **Gate:** Kein Slice startet, bevor der vorige freigegeben ist.

## 16. Changelog

| Datum | Version | Änderung | Grund |
|---|---|---|---|
| 2026-12-28 | 0.94 | D57: `bahn-21` oben und vorne offen, hohe Wände statt Tunnel, 285 Teile, 41 Schritte. R6 und R18 angepasst. Weg der Murmel und Hügel unverändert, gespeicherte Hügelschritte bleiben | Hinweis vom Owner: Überbau verdeckt die Kugel |
| 2026-12-28 | 0.93 | D56: `bahn-21` mit doppelt so hohem Fall, Tunnel und neuem zweiten Hügel (`rev: 2`), 271 statt 171 Teile, 38 statt 26 Schritte. R6 und R18 angepasst, Hinweis auf zusätzliche Steine | Wunsch vom Owner: Fallturm noch höher |
| 2026-12-28 | 0.92 | D55, R18, R6 mit Ausnahme für Hügel, Feld `huegel` und Entwurf von `bahn-21` „Fallturm“ (Stufe 6, Anhang) | Wunsch vom Owner: freier Fall, danach mit Schwung über einen Hügel |
| 2026-12-28 | 0.91 | D54: `bahn-12` Ebene für Ebene, 15 statt 27 Schritte, höchstens 9 Teile je Schritt, 55 statt 49 Teile. Bahnteile unverändert | Wunsch vom Owner |
| 2026-12-28 | 0.90 | `bahn-20` „Bergbahn“ freigegeben (`approved`). Gebaut war die Fassung vor der Mauer mit eigenen Querstreben, der Weg der Murmel ist derselbe | Realtest vom Owner: 9 von 10 Läufen im Ziel |
| 2026-12-28 | 0.89 | D53, R7: `bahn-10` Ebene für Ebene, 13 statt 16 Schritte, höchstens 5 Teile je Schritt, 31 statt 29 Teile, alle Säulen verbunden. Bahnteile unverändert | Wunsch vom Owner |
| 2026-12-28 | 0.88 | D52: `bahn-13` Ebene für Ebene, 18 statt 31 Schritte, höchstens 10 Teile je Schritt, 62 statt 63 Teile. 12 statt 11 lange Steine, lose Säulenpaare 0 statt 8. Bahnteile unverändert | Wunsch vom Owner |
| 2026-12-28 | 0.87 | D51: `bahn-16` Ebene für Ebene, 34 statt 32 Schritte, ab Schritt 13 höchstens 9 Teile je Schritt, 117 statt 119 Teile. 12 statt 10 lange Steine, lose Säulenpaare 1 statt 4. Bahnteile unverändert. Ausschnitt auch in `bahn-18` näher | Wunsch vom Owner |
| 2026-12-28 | 0.86 | D50, R7, R17: `bahn-15` Ebene für Ebene, 22 statt 35 Schritte, höchstens 8 Teile je Schritt, 87 statt 89 Teile. 12 statt 10 lange Steine, lose Säulenpaare 2 statt 11. Bahnteile unverändert | Wunsch vom Owner |
| 2026-12-28 | 0.85 | D49, AC3: Vermerk „Neu, noch nicht getestet“ auf den Karten entfällt | Wunsch vom Owner |
| 2026-12-28 | 0.84 | D48, R17: `bahn-18` Ebene für Ebene, 31 statt 19 Schritte, höchstens 9 statt 21 Teile je Schritt. Lange Steine neu verteilt, lose Säulenpaare 2 statt 9. Bahnteile unverändert | Wunsch vom Owner |
| 2026-12-28 | 0.83 | D47: Eigener Code unter MIT-Lizenz. Abschnitt 6: Am Anfang ist keine Bahn als gebaut markiert | Wunsch vom Owner vor der Veröffentlichung |
| 2026-12-28 | 0.82 | D46: `bahn-17` Ebene für Ebene, 21 statt 62 Schritte, alle Teile und Plätze unverändert. Ist die Stelle auf der Platte egal, wird in Ebenen nicht bis zum Rand gezählt | Wunsch vom Owner |
| 2026-12-28 | 0.81 | D45: `bahn-19` als Mauer Ebene für Ebene, 420 Teile (vorher 434), 62 Schritte (vorher 57), höchstens 10 Steine je Schritt. Alte Zwischenstände ab Schritt 3 beginnen bei Ebene 1. Weg der Murmeln unverändert | Wunsch vom Owner |
| 2026-12-28 | 0.80 | D35: Zwei Abstände gehören in allen Bahnen immer zum selben Stein, Schilder liegen neben den neuen Steinen | Hinweis vom Owner zu Ebene 1 der `bahn-20`: sitzt ein Stein richtig, kann man den Rest anbauen |
| 2026-12-28 | 0.79 | D35: Beide Abstände führen möglichst zum selben Stein, bei der Mauer der `bahn-20` vom Rand der Platte gezählt. Auch `bahn-18` Schritt 17 | Hinweis vom Owner: Abstand von oben fehlte, der erste Stein war nicht eindeutig |
| 2026-12-28 | 0.78 | D44 und R16: Querlagen in `bahn-16` (1 Schritt), `bahn-19` (8 Schritte) und `bahn-20` (Trichter). Weg der Murmel und Schrittzahl unverändert | Hinweis vom Owner: Säulen unter dem Trichter verbinden |
| 2026-12-28 | 0.77 | R15: Ebenen der `bahn-20` in Abschnitte mit höchstens 10 Steinen geteilt (48 Schritte). D43: Objekte drehen sich nicht mehr von allein | Hinweise vom Owner: zu viele Steine je Schritt, drehende Objekte sind für Kinder schwer zu verstehen |
| 2026-12-28 | 0.76 | D42, R14 und R15: Gipfel der `bahn-20` als Mauer Ebene für Ebene (351 Teile, 24 Schritte), Blick von oben, neue Steine immer mit weißer Naht getrennt. Einzelne Säulen in `bahn-10`, `bahn-12` bis `bahn-16`, `bahn-18` und `bahn-19` mit längeren Steinen. Weg der Murmel überall unverändert | Vorschlag vom Owner: Säulen zusammen bauen wie beim Hausbau |
| 2026-12-28 | 0.75 | R13 und D41: Säulen verzahnt in `bahn-13`, `bahn-15`, `bahn-18`, `bahn-19` und `bahn-20`, Schritte dafür neu aufgeteilt, Weg der Murmel unverändert | Realtest vom Owner: Türme ohne Verbindung wackeln |
| 2026-12-28 | 0.74 | D40: Schritte ohne Text, Erklärungen hinter dem Knopf „?“, Teilebox in allen Schritten | Rückmeldung vom Owner: viel zu viel Text |
| 2026-12-27 | 0.73 | D39: Bahnen auf dem Startbildschirm nach Stufe und Teilezahl sortiert | Wunsch vom Owner |
| 2026-12-27 | 0.72 | `bahn-13` heißt „Kreiselbrücke“ statt „Blau und Rot“ | Rückmeldung vom Owner: Name passte nicht mehr zur Bahn |
| 2026-12-27 | 0.71 | D38: Name „Murmelbricks“, F6 beantwortet | Entscheidung vom Owner |
| 2026-12-27 | 0.70 | D36, D37: Schrift und 3D-Bibliothek liegen bei, Hinweisseite mit Murmel-Warnung, Datenschutz und Lizenzen, vorerst ohne Impressum. Repo öffentlich. AC3 und AC15 angepasst, F7 beantwortet | Entscheidung vom Owner |
| 2026-12-27 | 0.69 | D33: Teilebox ohne Namen, dafür Bild und Anzahl größer | Hinweis vom Owner: Kinder können die Namen nicht lesen |
| 2026-12-27 | 0.68 | D35: Abstand zu stehenden Teilen mit gelben Noppen und Zahl | Wunsch vom Owner |
| 2026-12-27 | 0.67 | D30, D32: Das Objekt dreht sich langsam (18 s je Runde), Rahmen überlappen nicht mehr und verschwinden im zusammengesteckten Zustand | Hinweis vom Owner |
| 2026-12-27 | 0.66 | D30: Fenster „Erst bauen“ auf Tablet und Computer etwa doppelt so groß (44 % der Breite, höchstens 380 px), die Bahn rückt daneben | Wunsch vom Owner |
| 2026-12-27 | 0.65 | D34: Am Handy zwei Seiten je Objekt, erst bauen, dann einbauen | Hinweis vom Owner: Fenster am Handy zu klein |
| 2026-12-27 | 0.64 | D33: Teilebox mit Bild und Anzahl bei Baugruppen. Rahmen verdecken keine anderen Teile mehr | Wunsch vom Owner |
| 2026-12-27 | 0.63 | D32 ergänzt: farbiger Rahmen um jede gezählte Gruppe, Schild in derselben Farbe | Wunsch vom Owner: Gruppe kennzeichnen |
| 2026-12-27 | 0.62 | D32: Anzahl als Schild an Reihen und Stapeln | Wunsch vom Owner: leichter für Kinder |
| 2026-12-27 | 0.61 | D31: Das Hauptbild dreht sich je Schritt dorthin, wo man die neuen Teile gut sieht | Wunsch vom Owner |
| 2026-12-27 | 0.60 | D30: Fenster „Erst bauen“ mit Pfeil zur Einbaustelle bei Baugruppen | Wunsch vom Owner: Einzelteile und Einbaustelle im Hauptbild zeigen |
| 2026-12-27 | 0.59 | `bahn-20`: Auslauf mit zehn weiteren Geraden bis in die Ecke statt Wegsteinen (`rev: 4`). D28 erweitert: Wege, flache Bahnstücke, Treppen, Trichter mit drei Säulen, Rampe mit Start sind ab Stufe 5 je ein Schritt (`satz`). Im Hochhaus nur am Boden, weiter oben verdecken sich die Steine | Hinweise vom Owner: Murmel rollt am Ende deutlich weiter, noch mehr Schritte sparen |
| 2026-12-27 | 0.58 | D27 Treppen aus Platten, D28 Baugruppen ab Stufe 5 (R5, R7), D29 Repo und GitHub-Seite. `bahn-20` ist jetzt die „Bergbahn“, eine lange Bahn statt zwei (`rev: 2`). `bahn-16` bis `bahn-19` mit weniger Schritten, alte Zwischenstände werden umgerechnet (`umzug`) | Wünsche vom Owner |
| 2026-12-27 | 0.57 | Entwurf von `bahn-20` „Bergrennen“ (Stufe 6, Anhang): zwei lange Bahnen ineinander, Regelprüfung schneller | Wunsch vom Owner: noch eine Stufe 6 |
| 2026-12-27 | 0.56 | Stufe 6 (D26, R1, R7, R8) und Entwurf von `bahn-19` „Murmelschloss“ (Anhang): vier Türme, vier Murmeln, Kreuzungsfeld oben auf einem Turm | Wunsch vom Owner |
| 2026-12-27 | 0.55 | Übersicht: Knopf „Als gebaut markieren“ sitzt immer am unteren Rand der Karte | Wunsch vom Owner |
| 2026-12-27 | 0.54 | Filter: Mehrfachauswahl bei Stufe und Extras, eigene Auswahlmenüs statt der Standardmenüs des Browsers, Trefferzahl je Wert (D24, Abschnitt 7) | Wunsch vom Owner |
| 2026-12-27 | 0.53 | R11 gilt auch, wenn die Bahn unter sich selbst durchläuft. `bahn-11`, `bahn-12` und `bahn-14` neu entworfen (Anhänge ersetzt), dort lag eine Rampe direkt auf der Rinne. Feld `rev`: nach einem Neuentwurf verfällt der gespeicherte Bauschritt | Realtest von `bahn-14`: Kugel blieb im Tunnel hängen |
| 2026-12-27 | 0.52 | Entwurf von `bahn-18` „Duell der Türme“ (Anhang), dritte Bahn der Stufe 5: zwei verschiedene Türme, eine Kreuzung, Zusammenstoß vorne. Bei `crash` gilt eine Murmel als angekommen, sobald sie den Treffpunkt erreicht, danach darf sie zurückrollen | Wunsch vom Owner: noch eine Stufe 5 |
| 2026-12-27 | 0.51 | Alle Bahnen zeigen in den Bauschritten die ganze Platte (32x32) und eine weiße Kontur um den Platz der fertigen Bahn. `bahn-17` steht wieder in der Mitte statt in der Ecke | Wunsch vom Owner: vorher sehen, wie viel Platz die Bahn braucht |
| 2026-12-27 | 0.50 | `bahn-17` „Hochhaus“ neu entworfen (Anhang ersetzt): 16x12 statt 22x16 Noppen, Start auf der 18. statt 15. Steinlage, zwei Kreisel und ein Trichter übereinander. Der erste Entwurf wurde nicht gebaut | Rückmeldung vom Owner: kompakter, die Bahn soll im Kreis und durch das Haus hindurch nach unten laufen |
| 2026-12-27 | 0.49 | Entwurf von `bahn-17` „Hochhaus“ (Anhang): Start auf der 15. Steinlage, drei Trichter übereinander, Säulen mit langen Steinen verzahnt. Stufe 5 gilt auch für sehr hohe Bahnen, bei `place` beginnt die Bahn in einer Ecke oder an einem Rand | Wunsch vom Owner: so hoch wie möglich, wie ein Hochhaus |
| 2026-12-27 | 0.48 | `bahn-16` beginnt in der Ecke der Bauplatte statt in der Mitte (R9 ergänzt), zwei lange Steine führen am Rand zum ersten Ziel. Bei `place` zeigt das 3D-Bild die echte 32x32-Platte | Rückmeldung vom Owner: Kinder finden die Mitte nicht |
| 2026-12-27 | 0.47 | Entwurf von `bahn-16` „Vierkreuz“ (Anhang): vier verschiedene Bahnen durch vier Kreuzungen. Stufe 4 jetzt bis 100 Teile, Stufe 5 von 81 bis 150, `bahn-15` ist Stufe 4. R7 und R9 erlauben Reihen aus Geraden in einem Schritt. Felder `place` und `area`, `race` mit vier Murmeln. `bauen.mjs` prüft das Skript der Seite | Wunsch vom Owner: 4 Bahnen, die sich kreuzen, jede anders |
| 2026-12-27 | 0.46 | Übersicht: Karten mit Rand, offene Stufenpunkte als Ringe | Rückmeldung vom Owner: hob sich zu wenig vom Hintergrund ab |
| 2026-12-27 | 0.45 | Neue Stufe 5 mit 81 bis 120 Teilen (D25, R8) und Entwurf von `bahn-15` „Riesenbahn“ (Anhang). `strecke.mjs` baut Trichter auch auf Säulen | Wunsch vom Owner |
| 2026-12-27 | 0.44 | Neue Regel R12 (Ziel mit der Hand erreichbar). Auslauf von `bahn-11` und `bahn-13` verlegt, `bahn-14` neu entworfen | Rückmeldung vom Owner: an die Murmel im Ziel von „Blau und Rot“ kam man schlecht heran |
| 2026-12-27 | 0.43 | Schließen (X) rechts oben in jeder Bahn führt zur Übersicht, ersetzt das Kästchen-Symbol links | Wunsch vom Owner |
| 2026-12-27 | 0.42 | Fünf Entwürfe `bahn-10` bis `bahn-14` (Anhang) auf Säulen und mit Kreiseln. R7, R9 und R10 für Säulen erweitert, neue Regel R11, Feld `bridge`, Entwurfshilfe `strecke.mjs`. Kamera: Bahn passt bei jeder Drehung ins Bild, Zoom zwischen den Fingern, Doppeltipp auf neue Teile. Kontur trennt neue Steine. Zurück so breit wie das Teilebild | Rückmeldungen vom Owner beim Bauen: Unterbau zu langweilig, Steine schwer zu unterscheiden, große Bahnen passen nicht aufs Handy |
| 2026-12-27 | 0.41 | Entwurf von `bahn-09` „Doppelkreisel“ (Anhang), zweite Bahn der Stufe 4. Feld `view`, Animation bremst nach jedem Fall durch einen Trichter | Wunsch vom Owner: höher, zwei Trichter, Tunnel |
| 2026-12-27 | 0.40 | Neue Regel R10: große Steine statt mehrerer kleiner. Unterbau von Bahn 1, 2, 3, 6, 7 und 8 vereinfacht (12 Teile, 8 Schritte weniger), Weg der Murmel unverändert. Untergrenze Stufe 3 jetzt 36 Teile. Feld `removed` | Hinweis vom Owner beim Bauen |
| 2026-12-27 | 0.39 | Letzte Seite aufgeräumt: Zähler für 10 Läufe entfernt, Knopf „Zur Übersicht“ ergänzt. Den Realtest (D20) zählt die Familie selbst | Wunsch vom Owner |
| 2026-12-27 | 0.38 | `bahn-06`: Geraden statt Endstücke in der Mitte, die Murmeln knallen zusammen, neues Feld `crash`. Filter zeigen nur noch Werte mit Treffern | Idee der Familie beim Bauen, Wunsch vom Owner |
| 2026-12-27 | 0.37 | Startbildschirm mit 3D-Modellen, Filtern und Gebaut-Markierung (D24, Abschnitt 7, `tags`), Stufe 4 (D23, R8, AC3) und Entwurf von `bahn-08` „Zwillingstrichter“ (Anhang) | Wunsch vom Owner |
| 2026-12-27 | 0.36 | Entwurf von `bahn-07` „Tunnelfahrt“ (Anhang), zweite Bahn der Stufe 3 | Wunsch vom Owner |
| 2026-12-27 | 0.35 | Entwurf von `bahn-06` „Wettrennen“ (Anhang), erste Bahn der Stufe 3. Neues Feld `race` für gleichzeitige Murmeln, `brick-2x3` eingeführt | Wunsch vom Owner |
| 2026-12-27 | 0.34 | Bahnen mit mehreren Wegen (`routes`), R5 um die Kreuzung ergänzt, Entwurf von `bahn-05` „Kreuz und quer“ (Anhang). Freie Bögen im 3D-Bild unten rund wie die echten Teile | Wunsch und Rückmeldung vom Owner |
| 2026-12-27 | 0.33 | Neuer Screen „Vorschau“ vor dem Sammeln, Sammeln ohne 3D-Modell | Rückmeldung vom Owner: Platz wird mit mehr Teilen eng |
| 2026-12-27 | 0.32 | `bahn-04`: Turm unter dem Trichter aus schmalen Steinen, `brick-1x2` und `brick-1x3` eingeführt | Wunsch vom Owner |
| 2026-12-27 | 0.31 | F9 beantwortet, R5 um den Fall durch den Trichter ergänzt, Entwurf von `bahn-04` „Trichterturm“ (Anhang) | Trichtertest vom Owner: klappt |
| 2026-12-27 | 0.30 | `bahn-03` „Drei Wenden“ freigegeben (`approved`) | Realtest vom Owner: 10 von 10 Läufen im Ziel |
| 2026-12-27 | 0.29 | Entwurf von `bahn-03` „Drei Wenden“ ergänzt (Anhang), erste Bahn der Stufe 2. Die dritte Bahn der Stufe 1 folgt später | Owner: als Nächstes eine Stufe komplexer |
| 2026-12-27 | 0.28 | `bahn-02` „Blaue Wende“ freigegeben (`approved`) | Realtest vom Owner: 10 von 10 Läufen im Ziel |
| 2026-12-27 | 0.27 | Entwurf von `bahn-02` „Blaue Wende“ ergänzt (Anhang), Feld `note` in 6.3 | Auftrag vom Owner |
| 2026-12-27 | 0.26 | `bahn-01` „Gelbe Wende“ freigegeben (`approved`) | Realtest vom Owner: 10 von 10 Läufen im Ziel |
| 2026-12-27 | 0.25 | Entwurf von `bahn-01` „Gelbe Wende“ ergänzt (Anhang), Felder `name`, `spots`, `title` und `hint` in 6.3 | Auftrag vom Owner: erste richtige Bahn |
| 2026-12-27 | 0.24 | Hervorhebung neuer Teile als weiße Kontur statt dunkler Kanten | Rückmeldung vom Owner zur Testbahn |
| 2026-12-27 | 0.23 | Drehende Teilebilder und Murmel mit vereinfachter Physik (Abschnitt 9) | Rückmeldung vom Owner zur Testbahn |
| 2026-12-27 | 0.22 | Regel R9 (kein Noppenzählen), Testbahn beginnt mit dem langen Stein | Rückmeldung vom Owner: Schritt 1 war zu schwer |
| 2026-12-27 | 0.21 | F1 und F2 beantwortet, Beispielteil auf echte Werte gesetzt, F9 und Testbahn ergänzt | Angaben und Trichtertest vom Owner |
| 2026-12-27 | 0.20 | Größe der Murmel ergänzt | Fotos vom Owner |
| 2026-12-27 | 0.19 | `track-cross` fertig erfasst | Bestätigung vom Owner |
| 2026-12-27 | 0.18 | `track-arc` fertig erfasst | Foto der Unterseite |
| 2026-12-27 | 0.17 | `turn-c` fertig erfasst | Owner: wie `turn-b`, nur spiegelverkehrt |
| 2026-12-27 | 0.16 | `track-cross`: Höhe erfasst, Rest vorläufig aus der Zeichnung | Angabe vom Owner, Foto fehlt noch |
| 2026-12-27 | 0.15 | `track-end` fertig erfasst | Fotos vom Owner |
| 2026-12-27 | 0.14 | `turn-b` fertig erfasst | Owner bestätigt: alle Fotos zeigen dasselbe Teil |
| 2026-12-27 | 0.13 | `funnel` erfasst, Auslauf noch zu prüfen | Fotos vom Owner |
| 2026-12-27 | 0.12 | `turn-a` fertig erfasst | Fotos der Unterseite |
| 2026-12-27 | 0.11 | `turn-b`: Höhen und Unterseite erfasst | Foto des umgedrehten Teils |
| 2026-12-27 | 0.10 | `turn-b` vorläufig erfasst, Höhen noch zu bestätigen | Fotos vom Owner |
| 2026-12-27 | 0.9 | `turn-a` erfasst, Unterseite offen | Fotos vom Owner |
| 2026-12-27 | 0.8 | `track-arc` erfasst, Unterseite offen | Fotos vom Owner |
| 2026-12-27 | 0.7 | `track-ramp` fertig erfasst | Fotos vom Owner |
| 2026-12-27 | 0.6 | `track-straight` fertig erfasst | Fotos vom Owner |
| 2026-12-27 | 0.5 | D22 ergänzt, `track-curve` fertig erfasst, Fotoliste gekürzt | Hinweis des Owners: Rinnen passen alle zusammen |
| 2026-12-27 | 0.4 | Erfassungsstand ergänzt, `track-curve` weitgehend erfasst, Fotoliste vereinfacht | Erste Fotos vom Owner |
| 2026-12-27 | 0.3 | D9, F1 und Anhang: Noppen und Plattenhöhen statt mm | Einfacher zu erfassen, passt zum Raster |
| 2026-12-26 | 0.2 | D17 bis D19 und lokale Daten bestätigt, D20 und D21 ergänzt, F8 eingegrenzt | Freigabe der Annahmen durch den Owner |
| 2026-12-26 | 0.1 | Erster Entwurf | Ergebnis aus vier Fragerunden |

## Anhang: Testbahn (10 Teile, noch nicht real getestet)

Position ist die linke obere Ecke in Noppen, von oben gesehen. Ebene 0 ist die Bauplatte, jede Ebene ist einen Stein hoch.

| Schritt | Teil | Position (x, y) | Ebene | Ausrichtung |
|---|---|---|---|---|
| 1 | Stein 2x4 | (2, 0) | 0 | längs in x |
| 2 | 2 Steine 2x2 | (0, 0) und (6, 0) | 0 | – |
| 3 | Stein 2x2 | (0, 0) | 1 | – |
| 4 | Rampe | (6, 2) | 0 | hohe Seite bei y = 2 |
| 5 | Rampe | (2, 0) | 1 | hohe Seite bei x = 2 |
| 6 | Kurve | (6, 0) | 1 | offen nach links und unten |
| 7 | Endstück als Start | (0, 0) | 2 | offen nach rechts |
| 8 | Gerade | (6, 6) | 0 | längs in y |
| 9 | Endstück als Ziel | (6, 8) | 0 | offen nach oben (y = 8) |

## Anhang: Bahn 1 „Gelbe Wende“ (Stufe 1, 16 Teile, freigegeben, Realtest am 2026-12-27: 10 von 10, danach nur Unterbau vereinfacht)

Startturm, Rampe, flache Wendekurve, Rampe zurück, Kurve nach vorn, Rampe, Ziel. Daten in `bahnen/bahn-01.json`, dort gilt im Zweifel der Stand. `node bahnen/bauen.mjs` prüft R1 bis R12 und erzeugt die Anleitung in `bahnen/fertig/`. Das ist ein Vorgriff auf S1 und S2 für den Realtest, noch nicht die App.

| Schritt | Teil | Position (x, y, z) | Drehung |
|---|---|---|---|
| 1 | Stein 2x4 | (12, 10, 0) | 0° |
| 2 | Stein 2x2 | (10, 10, 0) | 0° |
| 3 | Stein 2x4 | (16, 10, 0) | 90° |
| 4 | Stein 2x4 | (14, 14, 0) | 0° |
| 5 | Stein 2x4 | (10, 14, 0) | 0° |
| 6 | 2x Stein 2x4 | (10, 10, 3) und (14, 10, 3) | 0° |
| 7 | Stein 2x4 | (16, 12, 3) | 90° |
| 8 | Stein 2x2 | (10, 10, 6) | 0° |
| 9 | Gelbe Wendekurve | (16, 10, 6) | 0° |
| 10 | Rampe | (12, 10, 6) | 0° |
| 11 | Rampe | (12, 14, 3) | 180° |
| 12 | Kurve | (10, 14, 3) | 270° |
| 13 | Rampe | (10, 16, 0) | 90° |
| 14 | Endstück | (10, 20, 0) | 270° |
| 15 | Endstück | (10, 10, 9) | 0° |

## Anhang: Bahn 2 „Blaue Wende“ (Stufe 1, 14 Teile, freigegeben, Realtest am 2026-12-27: 10 von 10, danach nur Unterbau vereinfacht)

Startturm, Rampe, Kurve nach vorn, Rampe, blaue Wendekurve mit Gefälle, Gerade, Ziel in der Mitte der Schleife. Neu gegenüber Bahn 1 sind `turn-b` und `track-straight`. Daten in `bahnen/bahn-02.json`, dort gilt im Zweifel der Stand.

| Schritt | Teil | Position (x, y, z) | Drehung |
|---|---|---|---|
| 1 | Stein 2x4 | (13, 11, 0) | 0° |
| 2 | 2x Stein 2x2 | (11, 11, 0) und (17, 11, 0) | 0° |
| 3 | Stein 2x4 | (17, 13, 0) | 90° |
| 4 | 2x Stein 2x4 | (11, 11, 3) und (15, 11, 3) | 0° |
| 5 | Stein 2x2 | (11, 11, 6) | 0° |
| 6 | Blaue Wendekurve | (13, 17, 0) | 90° |
| 7 | Rampe | (17, 13, 3) | 90° |
| 8 | Kurve | (17, 11, 6) | 0° |
| 9 | Rampe | (13, 11, 6) | 0° |
| 10 | Gerade | (13, 15, 0) | 90° |
| 11 | Endstück | (13, 13, 0) | 90° |
| 12 | Endstück | (11, 11, 9) | 0° |

## Anhang: Bahn 3 „Drei Wenden“ (Stufe 2, 26 Teile, freigegeben, Realtest am 2026-12-27: 10 von 10, danach nur Unterbau vereinfacht)

Serpentine: Startturm, Rampe, gelbe Wendekurve, Rampe, rote Wendekurve, 2 Geraden, blaue Wendekurve, Gerade, Ziel. Neu ist `turn-c`. Höhenunterschied insgesamt 4 Steine, bisher waren es 3. Daten in `bahnen/bahn-03.json`, dort gilt im Zweifel der Stand.

| Schritt | Teil | Position (x, y, z) | Drehung |
|---|---|---|---|
| 1 | Stein 2x4 | (11, 9, 0) | 0° |
| 2 | Stein 2x2 | (9, 9, 0) | 0° |
| 3 | Stein 2x4 | (15, 9, 0) | 90° |
| 4 | Stein 2x4 | (13, 13, 0) | 0° |
| 5 | Stein 2x4 | (9, 13, 0) | 0° |
| 6 | Stein 2x4 | (9, 15, 0) | 90° |
| 7 | Stein 2x4 | (11, 17, 0) | 0° |
| 8 | Blaue Wendekurve | (15, 17, 0) | 0° |
| 9 | Stein 2x4 | (9, 9, 3) | 0° |
| 10 | Stein 2x4 | (13, 9, 3) | 0° |
| 11 | Stein 2x4 | (15, 11, 3) | 90° |
| 12 | Stein 2x4 | (11, 13, 3) | 0° |
| 13 | Stein 2x2 | (9, 9, 6) | 0° |
| 14 | Stein 2x4 | (11, 9, 6) | 0° |
| 15 | Stein 2x4 | (15, 9, 6) | 90° |
| 16 | Stein 2x2 | (15, 13, 6) | 0° |
| 17 | Stein 2x2 | (9, 9, 9) | 0° |
| 18 | Gelbe Wendekurve | (15, 9, 9) | 0° |
| 19 | Rampe | (11, 9, 9) | 0° |
| 20 | Rampe | (11, 13, 6) | 180° |
| 21 | Rote Wendekurve | (6, 13, 3) | 180° |
| 22 | 2x Gerade | (11, 17, 3) und (13, 17, 3) | 0° |
| 23 | Gerade | (13, 21, 0) | 0° |
| 24 | Endstück | (11, 21, 0) | 0° |
| 25 | Endstück | (9, 9, 12) | 0° |

## Anhang: Bahn 4 „Trichterturm“ (Stufe 2, 27 Teile, Entwurf, noch nicht real getestet)

Startturm (5 Steine), Rampe, Trichter, Fall durch das Loch auf das obere Ende der zweiten Rampe, Kurve, Gerade, Ziel. Neu sind `funnel`, `brick-1x2` und `brick-1x3`. Der Trichter steht auf einem U aus schmalen Steinen im Verband. Dessen Rückwand verhindert, dass die Murmel nach dem Fall rückwärts rollt. Daten in `bahnen/bahn-04.json`, dort gilt im Zweifel der Stand.

| Schritt | Teil | Position (x, y, z) | Drehung |
|---|---|---|---|
| 1 | Stein 2x4 | (16, 11, 0) | 90° |
| 2 | Stein 2x2 | (16, 9, 0) | 0° |
| 3 | Stein 1x2 | (16, 15, 0) | 0° |
| 4 | Stein 1x3 | (14, 16, 0) | 0° |
| 5 | Stein 1x2 | (16, 17, 0) | 90° |
| 6 | Stein 1x3 | (14, 19, 0) | 0° |
| 7 | Rampe | (12, 17, 0) | 180° |
| 8 | Stein 2x4 | (16, 9, 3) | 90° |
| 9 | Stein 2x2 | (16, 13, 3) | 0° |
| 10 | Stein 1x3 | (16, 15, 3) | 90° |
| 11 | 2x Stein 1x2 | (14, 16, 3) und (14, 19, 3) | 0° |
| 12 | Stein 1x2 | (16, 18, 3) | 90° |
| 13 | Stein 2x2 | (16, 9, 6) | 0° |
| 14 | Stein 2x4 | (16, 11, 6) | 90° |
| 15 | 2x Stein 1x3 | (14, 16, 6) und (14, 19, 6) | 0° |
| 16 | Stein 1x2 | (16, 17, 6) | 90° |
| 17 | Stein 2x4 | (16, 9, 9) | 90° |
| 18 | Stein 2x2 | (16, 13, 9) | 0° |
| 19 | Stein 2x2 | (16, 9, 12) | 0° |
| 20 | Trichter | (12, 15, 9) | 0° |
| 21 | Rampe | (16, 11, 12) | 90° |
| 22 | Kurve | (10, 17, 0) | 270° |
| 23 | Gerade | (10, 19, 0) | 90° |
| 24 | Endstück | (10, 21, 0) | 270° |
| 25 | Endstück | (16, 9, 15) | 90° |

## Anhang: Bahn 5 „Kreuz und quer“ (Stufe 2, 28 Teile, Entwurf, noch nicht real getestet)

Eine Kreuzung auf dem Startturm ist der gemeinsame Start für zwei Wege: nach rechts oder nach vorne stupsen. Jeder Weg führt über Rampe, Gerade, großen Bogen, Kurve und Rampe in die Kreuzung in der Mitte und geradeaus in sein eigenes Ziel. Die Wege sind spiegelgleich. Neu sind `track-cross` und `track-arc`. Daten in `bahnen/bahn-05.json`, dort gilt im Zweifel der Stand.

| Schritt | Teil | Position (x, y, z) | Drehung |
|---|---|---|---|
| 1 | Stein 2x4 | (8, 9, 0) | 0° |
| 2 | Stein 2x2 | (10, 7, 0) | 0° |
| 3 | 2x Stein 2x4 | (12, 9, 0) und (10, 11, 0) | 0° und 90° |
| 4 | 2x Stein 2x4 | (16, 9, 0) und (10, 15, 0) | 0° und 90° |
| 5 | 2x Stein 2x4 | (20, 9, 0) und (10, 19, 0) | 90° und 0° |
| 6 | 2x Stein 2x2 | (20, 13, 0) und (14, 19, 0) | 0° |
| 7 | 2x Rampe | (16, 13, 0) und (14, 15, 0) | 180° und 270° |
| 8 | Kreuzung | (14, 13, 0) | 0° |
| 9 | 2x Endstück | (12, 13, 0) und (14, 11, 0) | 0° und 90° |
| 10 | Stein 2x4 | (10, 7, 3) | 90° |
| 11 | Stein 2x2 | (8, 9, 3) | 0° |
| 12 | Kreuzung | (10, 9, 6) | 0° |
| 13 | 2x Stein 2x2 | (10, 7, 6) und (8, 9, 6) | 0° |
| 14 | 2x Rampe | (12, 9, 3) und (10, 11, 3) | 0° und 90° |
| 15 | 2x Gerade | (16, 9, 3) und (10, 15, 3) | 0° und 90° |
| 16 | 2x Großer Bogen | (18, 9, 3) und (10, 17, 3) | 0° und 180° |
| 17 | 2x Kurve | (20, 13, 3) und (14, 19, 3) | 90° |

## Anhang: Bahn 6 „Wettrennen“ (Stufe 3, 41 Teile, Entwurf, noch nicht real getestet)

Zwei spiegelgleiche Strecken für zwei Murmeln. Beide starten nebeneinander auf dem Turm (4 Steine) und stoßen vorne in der Mitte auf zwei Geraden zusammen (Idee der Familie, statt zwei Endstücken). Rechts: Rampe, blaue, rote und gelbe Wendekurve, Rampe, Gerade. Links sind Blau und Rot vertauscht. Alle Bahnteile sind aus den Bahnen 1 bis 3 real erprobt. Neu ist, dass drei Wendekurven direkt aufeinander folgen. Daten in `bahnen/bahn-06.json`, dort gilt im Zweifel der Stand.

| Schritt | Teil | Position (x, y, z) | Drehung |
|---|---|---|---|
| 1 | Stein 2x4 | (13, 8, 0) | 0° |
| 2 | 2x Stein 2x4 | (17, 8, 0) und (9, 8, 0) | 0° |
| 3 | 2x Stein 2x3 | (21, 8, 0) und (7, 8, 0) | 90° |
| 4 | 2x Stein 2x3 | (21, 11, 0) und (7, 11, 0) | 90° |
| 5 | 2x Stein 2x2 | (19, 12, 0) und (9, 12, 0) | 0° |
| 6 | 2x Stein 2x4 | (19, 14, 0) und (9, 14, 0) | 90° |
| 7 | 2x Stein 2x2 | (21, 16, 0) und (7, 16, 0) | 0° |
| 8 | 2x Stein 2x4 | (21, 18, 0) und (7, 18, 0) | 90° |
| 9 | 2x Rampe | (17, 20, 0) und (9, 20, 0) | 180° und 0° |
| 10 | 2x Gerade | (15, 20, 0) und (13, 20, 0) | 0° |
| 11 | 2x Gelbe Wendekurve | (21, 16, 3) und (4, 16, 3) | 0° und 180° |
| 12 | 2x Stein 2x3 | (21, 8, 3) und (7, 8, 3) | 90° |
| 13 | 2x Stein 2x3 | (21, 11, 3) und (7, 11, 3) | 90° |
| 14 | 2x Stein 2x3 | (18, 8, 3) und (9, 8, 3) | 0° |
| 15 | 2x Stein 2x3 | (15, 8, 3) und (12, 8, 3) | 0° |
| 16 | Rote Wendekurve | (16, 12, 3) | 180° |
| 17 | Blaue Wendekurve | (9, 12, 3) | 0° |
| 18 | Stein 2x4 | (13, 8, 6) | 0° |
| 19 | 2x Stein 2x4 | (17, 8, 6) und (9, 8, 6) | 0° |
| 20 | Blaue Wendekurve | (21, 8, 6) | 0° |
| 21 | Rote Wendekurve | (4, 8, 6) | 180° |
| 22 | Stein 2x4 | (13, 8, 9) | 0° |
| 23 | 2x Rampe | (17, 8, 9) und (9, 8, 9) | 0° und 180° |
| 24 | 2x Endstück | (15, 8, 12) und (13, 8, 12) | 0° und 180° |

## Anhang: Bahn 7 „Tunnelfahrt“ (Stufe 3, 40 Teile, Entwurf, noch nicht real getestet)

Startturm (5 Steine), 2 Rampen über eine Brücke, rote Wendekurve, Rampe, großer Bogen, Tunnel unter der eigenen Brücke, Rampe, zwei große Bögen, Ziel vorne links. Zwischen Rinnenrand im Tunnel und Brücke ist 1 Stein Platz. Die Brücke (ein Stein 2x4) hält durch den Stein links darauf und die Rampe, die beide Seiten verbindet. Große Bögen statt enger Kurven, weil die Murmel hier in der Simulation schneller ist (14,3) als in den Bahnen 1 bis 3 (höchstens 11,8). Daten in `bahnen/bahn-07.json`, dort gilt im Zweifel der Stand.

| Schritt | Teil | Position (x, y, z) | Drehung |
|---|---|---|---|
| 1 | Stein 2x4 | (9, 12, 0) | 0° |
| 2 | Stein 2x4 | (7, 10, 0) | 90° |
| 3 | Stein 2x3 | (13, 11, 0) | 90° |
| 4 | Stein 2x4 | (15, 12, 0) | 0° |
| 5 | Stein 2x2 | (19, 12, 0) | 0° |
| 6 | Stein 2x3 | (13, 8, 0) | 90° |
| 7 | Stein 2x3 | (15, 8, 0) | 0° |
| 8 | Stein 2x3 | (18, 8, 0) | 0° |
| 9 | 2x Stein 2x3 | (21, 8, 0) und (21, 11, 0) | 90° |
| 10 | Rampe | (13, 14, 0) | 90° |
| 11 | Gerade | (13, 18, 0) | 90° |
| 12 | Großer Bogen | (11, 20, 0) | 90° |
| 13 | Gerade | (9, 22, 0) | 0° |
| 14 | Großer Bogen | (5, 20, 0) | 180° |
| 15 | Gerade | (5, 18, 0) | 90° |
| 16 | Gerade | (5, 16, 0) | 90° |
| 17 | Endstück | (5, 14, 0) | 90° |
| 18 | Gerade | (13, 12, 3) | 90° |
| 19 | Großer Bogen | (13, 8, 3) | 270° |
| 20 | Rampe | (17, 8, 3) | 180° |
| 21 | 2x Stein 2x3 | (21, 8, 3) und (21, 11, 3) | 90° |
| 22 | Rote Wendekurve | (21, 8, 6) | 0° |
| 23 | 2x Stein 2x4 | (7, 12, 3) und (17, 12, 3) | 0° |
| 24 | 2x Stein 2x2 | (11, 12, 3) und (15, 12, 3) | 0° |
| 25 | Stein 2x2 | (7, 10, 3) | 0° |
| 26 | Stein 2x4 | (7, 10, 6) | 90° |
| 27 | 2x Stein 2x4 | (9, 12, 6) und (15, 12, 6) | 0° |
| 28 | Stein 2x2 | (19, 12, 6) | 0° |
| 29 | Stein 2x4 | (11, 12, 9) | 0° |
| 30 | Stein 2x2 | (15, 12, 9) | 0° |
| 31 | Stein 2x4 | (7, 12, 9) | 0° |
| 32 | 2x Rampe | (17, 12, 9) und (13, 12, 12) | 0° |
| 33 | Stein 2x4 | (9, 12, 12) | 0° |
| 34 | Endstück | (11, 12, 15) | 0° |

## Anhang: Bahn 8 „Zwillingstrichter“ (Stufe 4, 67 Teile, Entwurf, noch nicht real getestet)

Zwei gleiche Bahnen, um 180 Grad gedreht, an einer gemeinsamen Mauer. Zwei Starts Rücken an Rücken auf dem 6 Steine hohen Turm, je eine Rampe, ein Trichter, eine Rampe darunter, eine rote Wendekurve, zwei Geraden und ein Ziel. Beide Murmeln rollen gleichzeitig. Fast jeder Schritt setzt dasselbe Teil an beiden Enden. Daten in `bahnen/bahn-08.json`, dort gilt im Zweifel der Stand.

| Schritt | Teil | Position (x, y, z) | Drehung |
|---|---|---|---|
| 1 | Stein 2x3 | (15, 16, 0) | 90° |
| 2 | Stein 2x3 | (15, 13, 0) | 270° |
| 3 | 2x Stein 2x3 | (15, 19, 0) und (15, 10, 0) | 90° und 270° |
| 4 | 2x Stein 1x3 | (15, 22, 0) und (16, 7, 0) | 90° und 270° |
| 5 | 2x Stein 1x2 | (13, 23, 0) und (17, 8, 0) | 0° und 180° |
| 6 | 2x Stein 1x2 | (15, 25, 0) und (16, 5, 0) | 90° und 270° |
| 7 | 2x Stein 1x2 | (13, 26, 0) und (17, 5, 0) | 0° und 180° |
| 8 | 2x Stein 2x4 | (11, 24, 0) und (17, 6, 0) | 0° und 180° |
| 9 | 2x Rote Wendekurve | (6, 24, 0) und (21, 2, 0) | 180° und 0° |
| 10 | 2x Gerade | (11, 28, 0) und (19, 2, 0) | 0° und 180° |
| 11 | 2x Gerade | (13, 28, 0) und (17, 2, 0) | 0° und 180° |
| 12 | 2x Endstück | (15, 28, 0) und (15, 2, 0) | 180° und 0° |
| 13 | 2x Rampe | (11, 24, 3) und (17, 6, 3) | 180° und 0° |
| 14 | Stein 2x4 | (15, 14, 3) | 90° |
| 15 | 2x Stein 2x4 | (15, 18, 3) und (15, 10, 3) | 90° und 270° |
| 16 | 2x Stein 1x2 | (15, 22, 3) und (15, 9, 3) | 0° und 180° |
| 17 | 2x Stein 1x3 | (13, 23, 3) und (16, 8, 3) | 0° und 180° |
| 18 | 2x Stein 1x2 | (15, 24, 3) und (16, 6, 3) | 90° und 270° |
| 19 | 2x Stein 1x3 | (13, 26, 3) und (16, 5, 3) | 0° und 180° |
| 20 | 2x Stein 2x3 | (15, 16, 6) und (15, 13, 6) | 90° und 270° |
| 21 | 2x Stein 2x3 | (15, 19, 6) und (15, 10, 6) | 90° und 270° |
| 22 | 2x Stein 1x3 | (15, 22, 6) und (16, 7, 6) | 90° und 270° |
| 23 | 2x Stein 1x2 | (13, 23, 6) und (17, 8, 6) | 0° und 180° |
| 24 | 2x Stein 1x2 | (15, 25, 6) und (16, 5, 6) | 90° und 270° |
| 25 | 2x Stein 1x2 | (13, 26, 6) und (17, 5, 6) | 0° und 180° |
| 26 | Stein 2x4 | (15, 14, 9) | 90° |
| 27 | 2x Stein 2x4 | (15, 18, 9) und (15, 10, 9) | 90° und 270° |
| 28 | 2x Stein 1x3 | (13, 23, 9) und (16, 8, 9) | 0° und 180° |
| 29 | 2x Stein 1x2 | (15, 24, 9) und (16, 6, 9) | 90° und 270° |
| 30 | 2x Stein 1x3 | (13, 26, 9) und (16, 5, 9) | 0° und 180° |
| 31 | 2x Stein 2x4 | (15, 16, 12) und (15, 12, 12) | 90° und 270° |
| 32 | 2x Stein 2x2 | (15, 20, 12) und (15, 10, 12) | 0° und 180° |
| 33 | 2x Trichter | (11, 22, 12) und (15, 4, 12) | 0° und 180° |
| 34 | Stein 2x4 | (15, 14, 15) | 90° |
| 35 | 2x Rampe | (15, 18, 15) und (15, 10, 15) | 90° und 270° |
| 36 | 2x Endstück | (15, 16, 18) und (15, 14, 18) | 90° und 270° |

## Anhang: Bahn 9 „Doppelkreisel“ (Stufe 4, 61 Teile, Entwurf, noch nicht real getestet)

Höchste Bahn bisher: Startturm 9 Steine, der Start liegt oben darauf. Rampe, oberer Trichter (Füße auf Höhe 7), Rampe direkt in den unteren Trichter (Füße auf Höhe 3), Rampe, großer Bogen, Tunnel unter dem Startturm, großer Bogen, Gerade, Ziel vorne rechts. Im Tunnel ist über dem Rinnenrand 1 Stein Platz. Der Turm ist 2 bis 4 Noppen breit, die Fugen sind von Reihe zu Reihe versetzt. Alle 12 Steine 2x4 und alle 12 Steine 2x3 des Sets werden gebraucht. Daten in `bahnen/bahn-09.json`, dort gilt im Zweifel der Stand.

| Schritt | Teil | Position (x, y, z) | Drehung |
|---|---|---|---|
| 1 | Stein 2x4 | (18, 13, 0) | 90° |
| 2 | Stein 2x4 | (16, 17, 0) | 0° |
| 3 | Stein 2x2 | (16, 19, 0) | 0° |
| 4 | Stein 2x2 | (16, 21, 0) | 0° |
| 5 | Gerade | (18, 11, 0) | 0° |
| 6 | Gerade | (16, 11, 0) | 0° |
| 7 | Gerade | (14, 11, 0) | 0° |
| 8 | Großer Bogen | (10, 11, 0) | 270° |
| 9 | Rampe | (10, 15, 0) | 270° |
| 10 | Stein 2x2 | (10, 19, 0) | 0° |
| 11 | Stein 2x2 | (10, 19, 3) | 0° |
| 12 | Stein 2x2 | (10, 19, 6) | 0° |
| 13 | 2x Stein 2x2 | (8, 17, 0) und (12, 17, 0) | 0° |
| 14 | 2x Stein 2x2 | (8, 17, 3) und (12, 17, 3) | 0° |
| 15 | 2x Stein 2x2 | (8, 17, 6) und (12, 17, 6) | 0° |
| 16 | Trichter | (8, 15, 9) | 90° |
| 17 | Großer Bogen | (20, 11, 0) | 0° |
| 18 | Gerade | (22, 15, 0) | 90° |
| 19 | Endstück | (22, 17, 0) | 270° |
| 20 | Stein 2x2 | (18, 9, 0) | 0° |
| 21 | Stein 2x2 | (18, 9, 3) | 0° |
| 22 | 2x Stein 2x3 | (18, 13, 3) und (18, 16, 3) | 90° |
| 23 | 2x Stein 2x3 | (16, 17, 3) und (16, 20, 3) | 90° |
| 24 | Stein 2x4 | (18, 9, 6) | 90° |
| 25 | Stein 2x4 | (18, 13, 6) | 90° |
| 26 | Stein 2x4 | (16, 17, 6) | 0° |
| 27 | Stein 2x4 | (16, 19, 6) | 90° |
| 28 | 2x Stein 2x3 | (16, 20, 9) und (16, 17, 9) | 90° |
| 29 | Stein 2x2 | (18, 17, 9) | 0° |
| 30 | 2x Stein 2x3 | (18, 14, 9) und (18, 11, 9) | 90° |
| 31 | Stein 2x4 | (16, 21, 12) | 0° |
| 32 | Stein 2x4 | (18, 17, 12) | 90° |
| 33 | Stein 2x2 | (16, 17, 12) | 0° |
| 34 | 2x Stein 2x2 | (18, 15, 12) und (18, 13, 12) | 0° |
| 35 | Stein 2x2 | (18, 11, 12) | 0° |
| 36 | Rampe | (14, 19, 12) | 180° |
| 37 | Stein 2x4 | (16, 17, 15) | 0° |
| 38 | Stein 2x4 | (18, 19, 15) | 90° |
| 39 | Stein 2x2 | (16, 21, 15) | 0° |
| 40 | 2x Stein 2x3 | (18, 14, 15) und (18, 11, 15) | 90° |
| 41 | Stein 2x4 | (16, 21, 18) | 0° |
| 42 | Stein 2x4 | (18, 17, 18) | 90° |
| 43 | Stein 2x2 | (16, 17, 18) | 0° |
| 44 | 2x Stein 2x2 | (18, 15, 18) und (18, 13, 18) | 0° |
| 45 | Stein 2x2 | (18, 11, 18) | 0° |
| 46 | Trichter | (14, 17, 21) | 0° |
| 47 | 2x Stein 2x3 | (18, 14, 21) und (18, 11, 21) | 90° |
| 48 | Stein 2x2 | (18, 11, 24) | 0° |
| 49 | Rampe | (18, 13, 24) | 90° |
| 50 | Endstück | (18, 11, 27) | 90° |

## Anhang: Bahn 10 „Kreiselturm“ (Stufe 2, 31 Teile, Entwurf, noch nicht real getestet)

Start auf 6 Steinen, Rampe, gelbe Wendekurve, Kreisel aus 5 blauen Wendekurven (2,5 Runden), Auslauf unter dem Kreisel hindurch. Entworfen mit `bahnen/bahnen-bauen.mjs`. Daten in `bahnen/bahn-10.json`, dort gilt im Zweifel der Stand.

| Schritt | Titel | Teile | Position des ersten Teils (x, y, z) | Drehung |
|---|---|---|---|---|
| 1 | Das Ziel | Endstück | (21, 11, 0) | 180° |
| 2 | Gerade | Gerade | (19, 11, 0) | 0° |
| 3 | Gerade | Gerade | (17, 11, 0) | 0° |
| 4 | Gerade | Gerade | (15, 11, 0) | 0° |
| 5 | Blaue Wendekurve | Blaue Wendekurve | (10, 11, 0) | 180° |
| 6 | Ebene 1, 1 von 2 | 2x Stein 2x4, Stein 2x3 | (15, 13, 0) | 90° |
| 7 | Ebene 1, 2 von 2 | Stein 2x4 | (7, 19, 0) | 0° |
| 8 | Ebene 2 | 2x Stein 2x2, 2x Stein 2x4, Blaue Wendekurve | (15, 17, 3) | 0° |
| 9 | Ebene 3 | 2x Stein 2x4, Stein 2x3, Blaue Wendekurve | (15, 17, 6) | 90° |
| 10 | Ebene 4 | 2x Stein 2x2, 2x Stein 2x4, Blaue Wendekurve | (15, 17, 9) | 0° |
| 11 | Ebene 5 | 2x Stein 2x4, Stein 2x3, Blaue Wendekurve | (15, 17, 12) | 90° |
| 12 | Ebene 6 | Stein 2x4, Rampe, Gelbe Wendekurve | (7, 19, 15) | 0° |
| 13 | Ebene 7 | Endstück | (9, 19, 18) | 0° |

## Anhang: Bahn 11 „Achterbahn“ (Stufe 2, 27 Teile, Entwurf 2, noch nicht real getestet)

Strecke auf Säulen mit einer roten Wendekurve und vier großen Bögen, die sich einmal selbst überquert, Ziel außen rechts. Entworfen mit `bahnen/bahnen-bauen.mjs`. Daten in `bahnen/bahn-11.json`, dort gilt im Zweifel der Stand.

| Schritt | Teil | Position (x, y, z) | Drehung |
|---|---|---|---|
| 1 | Endstück | (22, 13, 0) | 180° |
| 2 | Großer Bogen | (18, 13, 0) | 270° |
| 3 | Großer Bogen | (16, 17, 0) | 90° |
| 4 | Rampe | (12, 19, 0) | 0° |
| 5 | Stein 2x2 | (10, 19, 0) | 0° |
| 6 | Stein 2x2 | (8, 19, 0) | 0° |
| 7 | Stein 2x2 | (8, 17, 0) | 0° |
| 8 | Großer Bogen | (8, 17, 3) | 180° |
| 9 | Stein 2x2 | (8, 15, 0) | 0° |
| 10 | Gerade | (8, 15, 3) | 90° |
| 11 | Stein 2x2 | (8, 13, 0) | 0° |
| 12 | Stein 2x2 | (8, 11, 0) | 0° |
| 13 | Stein 2x4 | (10, 11, 0) | 0° |
| 14 | Großer Bogen | (8, 11, 3) | 270° |
| 15 | Rampe | (12, 11, 3) | 180° |
| 16 | 2x Stein 2x4 übereinander | (16, 11, 0) | 90° |
| 17 | Rote Wendekurve | (16, 11, 6) | 0° |
| 18 | 3x Stein 2x2 übereinander | (14, 15, 0) | 0° |
| 19 | Rampe | (12, 15, 9) | 0° |
| 20 | 4x Stein 2x2 übereinander | (10, 15, 0) | 0° |
| 21 | Endstück | (10, 15, 12) | 0° |

## Anhang: Bahn 12 „Brückenschlange“ (Stufe 3, 55 Teile, Entwurf 2, noch nicht real getestet)

Start auf 5 Steinen, eine rote Wendekurve, fünf große Bögen, vier Rampen, die Bahn läuft einmal unter sich selbst durch. Entworfen mit `bahnen/bahnen-bauen.mjs`. Daten in `bahnen/bahn-12.json`, dort gilt im Zweifel der Stand.

| Schritt | Titel | Teile | Position des ersten Teils (x, y, z) | Drehung |
|---|---|---|---|---|
| 1 | Das Ziel | Endstück | (5, 24, 0) | 270° |
| 2 | Großer Bogen | Großer Bogen | (5, 20, 0) | 270° |
| 3 | Großer Bogen | Großer Bogen | (9, 18, 0) | 90° |
| 4 | Rampe | Rampe | (11, 14, 0) | 90° |
| 5 | Ebene 1, 1 von 4 | 3x Stein 2x3, 2x Stein 2x4, Stein 2x2 | (13, 16, 0) | 0° |
| 6 | Ebene 1, 2 von 4 | Stein 2x3, Stein 1x2 | (8, 16, 0) | 0° |
| 7 | Ebene 1, 3 von 4 | Stein 2x2 | (11, 12, 0) | 0° |
| 8 | Ebene 1, 4 von 4 | 2x Stein 2x4, Stein 2x2 | (15, 6, 0) | 0° |
| 9 | Ebene 2, 1 von 2 | 2x Stein 2x3, 2x Stein 2x4, Stein 1x2, 2x Stein 2x2 | (19, 10, 3) | 0° |
| 10 | Ebene 2, 2 von 2 | Stein 2x2, 2x Stein 2x4, Stein 1x2, Stein 2x3, Rampe | (17, 6, 3) | 0° |
| 11 | Ebene 3, 1 von 2 | 2x Stein 2x4, Stein 1x2, 3x Stein 2x3 | (17, 10, 6) | 0° |
| 12 | Ebene 3, 2 von 2 | Stein 2x3, Stein 1x2, Rampe, Gerade, Großer Bogen | (8, 16, 6) | 0° |
| 13 | Ebene 4 | 4x Stein 2x2, Stein 1x2, 2x Stein 2x4, Stein 2x3, Rote Wendekurve | (19, 10, 9) | 0° |
| 14 | Ebene 5 | 2x Stein 2x2, Rampe, 2x Großer Bogen | (7, 16, 12) | 0° |
| 15 | Ebene 6 | Endstück | (9, 16, 15) | 0° |

## Anhang: Bahn 13 „Kreiselbrücke“ (Stufe 4, 62 Teile, Entwurf, noch nicht real getestet)

Start auf 7 Steinen, blauer Kreisel (3 Kurven), Brücke, roter Kreisel (2 Kurven). Ein großer Bogen führt die Murmel nach vorne ins frei liegende Ziel. Entworfen mit `bahnen/bahnen-bauen.mjs`. Daten in `bahnen/bahn-13.json`, dort gilt im Zweifel der Stand.

| Schritt | Titel | Teile | Position des ersten Teils (x, y, z) | Drehung |
|---|---|---|---|---|
| 1 | Das Ziel | Endstück | (13, 20, 0) | 270° |
| 2 | Gerade | Gerade | (13, 18, 0) | 90° |
| 3 | Großer Bogen | Großer Bogen | (13, 14, 0) | 270° |
| 4 | Gerade | Gerade | (17, 14, 0) | 0° |
| 5 | Gerade | Gerade | (19, 14, 0) | 0° |
| 6 | Rote Wendekurve | Rote Wendekurve | (21, 14, 0) | 0° |
| 7 | Ebene 1, 1 von 4 | Stein 2x4 | (19, 16, 0) | 90° |
| 8 | Ebene 1, 2 von 4 | Stein 2x2, Stein 2x4 | (21, 12, 0) | 0° |
| 9 | Ebene 1, 3 von 4 | 10x Stein 2x2 | (11, 14, 0) | 0° |
| 10 | Ebene 1, 4 von 4 | Stein 2x3 | (4, 18, 0) | 0° |
| 11 | Ebene 2, 1 von 2 | Stein 2x3, 3x Stein 2x2, 2x Stein 2x4 | (4, 18, 3) | 0° |
| 12 | Ebene 2, 2 von 2 | 2x Stein 2x4, 2x Stein 2x2, Rote Wendekurve | (11, 10, 3) | 0° |
| 13 | Ebene 3 | Stein 2x3, 4x Stein 2x2, 3x Stein 2x4, Rampe, Gelbe Wendekurve | (4, 18, 6) | 0° |
| 14 | Ebene 4 | Stein 2x3, 3x Stein 2x2, Stein 2x4, Blaue Wendekurve, 3x Gerade | (4, 18, 9) | 0° |
| 15 | Ebene 5 | Stein 2x3, Stein 2x2, Stein 2x4, Blaue Wendekurve | (4, 18, 12) | 0° |
| 16 | Ebene 6 | Stein 2x3, Stein 2x4, Stein 2x2, Blaue Wendekurve | (4, 18, 15) | 0° |
| 17 | Ebene 7 | Stein 2x3, Rampe, Gelbe Wendekurve | (4, 18, 18) | 0° |
| 18 | Ebene 8 | Endstück | (5, 18, 21) | 0° |

## Anhang: Bahn 14 „Kleine Schleife“ (Stufe 1, 18 Teile, Entwurf 2, noch nicht real getestet)

Drei Rampen, eine blaue Wendekurve und ein großer Bogen, am Ende ein Tunnel unter der ersten Rampe mit 2 Steinen Platz. Der erste Entwurf ist im Realtest gescheitert, die Kugel blieb im Tunnel hängen. Entworfen mit `bahnen/bahnen-bauen.mjs`. Daten in `bahnen/bahn-14.json`, dort gilt im Zweifel der Stand.

| Schritt | Teil | Position (x, y, z) | Drehung |
|---|---|---|---|
| 1 | Endstück | (10, 12, 0) | 90° |
| 2 | Gerade | (10, 14, 0) | 90° |
| 3 | Großer Bogen | (10, 16, 0) | 180° |
| 4 | Rampe | (14, 18, 0) | 180° |
| 5 | Stein 2x4 | (18, 16, 0) | 90° |
| 6 | Blaue Wendekurve | (18, 14, 3) | 0° |
| 7 | 2x Stein 2x2 übereinander | (16, 14, 0) | 0° |
| 8 | Rampe | (14, 14, 6) | 0° |
| 9 | 3x Stein 2x2 übereinander | (12, 14, 0) | 0° |
| 10 | Rampe | (10, 14, 9) | 0° |
| 11 | 4x Stein 2x2 übereinander | (8, 14, 0) | 0° |
| 12 | Endstück | (8, 14, 12) | 0° |

## Anhang: Bahn 15 „Riesenbahn“ (Stufe 4, 87 Teile, Entwurf, noch nicht real getestet)

Start auf 8 Steinen, Rampe, gelbe Wendekurve, Kreisel aus 3 blauen Wendekurven, Brücke auf 4 Steinen Höhe mit zwei großen Bögen, Trichter, Rampe, Bogen nach links, Ziel vorne links. Entworfen mit `bahnen/bahnen-bauen.mjs`. Daten in `bahnen/bahn-15.json`, dort gilt im Zweifel der Stand.

| Schritt | Titel | Teile | Position des ersten Teils (x, y, z) | Drehung |
|---|---|---|---|---|
| 1 | Das Ziel | Endstück | (7, 16, 0) | 0° |
| 2 | Gerade | Gerade | (9, 16, 0) | 0° |
| 3 | Gerade | Gerade | (11, 16, 0) | 0° |
| 4 | Großer Bogen | Großer Bogen | (13, 14, 0) | 90° |
| 5 | Gerade | Gerade | (15, 12, 0) | 90° |
| 6 | Rampe | Rampe | (15, 8, 0) | 90° |
| 7 | Ebene 1, 1 von 4 | 3x Stein 2x2 | (15, 6, 0) | 0° |
| 8 | Ebene 1, 2 von 4 | 4x Stein 2x2, 2x Stein 2x4, Stein 2x3 | (17, 16, 0) | 0° |
| 9 | Ebene 1, 3 von 4 | 6x Stein 2x2 | (19, 18, 0) | 0° |
| 10 | Ebene 1, 4 von 4 | Stein 2x3 | (12, 24, 0) | 0° |
| 11 | Ebene 2, 1 von 2 | Stein 2x3, 7x Stein 2x2 | (19, 10, 3) | 90° |
| 12 | Ebene 2, 2 von 2 | Stein 2x4, 6x Stein 2x2, Stein 2x3 | (19, 16, 3) | 90° |
| 13 | Ebene 3, 1 von 2 | Stein 2x3, 6x Stein 2x2, Stein 2x4 | (19, 10, 6) | 90° |
| 14 | Ebene 3, 2 von 2 | Stein 2x4, 5x Stein 2x2, Stein 2x3 | (17, 16, 6) | 90° |
| 15 | Ebene 4, 1 von 2 | Stein 2x3, 2x Stein 2x2, 3x Stein 2x4 | (19, 10, 9) | 90° |
| 16 | Ebene 4, 2 von 2 | Stein 2x4, 2x Stein 2x2, Stein 2x3, Trichter | (19, 20, 9) | 90° |
| 17 | Ebene 5, 1 von 2 | Stein 2x3, 3x Stein 2x2, Stein 2x4 | (12, 24, 12) | 0° |
| 18 | Ebene 5, 2 von 2 | Blaue Wendekurve, 2x Gerade, 2x Großer Bogen | (14, 16, 12) | 180° |
| 19 | Ebene 6 | Stein 2x3, Stein 2x4, Stein 2x2, Blaue Wendekurve | (12, 24, 15) | 0° |
| 20 | Ebene 7 | Stein 2x3, Stein 2x2, Stein 2x4, Blaue Wendekurve | (12, 24, 18) | 0° |
| 21 | Ebene 8 | Stein 2x3, Rampe, Gelbe Wendekurve | (12, 24, 21) | 0° |
| 22 | Ebene 9 | Endstück | (13, 24, 24) | 0° |

## Anhang: Bahn 16 „Vierkreuz“ (Stufe 5, 117 Teile, Entwurf, noch nicht real getestet)

Der Bau beginnt in der Ecke hinten rechts mit zwei langen Steinen am Rand, danach folgt das erste Ziel. Vier verschiedene Bahnen kreuzen sich in einem Feld aus vier Kreuzungen in der Mitte: blaue Wendekurven von links, Trichter von hinten, Schlängelbrücke von rechts, roter Kreisel von vorne. Zwei Ziele sind Endstücke, zwei sind Geraden mit Stopper, weil es nur 6 Endstücke gibt. In der Simulation kommen sich vier gleichzeitig gestartete Murmeln nie näher als 2,9 Noppen (Kugel 1,46). Entworfen mit `bahnen/bahnen-bauen.mjs`. Daten in `bahnen/bahn-16.json`, dort gilt im Zweifel der Stand.

| Schritt | Bereich | Teile | Position des ersten Teils (x, y, z) | Drehung |
|---|---|---|---|---|
| 1 | Anfang in der Ecke: Zwei Steine | 2x Stein 2x4 | (30, 0, 0) | 90° |
| 2 | Ziel 1 von 4: Das Ziel und der Weg dahin | Endstück, Großer Bogen, 4x Gerade | (30, 8, 0) | 90° |
| 3 | Kreuzungsfeld: Die erste Kreuzung | Kreuzung | (18, 12, 0) | 0° |
| 4 | Kreuzungsfeld: Zwei Geraden | 2x Gerade | (16, 12, 0) | 0° |
| 5 | Kreuzungsfeld: Zwei Kreuzungen | 2x Kreuzung | (14, 12, 0) | 0° |
| 6 | Kreuzungsfeld: Zwei Geraden | 2x Gerade | (14, 14, 0) | 90° |
| 7 | Kreuzungsfeld: Die letzte Kreuzung | Kreuzung | (14, 16, 0) | 0° |
| 8 | Ziel 2 von 4: Ein Stück Bahn | 4x Gerade, Großer Bogen, Endstück | (18, 18, 0) | 90° |
| 9 | Ziel 3 von 4: Ein Stück Bahn | 4x Gerade, Großer Bogen | (12, 16, 0) | 0° |
| 10 | Ziel 3 von 4: Stopper | 2x Stein 2x2 | (4, 22, 0) | 0° |
| 11 | Ziel 4 von 4: Ein Stück Bahn | 4x Gerade, 2x Großer Bogen | (14, 10, 0) | 90° |
| 12 | Ziel 4 von 4: Stopper | 2x Stein 2x2 | (24, 0, 0) | 0° |
| 13 | Bahn 1 von 4: Blaue Kurven: Ebene 1 | 2x Stein 2x4, 2x Stein 2x2, 2x Großer Bogen, 2x Gerade, Blaue Wendekurve | (10, 8, 0) | 0° |
| 14 | Bahn 1 von 4: Blaue Kurven: Ebene 2 | Stein 2x4, 2x Stein 2x2, Blaue Wendekurve | (12, 6, 3) | 90° |
| 15 | Bahn 1 von 4: Blaue Kurven: Ebene 3 | Stein 2x2, Rampe, Gelbe Wendekurve | (6, 8, 6) | 0° |
| 16 | Bahn 1 von 4: Blaue Kurven: Ebene 4 | Endstück | (6, 8, 9) | 0° |
| 17 | Bahn 2 von 4: Trichter: Ebene 1, 1 von 2 | Stein 2x3, 3x Stein 2x2, Rampe, Gerade, Großer Bogen | (27, 4, 0) | 0° |
| 18 | Bahn 2 von 4: Trichter: Ebene 1, 2 von 2 | Stein 2x3 | (27, 0, 0) | 0° |
| 19 | Bahn 2 von 4: Trichter: Ebene 2 | 2x Stein 2x3, 3x Stein 2x2 | (27, 4, 3) | 0° |
| 20 | Bahn 2 von 4: Trichter: Ebene 3 | 2x Stein 2x3, 3x Stein 2x2 | (27, 4, 6) | 0° |
| 21 | Bahn 2 von 4: Trichter: Ebene 4 | 2x Stein 2x3, Trichter | (27, 4, 9) | 0° |
| 22 | Bahn 2 von 4: Trichter: Ebene 5 | Stein 2x3, Rampe | (27, 0, 12) | 0° |
| 23 | Bahn 2 von 4: Trichter: Ebene 6 | Endstück | (28, 0, 15) | 90° |
| 24 | Bahn 3 von 4: Schlängelbrücke: Ebene 1, 1 von 2 | 2x Stein 2x4, 3x Stein 2x2, Rampe, Gerade | (22, 22, 0) | 90° |
| 25 | Bahn 3 von 4: Schlängelbrücke: Ebene 1, 2 von 2 | Stein 2x2 | (30, 26, 0) | 0° |
| 26 | Bahn 3 von 4: Schlängelbrücke: Ebene 2 | Stein 2x4, 4x Stein 2x2, Rote Wendekurve | (24, 26, 3) | 0° |
| 27 | Bahn 3 von 4: Schlängelbrücke: Ebene 3 | Stein 2x2, Rampe, 2x Großer Bogen | (30, 26, 6) | 0° |
| 28 | Bahn 3 von 4: Schlängelbrücke: Ebene 4 | Endstück | (30, 26, 9) | 180° |
| 29 | Bahn 4 von 4: Roter Kreisel: Ebene 1, 1 von 2 | 2x Stein 2x4, Stein 2x2, Rote Wendekurve, 3x Gerade | (6, 22, 0) | 90° |
| 30 | Bahn 4 von 4: Roter Kreisel: Ebene 1, 2 von 2 | Stein 2x2 | (6, 28, 0) | 0° |
| 31 | Bahn 4 von 4: Roter Kreisel: Ebene 2 | Stein 2x4, 2x Stein 2x2, Rote Wendekurve | (6, 22, 3) | 90° |
| 32 | Bahn 4 von 4: Roter Kreisel: Ebene 3 | Stein 2x4, 2x Stein 2x2, Rote Wendekurve | (6, 22, 6) | 0° |
| 33 | Bahn 4 von 4: Roter Kreisel: Ebene 4 | Stein 2x2, Rampe, Gelbe Wendekurve | (6, 28, 9) | 0° |
| 34 | Bahn 4 von 4: Roter Kreisel: Ebene 5 | Endstück | (6, 28, 12) | 270° |

## Anhang: Bahn 17 „Hochhaus“ (Stufe 5, 135 Teile, Entwurf, noch nicht real getestet)

Grundfläche 16x12 Noppen, mittig auf der Platte, die genaue Stelle ist egal. Der Start liegt auf der 18. Steinlage. Weg: Rampe, gelbe Wendekurve, blauer Kreisel (5 Kurven), Gerade, Rampe, großer Bogen, Trichter, Durchfahrt unter dem blauen Kreisel, gelbe Wendekurve, roter Kreisel (5 Kurven), Rampe, Gerade, Ziel vorne rechts. Beide Kreisel stehen übereinander. Lange Steine und Steine 2x3 verzahnen die Säulen, alle 78 Steine 2x2, 12 Steine 2x4 und 12 Steine 2x3 des Sets sind verbaut. Kleine Kurven (`track-curve`) scheiden aus, weil die Murmel dort in der Simulation zu schnell wird. Entworfen mit `haus` in `bahnen/strecke.mjs`. Daten in `bahnen/bahn-17.json`, dort gilt im Zweifel der Stand.

| Schritt | Bereich | Teile | Position des ersten Teils (x, y, z) | Drehung |
|---|---|---|---|---|
| 1 | Erdgeschoss: Ebene 1, 1 von 2 | 7x Stein 2x2, 2x Stein 2x4 | (22, 10, 0) | 0° |
| 2 | Erdgeschoss: Ebene 1, 2 von 2 | 2x Stein 1x2, 3x Stein 2x2, Rampe, Gerade, Endstück | (10, 11, 0) | 0° |
| 3 | Erdgeschoss: Ebene 2, 1 von 2 | 3x Stein 2x2, 2x Stein 2x3, Stein 1x2 | (12, 12, 3) | 0° |
| 4 | Erdgeschoss: Ebene 2, 2 von 2 | 5x Stein 2x2, Rote Wendekurve | (16, 14, 3) | 0° |
| 5 | Erdgeschoss: Ebene 3 | 6x Stein 2x2, Stein 1x2, Stein 2x4, Rote Wendekurve | (12, 12, 6) | 0° |
| 6 | Erdgeschoss: Ebene 4 | 7x Stein 2x2, Stein 2x4, Stein 1x2, Rote Wendekurve | (12, 12, 9) | 0° |
| 7 | Erdgeschoss: Ebene 5 | 6x Stein 2x2, Stein 1x2, 2x Stein 2x3, Rote Wendekurve | (8, 16, 12) | 0° |
| 8 | Erdgeschoss: Ebene 6 | 5x Stein 2x2, Stein 1x2, 2x Stein 2x4, Rote Wendekurve | (16, 14, 15) | 0° |
| 9 | 1. Stock: Ebene 7, 1 von 2 | 2x Stein 2x2, Stein 2x4, Stein 1x2, Stein 2x3 | (16, 10, 18) | 0° |
| 10 | 1. Stock: Ebene 7, 2 von 2 | 2x Stein 2x2, Gelbe Wendekurve, Gerade, Rampe | (8, 16, 18) | 0° |
| 11 | 1. Stock: Ebene 8 | Stein 1x2, 6x Stein 2x2, 2x Stein 2x3 | (10, 11, 21) | 0° |
| 12 | 1. Stock: Ebene 9 | Stein 1x2, 6x Stein 2x2, 2x Stein 2x3 | (10, 11, 24) | 0° |
| 13 | 1. Stock: Ebene 10 | 7x Stein 2x2, Stein 2x4, Trichter | (8, 16, 27) | 0° |
| 14 | 1. Stock: Ebene 11 | Stein 2x2, Stein 2x3, 2x Stein 2x4, Rampe, Großer Bogen | (16, 14, 30) | 0° |
| 15 | 2. Stock: Ebene 12 | Stein 2x3, 3x Stein 2x2, Blaue Wendekurve, Gerade | (16, 14, 33) | 90° |
| 16 | 2. Stock: Ebene 13 | 2x Stein 2x2, Stein 2x4, Blaue Wendekurve | (16, 10, 36) | 0° |
| 17 | 2. Stock: Ebene 14 | 2x Stein 2x2, Stein 2x3, Blaue Wendekurve | (22, 10, 39) | 0° |
| 18 | 2. Stock: Ebene 15 | 3x Stein 2x2, Blaue Wendekurve | (22, 10, 42) | 0° |
| 19 | 2. Stock: Ebene 16 | Stein 2x2, Stein 2x4, Blaue Wendekurve | (16, 10, 45) | 0° |
| 20 | Dachgeschoss: Ebene 17 | Stein 2x2, Rampe, Gelbe Wendekurve | (22, 10, 48) | 0° |
| 21 | Dachgeschoss: Ebene 18 | Endstück | (22, 10, 51) | 180° |

## Anhang: Bahn 18 „Duell der Türme“ (Stufe 5, 137 Teile, Entwurf, noch nicht real getestet)

Beide Starts liegen auf der 9. Steinlage. Blauer Turm: Rampe, Trichter, gelbe Wendekurve, zwei blaue Wendekurven. Roter Turm: Rampe, gelbe Wendekurve, zwei rote Wendekurven, Trichter. Beide Bahnen kreuzen sich am Boden und treffen sich vorne in der Mitte frontal. In der Simulation kommen sie mit 0,1 s Abstand an, vorher sind sie nie näher als 4,6 Noppen beieinander (Kugel 1,46). 64 Steine 2x2 und alle 12 Steine 2x4 und 2x3 des Sets sind verbaut. Entworfen mit `duell` in `bahnen/strecke.mjs`. Daten in `bahnen/bahn-18.json`, dort gilt im Zweifel der Stand.

| Schritt | Bereich | Teile | Position des ersten Teils (x, y, z) | Drehung |
|---|---|---|---|---|
| 1 | Die Mitte: Eine Gerade | Gerade | (16, 30, 0) | 0° |
| 2 | Die Mitte: Ein Stück Bahn | 4x Gerade, 2x Großer Bogen | (14, 30, 0) | 0° |
| 3 | Die Mitte: Die Kreuzung | Kreuzung | (16, 18, 0) | 0° |
| 4 | Die Mitte: Ein Stück Bahn | 3x Großer Bogen, Gerade | (10, 28, 0) | 180° |
| 5 | Blauer Turm: Ebene 1, 1 von 4 | 2x Stein 2x4, 4x Stein 2x2 | (8, 18, 0) | 90° |
| 6 | Blauer Turm: Ebene 1, 2 von 4 | 2x Stein 1x2, Stein 2x2, Rampe, Gerade | (10, 16, 0) | 0° |
| 7 | Blauer Turm: Ebene 1, 3 von 4 | Stein 2x2 | (12, 10, 0) | 0° |
| 8 | Blauer Turm: Ebene 1, 4 von 4 | Stein 2x3 | (12, 6, 0) | 0° |
| 9 | Roter Turm: Ebene 1, 1 von 4 | Stein 2x3 | (20, 16, 0) | 0° |
| 10 | Roter Turm: Ebene 1, 2 von 4 | 2x Stein 1x2, Stein 2x2, Rampe | (18, 14, 0) | 90° |
| 11 | Roter Turm: Ebene 1, 3 von 4 | 8x Stein 2x2 | (24, 16, 0) | 0° |
| 12 | Roter Turm: Ebene 1, 4 von 4 | Stein 2x2 | (20, 12, 0) | 0° |
| 13 | Blauer Turm: Ebene 2, 1 von 2 | 2x Stein 1x2, Stein 2x4, 2x Stein 2x2 | (10, 13, 3) | 0° |
| 14 | Blauer Turm: Ebene 2, 2 von 2 | Stein 2x2, Stein 2x4, Stein 2x3, Gerade, Blaue Wendekurve | (12, 10, 3) | 0° |
| 15 | Roter Turm: Ebene 2, 1 von 2 | 2x Stein 1x2, 4x Stein 2x2, Stein 2x3 | (18, 14, 3) | 90° |
| 16 | Roter Turm: Ebene 2, 2 von 2 | 6x Stein 2x2 | (26, 16, 3) | 0° |
| 17 | Blauer Turm: Ebene 3 | 2x Stein 1x2, 3x Stein 2x2, Stein 2x4, Stein 2x3, Blaue Wendekurve | (10, 13, 6) | 0° |
| 18 | Roter Turm: Ebene 3, 1 von 2 | 2x Stein 1x2, 4x Stein 2x2, Stein 2x3 | (18, 14, 6) | 90° |
| 19 | Roter Turm: Ebene 3, 2 von 2 | 6x Stein 2x2 | (26, 16, 6) | 0° |
| 20 | Blauer Turm: Ebene 4 | 2x Stein 1x2, 2x Stein 2x2, Stein 2x3, Rampe, Gelbe Wendekurve | (10, 13, 9) | 0° |
| 21 | Roter Turm: Ebene 4 | Stein 2x3, 2x Stein 2x4, 5x Stein 2x2, Trichter | (20, 16, 9) | 0° |
| 22 | Blauer Turm: Ebene 5 | 2x Stein 1x2, 2x Stein 2x2, Stein 2x3 | (10, 13, 12) | 0° |
| 23 | Roter Turm: Ebene 5 | 2x Stein 2x4, 5x Stein 2x2, Rampe | (24, 16, 12) | 90° |
| 24 | Blauer Turm: Ebene 6 | 2x Stein 1x2, 2x Stein 2x2, Stein 2x3 | (10, 13, 15) | 0° |
| 25 | Roter Turm: Ebene 6 | 2x Stein 2x4, 2x Stein 2x2, Gerade, Rote Wendekurve | (24, 18, 15) | 90° |
| 26 | Blauer Turm: Ebene 7 | Stein 2x3, Stein 2x2, Trichter | (12, 6, 18) | 0° |
| 27 | Roter Turm: Ebene 7 | Stein 2x4, 2x Stein 2x2, Rote Wendekurve | (24, 12, 18) | 0° |
| 28 | Blauer Turm: Ebene 8 | Stein 2x3, Rampe | (12, 6, 21) | 0° |
| 29 | Roter Turm: Ebene 8 | Stein 2x2, Rampe, Gelbe Wendekurve | (20, 12, 21) | 0° |
| 30 | Blauer Turm: Ebene 9 | Endstück | (12, 6, 24) | 90° |
| 31 | Roter Turm: Ebene 9 | Endstück | (20, 12, 24) | 0° |

## Anhang: Bahn 19 „Murmelschloss“ (Stufe 6, 420 Teile, Entwurf 2, noch nicht real getestet)

Ein Weg aus Steinen führt aus der Ecke vorne links zum Schlossturm in der Mitte (6 Steine hoch, Ringe aus langen Steinen im Verband). Oben liegen vier Kreuzungen. Vier Türme mit Start auf Lage 7, 7, 8 und 11 speisen das Feld, jede Bahn läuft gegenüber durch einen Trichter zum Boden. Der Kreiselturm hat zwei gelbe und vier rote Wendekurven. Alle Säulen sind eine Mauer im Verband (R15), nur der Fuß des Trichters vorne links steht für sich. Entworfen mit `schloss` in `bahnen/strecke.mjs`, Suche in `entwurf-stufe6/`. Daten in `bahnen/bahn-19.json`, dort gilt im Zweifel der Stand.

| Schritt | Bereich | Teile | Position des ersten Teils (x, y, z) | Drehung |
|---|---|---|---|---|
| 1 | Der Schlossweg: Vier Wegsteine | 3x Stein 2x4, Stein 2x3 | (0, 28, 0) | 90° |
| 2 | Der Schlossweg: Fünf Wegsteine | 3x Stein 2x4, Stein 2x3, Stein 2x2 | (2, 19, 0) | 0° |
| 3 | Das Schloss: Ebene 1, 1 von 8 | 3x Stein 2x2, 2x Stein 2x4 | (3, 13, 0) | 0° |
| 4 | Das Schloss: Ebene 1, 2 von 8 | 3x Stein 2x2, 7x Stein 2x4 | (13, 5, 0) | 0° |
| 5 | Das Schloss: Ebene 1, 3 von 8 | 3x Stein 2x2, 6x Stein 2x4 | (13, 15, 0) | 0° |
| 6 | Das Schloss: Ebene 1, 4 von 8 | 10x Stein 2x4 | (29, 15, 0) | 90° |
| 7 | Das Schloss: Ebene 1, 5 von 8 | 4x Stein 2x4, 2x Stein 2x2 | (1, 1, 0) | 0° |
| 8 | Das Schloss: Ebene 1, 6 von 8 | 5x Stein 2x2, 5x Stein 2x4 | (29, 3, 0) | 0° |
| 9 | Das Schloss: Ebene 1, 7 von 8 | 5x Stein 2x4, 2x Stein 2x2 | (17, 19, 0) | 90° |
| 10 | Das Schloss: Ebene 1, 8 von 8 | 3x Stein 2x4, Stein 2x2 | (23, 23, 0) | 0° |
| 11 | Das Schloss: Ebene 2, 1 von 7 | 3x Stein 2x2, Stein 2x4 | (3, 17, 3) | 0° |
| 12 | Das Schloss: Ebene 2, 2 von 7 | 7x Stein 2x4, 3x Stein 2x2 | (21, 19, 3) | 90° |
| 13 | Das Schloss: Ebene 2, 3 von 7 | 3x Stein 2x2, 5x Stein 2x4 | (9, 11, 3) | 0° |
| 14 | Das Schloss: Ebene 2, 4 von 7 | 3x Stein 2x2, 7x Stein 2x4 | (3, 29, 3) | 0° |
| 15 | Das Schloss: Ebene 2, 5 von 7 | 4x Stein 2x2, 6x Stein 2x4 | (27, 5, 3) | 0° |
| 16 | Das Schloss: Ebene 2, 6 von 7 | 2x Stein 2x2, 6x Stein 2x4 | (29, 17, 3) | 0° |
| 17 | Das Schloss: Ebene 2, 7 von 7 | 3x Stein 2x4, 4x Stein 2x2 | (1, 1, 3) | 0° |
| 18 | Das Schloss: Ebene 3, 1 von 6 | 3x Stein 2x4, 6x Stein 2x2 | (9, 3, 6) | 0° |
| 19 | Das Schloss: Ebene 3, 2 von 6 | 6x Stein 2x2, 4x Stein 2x4 | (15, 7, 6) | 0° |
| 20 | Das Schloss: Ebene 3, 3 von 6 | 4x Stein 2x2, 5x Stein 2x4 | (19, 9, 6) | 0° |
| 21 | Das Schloss: Ebene 3, 4 von 6 | 4x Stein 2x2, 6x Stein 2x4 | (17, 25, 6) | 0° |
| 22 | Das Schloss: Ebene 3, 5 von 6 | 7x Stein 2x4, 3x Stein 2x2 | (21, 19, 6) | 90° |
| 23 | Das Schloss: Ebene 3, 6 von 6 | 4x Stein 2x2, 4x Stein 2x4 | (7, 17, 6) | 0° |
| 24 | Das Schloss: Ebene 4, 1 von 6 | 5x Stein 2x2, 5x Stein 2x4 | (3, 29, 9) | 0° |
| 25 | Das Schloss: Ebene 4, 2 von 6 | 4x Stein 2x2, 6x Stein 2x4 | (15, 23, 9) | 0° |
| 26 | Das Schloss: Ebene 4, 3 von 6 | 6x Stein 2x2, 4x Stein 2x4 | (13, 15, 9) | 0° |
| 27 | Das Schloss: Ebene 4, 4 von 6 | 7x Stein 2x4, 3x Stein 2x2 | (27, 5, 9) | 90° |
| 28 | Das Schloss: Ebene 4, 5 von 6 | Stein 2x2, 6x Stein 2x4 | (23, 27, 9) | 0° |
| 29 | Das Schloss: Ebene 4, 6 von 6 | 3x Stein 2x4, 4x Stein 2x2 | (1, 1, 9) | 0° |
| 30 | Das Schloss: Ebene 5, 1 von 6 | 3x Stein 2x4, 4x Stein 2x2 | (9, 3, 12) | 0° |
| 31 | Das Schloss: Ebene 5, 2 von 6 | 5x Stein 2x2, 5x Stein 2x4 | (11, 13, 12) | 0° |
| 32 | Das Schloss: Ebene 5, 3 von 6 | 4x Stein 2x2, 6x Stein 2x4 | (19, 9, 12) | 0° |
| 33 | Das Schloss: Ebene 5, 4 von 6 | 4x Stein 2x4, 5x Stein 2x2 | (21, 19, 12) | 90° |
| 34 | Das Schloss: Ebene 5, 5 von 6 | 5x Stein 2x4, Stein 2x2 | (11, 21, 12) | 0° |
| 35 | Das Schloss: Ebene 5, 6 von 6 | 2x Stein 2x2, 5x Stein 2x4 | (29, 17, 12) | 0° |
| 36 | Das Schloss: Ebene 6, 1 von 5 | 5x Stein 2x4, 2x Stein 2x2 | (1, 1, 15) | 0° |
| 37 | Das Schloss: Ebene 6, 2 von 5 | 5x Stein 2x2, 5x Stein 2x4 | (11, 17, 15) | 0° |
| 38 | Das Schloss: Ebene 6, 3 von 5 | 7x Stein 2x4, 3x Stein 2x2 | (21, 19, 15) | 90° |
| 39 | Das Schloss: Ebene 6, 4 von 5 | 7x Stein 2x4, 2x Stein 2x2 | (23, 5, 15) | 90° |
| 40 | Das Schloss: Ebene 6, 5 von 5 | Stein 2x2, 3x Stein 2x4 | (3, 29, 15) | 0° |
| 41 | Das Schloss: Ebene 7, 1 von 2 | 3x Stein 2x4, 2x Stein 2x2 | (9, 3, 18) | 0° |
| 42 | Das Schloss: Ebene 7, 2 von 2 | Stein 2x2, 6x Stein 2x4 | (29, 17, 18) | 0° |
| 43 | Das Schloss: Ebene 8 | 2x Stein 2x2, 4x Stein 2x4 | (25, 21, 21) | 0° |
| 44 | Das Schloss: Ebene 9 | Stein 2x2, 4x Stein 2x4 | (29, 17, 24) | 0° |
| 45 | Das Schloss: Ebene 10 und 11 | 5x Stein 2x4, Stein 2x2 | (29, 15, 27) | 90° |
| 46 | Der Schlossturm: Vier Bahnteile | 4x Kreuzung | (13, 13, 18) | 0° |
| 47 | Der Schlossturm: Vier Bahnteile | 4x Gerade | (15, 13, 18) | 0° |
| 48 | Kreiselturm: Vier Bahnteile | Endstück, 2x Rampe, Trichter | (3, 7, 0) | 90° |
| 49 | Kreiselturm: Vier Bahnteile | Rampe, Gerade, 2x Großer Bogen | (7, 17, 15) | 180° |
| 50 | Kreiselturm: Vier Bahnteile | 4x Rote Wendekurve | (25, 23, 18) | 0° |
| 51 | Kreiselturm: Vier Bahnteile | 2x Gelbe Wendekurve, Rampe, Endstück | (25, 19, 30) | 0° |
| 52 | Brückenturm: Vier Bahnteile | Endstück, 2x Rampe, Gerade | (1, 5, 0) | 0° |
| 53 | Brückenturm: Vier Bahnteile | Rampe, Trichter, 2x Gerade | (13, 5, 6) | 180° |
| 54 | Brückenturm: Fünf Bahnteile | 2x Großer Bogen, Gerade, Rampe, Endstück | (11, 19, 18) | 90° |
| 55 | Rampenturm: Vier Bahnteile | Gerade, 2x Rampe, Trichter | (19, 3, 0) | 0° |
| 56 | Rampenturm: Vier Bahnteile | Rampe, Großer Bogen, 2x Gerade | (25, 7, 15) | 270° |
| 57 | Rampenturm: Vier Bahnteile | 2x Großer Bogen, Gerade, Rampe | (9, 11, 18) | 180° |
| 58 | Rampenturm: Zwei Bahnteile | Rampe, Endstück | (3, 1, 21) | 0° |
| 59 | Kurventurm: Vier Bahnteile | 2x Großer Bogen, Rampe, Endstück | (17, 9, 18) | 270° |
| 60 | Kurventurm: Vier Bahnteile | 3x Gerade, Rampe | (23, 29, 0) | 180° |
| 61 | Kurventurm: Vier Bahnteile | Gerade, Rote Wendekurve, Rampe, Trichter | (13, 29, 3) | 0° |
| 62 | Kurventurm: Zwei Bahnteile | 2x Gerade | (17, 21, 18) | 90° |

## Anhang: Bahn 20 „Bergbahn“ (Stufe 6, 353 Teile, Entwurf 4, freigegeben, Realtest am 2026-12-28: 9 von 10, gebaut mit einzelnen Säulen und eigenen Querstreben, die Mauer nach R15 noch nicht)

Eine einzige lange Bahn, in der Simulation gut 22 s vom Start auf Lage 12 bis ins Ziel. Das Ziel liegt in der Ecke vorne rechts, davor ein langer gerader Auslauf. Zwei Treppen aus Platten halten die Murmel auf flachen Stücken in Bewegung. Entworfen mit `rennen` in `bahnen/strecke.mjs`, Suche in `entwurf-stufe6/`. Daten in `bahnen/bahn-20.json`, dort gilt im Zweifel der Stand.

| Schritt | Bereich | Teile | Position des ersten Teils (x, y, z) | Drehung |
|---|---|---|---|---|
| 1 | Im Tal | Endstück, 12x Gerade, Großer Bogen | (30, 30, 0) | 180° |
| 2 | Im Tal | 3x Platte 2x2, 3x Gerade, Stein 2x2 | (4, 24, 0) | 0° |
| 3 | Im Tal | Stein 2x4, Blaue Wendekurve | (2, 18, 0) | 0° |
| 4 | Im Tal | 2x Stein 2x4, Blaue Wendekurve | (0, 20, 0) | 0° |
| 5 | Am Hang | 3x Stein 2x4, Gelbe Wendekurve | (6, 18, 0) | 0° |
| 6 | Am Hang | 3x Stein 2x2, Rampe | (8, 20, 0) | 0° |
| 7 | Am Hang | 18x Stein 2x2, Trichter | (8, 24, 0) | 0° |
| 8 | Auf dem Gipfel | 14x Stein 2x4, Großer Bogen | (12, 24, 0) | 90° |
| 9 | Auf dem Gipfel | 14x Stein 2x4, 2x Gerade | (14, 20, 0) | 0° |
| 10 | Auf dem Gipfel | 14x Stein 2x4, Großer Bogen | (14, 16, 0) | 0° |
| 11 | Auf dem Gipfel | 14x Stein 2x4, Gelbe Wendekurve | (10, 12, 0) | 90° |
| 12 | Auf dem Gipfel | 7x Stein 2x2, 7x Stein 2x4, Großer Bogen | (12, 10, 0) | 0° |
| 13 | Auf dem Gipfel | 7x Stein 2x4, Rote Wendekurve | (14, 6, 0) | 0° |
| 14 | Auf dem Gipfel | 8x Stein 2x4, Rampe | (18, 8, 0) | 0° |
| 15 | Auf dem Gipfel | 18x Stein 2x4, Gelbe Wendekurve | (18, 12, 0) | 0° |
| 16 | Auf dem Gipfel | 9x Stein 2x4, Gerade | (22, 10, 0) | 0° |
| 17 | Auf dem Gipfel | 9x Stein 2x4, Rampe | (22, 8, 0) | 0° |
| 18 | Auf dem Gipfel | 10x Stein 2x4, Gerade | (22, 4, 0) | 0° |
| 19 | Auf dem Gipfel | 10x Stein 2x4, 10x Stein 2x2, Großer Bogen | (22, 2, 0) | 0° |
| 20 | Auf dem Gipfel | 30x Stein 2x2, 4x Gerade, 3x Platte 2x2, 11x Stein 2x4 | (18, 0, 0) | 0° |
| 21 | Auf dem Gipfel | 11x Stein 2x2, 11x Stein 2x4, Großer Bogen | (10, 0, 0) | 0° |
| 22 | Auf dem Gipfel | 22x Stein 2x4, Großer Bogen | (8, 4, 0) | 0° |
| 23 | Auf dem Gipfel | Rampe, 12x Stein 2x4, Endstück | (2, 6, 33) | 0° |

## Anhang: Bahn 21 „Fallturm“ (Stufe 6, 285 Teile, Entwurf 3, noch nicht real getestet)

Start auf 17 Steinen, zwei gelbe Wendekurven, roter Kreisel mit drei Windungen, Trichter, freier Fall über 8 Steine, drei Rampen zwischen hohen Wänden bergab, Hügel, zwei Rampen bergab, Hügel, Ziel in der Ecke vorne rechts. Der Kreisel hat nur drei Windungen, damit die Murmel nicht zu schnell in den Trichter kommt. Entworfen mit `achterbahn` in `bahnen/strecke.mjs`. Daten in `bahnen/bahn-21.json`, dort gilt im Zweifel der Stand.

| Schritt | Bereich | Titel | Teile | Position des ersten Teils (x, y, z) | Drehung |
|---|---|---|---|---|---|
| 1 | Achterbahn | Das Ziel und der Weg dahin | Endstück, 5x Gerade, Rampe | (30, 30, 0) | 180° |
| 2 | Achterbahn | Kurve mit Steinen | 2x Stein 2x2, Stein 2x4, 2x Großer Bogen | (14, 30, 0) | 0° |
| 3 | Achterbahn | Der zweite Hügel | 2x Rampe | (16, 24, 0) | 0° |
| 4 | Achterbahn | Rampe mit Stein | Stein 2x4, Rampe | (24, 24, 0) | 0° |
| 5 | Achterbahn | Hohe Kurve mit Steinen | 2x Stein 2x2, 4x Stein 2x4, 2x Großer Bogen, Gerade | (28, 24, 0) | 0° |
| 6 | Achterbahn | Der erste Hügel | Stein 2x4, Rampe | (22, 18, 0) | 0° |
| 7 | Fallturm | Ebene 1, 1 von 3 | 3x Stein 2x4, 5x Stein 2x2 | (20, 18, 0) | 90° |
| 8 | Fallturm | Ebene 1, 2 von 3 | 5x Stein 2x2, 3x Stein 2x4 | (16, 18, 0) | 0° |
| 9 | Fallturm | Ebene 1, 3 von 3 | 4x Stein 2x4, 4x Stein 2x2 | (8, 16, 0) | 0° |
| 10 | Fallturm | Ebene 2, 1 von 3 | 7x Stein 2x4, Stein 2x2 | (14, 20, 3) | 0° |
| 11 | Fallturm | Ebene 2, 2 von 3 | 4x Stein 2x2, 4x Stein 2x4 | (22, 20, 3) | 0° |
| 12 | Fallturm | Ebene 2, 3 von 3 | 4x Stein 2x2, Stein 2x4, Rampe | (6, 16, 3) | 0° |
| 13 | Fallturm | Ebene 3, 1 von 3 | 4x Stein 2x4, 3x Stein 2x2 | (12, 16, 6) | 90° |
| 14 | Fallturm | Ebene 3, 2 von 3 | 4x Stein 2x4, 3x Stein 2x2 | (6, 20, 6) | 0° |
| 15 | Fallturm | Ebene 3, 3 von 3 | 4x Stein 2x4, 2x Stein 2x2, Rampe | (18, 8, 6) | 90° |
| 16 | Fallturm | Ebene 4, 1 von 3 | 6x Stein 2x4, 2x Stein 2x2 | (16, 20, 9) | 0° |
| 17 | Fallturm | Ebene 4, 2 von 3 | 6x Stein 2x2, 2x Stein 2x4 | (10, 14, 9) | 0° |
| 18 | Fallturm | Ebene 4, 3 von 3 | 2x Stein 2x2, 2x Stein 2x4, Gerade, Rampe | (18, 10, 9) | 0° |
| 19 | Fallturm | Ebene 5, 1 von 2 | 6x Stein 2x4, 3x Stein 2x2 | (18, 20, 12) | 0° |
| 20 | Fallturm | Ebene 5, 2 von 2 | 5x Stein 2x2, 4x Stein 2x4 | (14, 16, 12) | 0° |
| 21 | Fallturm | Ebene 6, 1 von 2 | 4x Stein 2x4, 5x Stein 2x2 | (16, 20, 15) | 0° |
| 22 | Fallturm | Ebene 6, 2 von 2 | 5x Stein 2x4, 3x Stein 2x2 | (14, 16, 15) | 0° |
| 23 | Fallturm | Ebene 7, 1 von 2 | 4x Stein 2x4, 5x Stein 2x2 | (14, 20, 18) | 0° |
| 24 | Fallturm | Ebene 7, 2 von 2 | 4x Stein 2x2, 4x Stein 2x4 | (14, 16, 18) | 0° |
| 25 | Fallturm | Ebene 8, 1 von 2 | 4x Stein 2x4, 4x Stein 2x2 | (22, 12, 21) | 90° |
| 26 | Fallturm | Ebene 8, 2 von 2 | 4x Stein 2x2, 4x Stein 2x4 | (12, 14, 21) | 0° |
| 27 | Fallturm | Ebene 9, 1 von 2 | 5x Stein 2x4, 2x Stein 2x2 | (18, 8, 24) | 90° |
| 28 | Fallturm | Ebene 9, 2 von 2 | 4x Stein 2x4, 3x Stein 2x2 | (12, 14, 24) | 90° |
| 29 | Fallturm | Ebene 10, 1 von 2 | 4x Stein 2x4, 4x Stein 2x2 | (8, 16, 27) | 0° |
| 30 | Fallturm | Ebene 10, 2 von 2 | 3x Stein 2x4, 4x Stein 2x2 | (18, 14, 27) | 90° |
| 31 | Fallturm | Ebene 11, 1 von 2 | 4x Stein 2x4, 4x Stein 2x2 | (6, 16, 30) | 90° |
| 32 | Fallturm | Ebene 11, 2 von 2 | 3x Stein 2x4, 4x Stein 2x2 | (18, 14, 30) | 90° |
| 33 | Fallturm | Ebene 12, 1 von 2 | 6x Stein 2x4, Stein 2x2 | (6, 16, 33) | 0° |
| 34 | Fallturm | Ebene 12, 2 von 2 | 5x Stein 2x2, 2x Stein 2x4 | (18, 14, 33) | 0° |
| 35 | Fallturm | Ebene 13, 1 von 2 | 4x Stein 2x4, 2x Stein 2x2 | (10, 14, 36) | 0° |
| 36 | Fallturm | Ebene 13, 2 von 2 | 3x Stein 2x2, Stein 2x4, Trichter | (20, 8, 36) | 0° |
| 37 | Fallturm | Ebene 14 | 4x Stein 2x4, 5x Stein 2x2, Rote Wendekurve | (12, 16, 39) | 0° |
| 38 | Fallturm | Ebene 15 | 5x Stein 2x4, Stein 2x2, Rote Wendekurve | (18, 8, 42) | 90° |
| 39 | Fallturm | Ebene 16 | 4x Stein 2x4, 2x Stein 2x2, Rote Wendekurve | (22, 8, 45) | 90° |
| 40 | Fallturm | Ebene 17 | Stein 2x2, Rampe, 2x Gelbe Wendekurve, 3x Gerade | (22, 14, 48) | 0° |
| 41 | Fallturm | Ebene 18 | Endstück | (22, 14, 51) | 270° |
