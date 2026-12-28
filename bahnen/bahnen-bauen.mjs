// Bahnen 10 bis 21, entworfen mit strecke.mjs. Aufruf: node bahnen-bauen.mjs && node bauen.mjs
import { plan, vier, haus, duell, E, W, V, N, schloss, rennen, achterbahn } from './strecke.mjs';
const note = 'Die Farbe ist egal, nur bei den Wendekurven nicht: Blau und Rot biegen in verschiedene Richtungen ab.';
for (const [id, name, tags, rim, weg, spots, view] of [
  ['bahn-10', 'Kreiselturm', ['Kreisel', 'Wenden'], 7, 'R yl tr tr tr tr tr S S S G', ['In der gelben Kurve', 'Im Kreisel', 'Unter dem Kreisel', 'Herausgesprungen'], .5],
  ['bahn-11', 'Achterbahn', ['Brücke', 'Wenden'], 5, 'R tl R al S al R al ar G', ['In der Wendekurve', 'Im Bogen', 'Unter der Brücke', 'Herausgesprungen']],
  ['bahn-12', 'Brückenschlange', ['Brücke', 'Wenden'], 6, 'R al ar tl R S al R R ar al G', ['In der Wendekurve', 'Im Bogen', 'Unter der Brücke', 'Herausgesprungen']],
  ['bahn-13', 'Kreiselbrücke', ['Kreisel', 'Wenden'], 8, 'R yl tr tr tr S S S R yr tl tl S S al S G', ['In der gelben Kurve', 'Im blauen Kreisel', 'Im roten Kreisel', 'Herausgesprungen']],
  ['bahn-14', 'Kleine Schleife', ['Brücke', 'Wenden'], 5, 'R R tr R ar S G', ['In der Wendekurve', 'Im Bogen', 'Im Tunnel', 'Herausgesprungen']],
  ['bahn-15', 'Riesenbahn', ['Kreisel', 'Brücke', 'Trichter', 'Wenden'], 9, 'R yl tr tr tr S al al S F+ S ar S S G', ['Im Kreisel', 'Auf der Brücke', 'Im Trichter', 'Herausgesprungen']],
]) plan({ id, name, tags, dir: E, rim, weg, spots, note, view, rev: ['bahn-11', 'bahn-12', 'bahn-14'].includes(id) ? 2 : undefined }); // rev 2: mehr Platz im Tunnel
vier({
  id: 'bahn-16', name: 'Vierkreuz', tags: ['Kreuzung', 'Kreisel', 'Trichter', 'Brücke', 'Wenden'], note, folge: [0, 1, 2, 3],
schub: [1, -1],
  place: 'Nehmt die große Bauplatte (32x32) und legt sie so hin wie im Bild. Die weiße Linie zeigt, wie viel Platz die fertige Bahn braucht: fast die ganze Platte.',
  arme: [
    { name: 'Blaue Kurven', weg: 'R yl tr tr al S al S X S X S S S S al', stopp: false },
    { name: 'Trichter', weg: 'R F- S al X S X S S S S al', stopp: false },
    { name: 'Schlängelbrücke', weg: 'R ar ar tl R S X S X S S S al', stopp: true },
    { name: 'Roter Kreisel', weg: 'R yr tl tl tl S S S X S X S ar S S al', stopp: true }],
  spots: ['Kreuzungsfeld', 'Blaue Kurven', 'Trichter', 'Schlängelbrücke', 'Roter Kreisel', 'Falsches Ziel', 'Murmeln stoßen zusammen', 'Herausgesprungen'],
});
haus({
  id: 'bahn-17', name: 'Hochhaus', tags: ['Kreisel', 'Trichter', 'Tunnel', 'Wenden'], note, dir: W, rim: 18, weg: 'R yl tr tr tr tr tr S R ar F- S yr tl tl tl tl tl R S G',
  feld: [16, 12], schub: [8, 10],
  stock: [[0, 'Erdgeschoss'], [6, '1. Stock'], [11, '2. Stock'], [16, 'Dachgeschoss']],
  anfang: 'Damit geht es los. Hier ist die Ecke hinten rechts vom Haus.',
  place: 'Die weiße Linie zeigt, wie viel Platz das Haus braucht. Die genaue Stelle ist egal. Baut auf einem festen Tisch oder dem Boden und drückt jeden Stein gut fest.',
  steine: [
    ['2x2', 0, 10, 0, 0, 1, 'Ein kleiner Stein', 'Damit geht es los. Hier ist die Ecke hinten rechts vom Haus.'], ['2x2', 0, 10, 1, 0, 1], ['2x2', 0, 10, 3, 0, 2], ['2x2', 0, 10, 6, 0, 4], ['2x2', 0, 10, 11, 0, 4], ['2x2', 0, 10, 16, 0, 1],
    ['2x2', 2, 10, 1, 0, 1], ['2x2', 2, 10, 3, 0, 2], ['2x2', 2, 10, 7, 0, 3], ['2x2', 2, 10, 11, 0, 1], ['2x2', 2, 10, 13, 0, 2], ['2x2', 6, 10, 0, 0, 1],
    ['2x2', 6, 10, 2, 0, 5], ['2x2', 6, 10, 8, 0, 2], ['2x2', 6, 10, 11, 0, 2], ['2x2', 6, 10, 14, 0, 2], ['2x4', 0, 10, 2, 0], ['2x4', 0, 10, 5, 0],
    ['2x4', 0, 10, 10, 0], ['2x4', 0, 10, 15, 0], ['2x4', 2, 10, 0, 0], ['2x4', 2, 10, 6, 0], ['2x4', 2, 10, 12, 0], ['2x3', 5, 10, 1, 0],
    ['2x3', 5, 10, 7, 0], ['2x3', 5, 10, 13, 0], ['2x4', 6, 6, 0, 90], ['2x2', 6, 6, 1, 0, 5], ['2x2', 6, 6, 7, 0, 2], ['2x2', 6, 6, 10, 0, 1],
    ['2x4', 6, 6, 9, 90], ['2x3', 6, 9, 10, 90], ['2x3', 6, 5, 11, 90], ['2x2', 8, 8, 0, 0, 1], ['2x2', 8, 8, 2, 0, 2], ['2x2', 8, 8, 5, 0, 1],
    ['2x3', 7, 8, 1, 0], ['2x3', 8, 8, 4, 0], ['1x2', 11, 8, 4, 90], ['2x2', 10, 8, 0, 0, 4], ['2x2', 10, 8, 5, 0, 1], ['2x2', 12, 6, 0, 0, 3],
    ['2x2', 12, 6, 4, 0, 2], ['2x2', 12, 6, 7, 0, 2], ['2x4', 12, 6, 3, 90], ['2x3', 12, 9, 4, 90], ['1x2', 12, 10, 0, 0, 4], ['1x2', 12, 10, 5, 0, 4],
    ['2x2', 14, 4, 0, 0, 5], ['2x2', 14, 4, 6, 0, 4], ['2x4', 14, 4, 5, 90], ['2x3', 12, 6, 6, 0], ['1x2', 14, 6, 0, 0, 1, 'Abstandsstein', 'Dicht an die Säule. Er zeigt, wo die nächste Säule hinkommt.'], ['2x2', 6, 2, 6, 0, 1],
    ['2x3', 5, 2, 7, 0], ['2x2', 8, 2, 7, 0, 1], ['2x3', 4, 2, 8, 0], ['2x3', 7, 2, 8, 0], ['2x2', 4, 2, 9, 0, 1], ['2x2', 6, 2, 9, 0, 1],
    ['2x2', 8, 2, 9, 0, 1], ['2x4', 4, 2, 10, 0], ['2x2', 8, 0, 0, 0, 1], ['2x2', 8, 2, 0, 0, 1], ['2x2', 6, 2, 0, 0, 2], ['2x2', 6, 4, 0, 0, 2],
  ],
  spots: ['Im blauen Kreisel', 'Im Trichter', 'Im roten Kreisel', 'Im großen Bogen', 'Haus wackelt', 'Herausgesprungen'],
});
duell({
  id: 'bahn-18', name: 'Duell der Türme', tags: ['Rennen', 'Kreuzung', 'Kreisel', 'Trichter', 'Brücke', 'Wenden'], note, schub: [1, 3],
  anfang: 'Ganz an den vorderen Rand, in die Mitte. Hier ist später der Treffpunkt.',
  place: 'Nehmt die große Bauplatte (32x32). Rechts neben der ersten Geraden bleiben 14 Noppen frei, 13 bis 17 gehen auch. Die weiße Linie zeigt, wie viel Platz die Bahn braucht.',
  wege: [
    { name: 'Blauer Turm', dir: V, weg: 'R F- yl tr tr S R S X ar S S S ar S' },
    { name: 'Roter Turm', dir: E, weg: 'R yr tl tl S R F+ X ar al S al S' }],
  spots: ['Blauer Turm: Trichter', 'Blauer Turm: Kreisel', 'Roter Turm: Kreisel', 'Roter Turm: Trichter', 'Kreuzung', 'Treffen sich nicht in der Mitte', 'Herausgesprungen'],
});
schloss({
  id: 'bahn-19', name: 'Murmelschloss', tags: ['Kreuzung', 'Rennen', 'Kreisel', 'Trichter', 'Brücke', 'Wenden', 'Tunnel'], note, h: 6, folge: [0, 1, 2, 3],
  place: 'Nehmt die große Bauplatte (32x32), die Bahn braucht fast alles davon. Ihr braucht mehr normale Steine als in einem Set, schaut vorher in die Teileliste. Nehmt für die Mauer möglichst lange Steine, sie halten alles zusammen. Drückt jeden Stein fest und verteilt den Bau auf mehrere Tage.',
  bahnen: [
    { name: 'Rampenturm', ein: 'R ar R S al', aus: 'S S al R F+ R', stopp: true },
    { name: 'Kurventurm', ein: 'R ar al', aus: 'S S F- tl S S R S', stopp: true },
    { name: 'Kreiselturm', ein: 'R yl yr tl tl tl tl ar al', aus: 'S R F- R' },
    { name: 'Brückenturm', ein: 'R ar S al', aus: 'S S F+ R S R' }],
  spots: ['Kreuzungen oben', 'Rampenturm', 'Kurventurm', 'Kreiselturm', 'Brückenturm', 'Im Trichter', 'Turm wackelt', 'Murmeln stoßen zusammen', 'Herausgesprungen'],
});
// rev 2: aus dem Rennen mit zwei Bahnen wurde eine lange Bahn. rev 3: langer Auslauf bis in die Ecke statt Wegsteinen
rennen({
  id: 'bahn-20', name: 'Bergbahn', rev: 4, tags: ['Treppe', 'Kreisel', 'Trichter', 'Brücke', 'Tunnel', 'Wenden'], note, wegName: 'Der Bergweg',
  place: 'Nehmt die große Bauplatte (32x32), die Bahn braucht fast alles davon. Ihr braucht mehr normale Steine als in einem Set, schaut vorher in die Teileliste. Nehmt für die Mauer möglichst lange Steine, sie halten alles zusammen. Die flachen Platten machen kleine Treppen, damit die Murmel nicht stehen bleibt.',
  bahnen: [{ name: 'Bergbahn', weg: 'R al ar S p S p S p S ar S R S yr R tl ar yl ar S S ar F- yl tr tr S p S p S p S al S S S S S S S S S S S', dreh: 0, ort: [0, 0] }],
  spots: ['Treppe oben', 'Treppe unten', 'Trichter', 'Blauer Kreisel', 'Im Tunnel', 'Säule wackelt', 'Herausgesprungen'],
});
// Drei Rampen Anlauf, zwei Hügel mit je einem Stein, dazwischen zwei Rampen hinunter: ein Hügel mit zwei Steinen oder mehr Anlauf schaffen springende Murmeln nicht sicher (flug in bauen.mjs)
achterbahn({
  id: 'bahn-21', name: 'Fallturm', rev: 2, view: 1.3, tags: ['Freier Fall', 'Hügel', 'Kreisel', 'Trichter', 'Wenden'], note, dir: N, rim: 18, namen: ['Achterbahn', 'Fallturm'],
  weg: 'R yl S S S yr tl tl tl F+6 S R R H S ar ar R R H al al R S S S S S G',
  place: 'Nehmt die große Bauplatte (32x32) und fangt genau in der Ecke an. Die weiße Linie zeigt, wie viel Platz die fertige Bahn braucht. Ihr braucht mehr normale Steine als in einem Set, schaut vorher in die Teileliste. Nehmt für den Turm möglichst lange Steine, sie halten alles zusammen. Drückt die Rampen am Hügel besonders gut fest: Schon eine kleine Kante bremst die Murmel.',
  stuecke: [
    ['Das Ziel und der Weg dahin', 'Damit geht es los. Ganz in die Ecke vorne rechts. Dann der Reihe nach weiter, wie im Bild.', [], 7],
    ['Kurve mit Steinen', 'An die hohe Seite der Rampe.', [['2x2', -16, 0], ['2x4', -18, -4, 0, 90], ['2x2', -16, -6]], 2],
    ['Der zweite Hügel', 'An die Kurve. Erst hoch, dann wieder runter.', [], 2],
    ['Rampe mit Stein', 'Die tiefe Seite kommt an die Rampe.', [['2x4', -6, -6]], 1],
    ['Hohe Kurve mit Steinen', 'An die hohe Seite der Rampe.', [['2x2', -2, -6], ['2x2', -2, -6, 1], ['2x4', 0, -10, 0, 90], ['2x4', 0, -10, 1, 90], ['2x4', -4, -12], ['2x4', -4, -12, 1]], 3],
    ['Der erste Hügel', 'An die Gerade. Ihr könnt schon testen: Eine Murmel von ganz oben rollen lassen.', [['2x4', -8, -12]], 1]],
  dazu: [[-8, -18, 15]], waende: [9, 8, 7, 6, 5, 4],
  umzug: [[1, 2, 3, 4, 5, 6, ...Array(32).fill(7)]], // Fassung mit Tunnel: die Hügel sind gleich, der Turm beginnt neu
  spots: ['Im roten Kreisel', 'Im Trichter', 'Im freien Fall', 'Hinter dem Fall', 'Am ersten Hügel', 'Am zweiten Hügel', 'In der Kurve', 'Turm wackelt', 'Herausgesprungen'],
});
