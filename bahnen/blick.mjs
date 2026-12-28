// Blickrichtung je Bauschritt: So stehen, dass man die neuen Teile gut sieht, aber möglichst wenig drehen.
// Ergebnis je Schritt [Drehung, Höhe] im Bogenmaß, wie v.a und v.b in vorlage.html
const G = Math.PI / 180, H = 1.2;
export function blicke(b, T, foot) {
  const kiste = a => { const [w, d] = foot(a), z = a.pos[2] / 3 * H; return [a.pos[0], a.pos[1], z, a.pos[0] + w, a.pos[1] + d, z + T[a.part].h * H]; };
  const home = b.view ?? -.55, frei = +b.id.slice(5) >= 10, kand = [];
  // Handgeschriebene Texte (Bahn 1 bis 9) bleiben in ihrem Viertel, damit links, rechts und davor stimmen
  for (const q of frei ? [0, 1, 2, -1] : [0]) for (const w of [-36, -26, 26, 36]) for (const h of [.8, 1.1]) kand.push([(q * 90 + w) * G, h, q]);
  kand.push([home, .8, 0]);
  const steht = [], verlust = b.steps.map((s, nr) => {
    const neu = s.parts.map(kiste); steht.push(...neu);
    const fest = nr === 0 || /\b(davor|dahinter|hinter|vor(?! die Öffnung))\b/i.test(s.hint);
    const sicht = kand.map(([a, h, q]) => {
      if (fest && q) return -1;
      const r = [Math.cos(h) * Math.sin(a), Math.cos(h) * Math.cos(a), Math.sin(h)];
      const klar = p => !steht.some(k => { let von = 1e-6, bis = 1e9; for (const j of [0, 1, 2]) { if (Math.abs(r[j]) < 1e-9) { if (p[j] <= k[j] || p[j] >= k[j + 3]) return false; continue; } const u = (k[j] - p[j]) / r[j], v = (k[j + 3] - p[j]) / r[j]; von = Math.max(von, Math.min(u, v)); bis = Math.min(bis, Math.max(u, v)); } return bis > von + 1e-6; });
      let summe = 0;
      s.parts.forEach((t, i) => { const k = neu[i], m = (j, f) => k[j] + (k[j + 3] - k[j]) * f, e = .03; let oben = 0, seite = 0;
        for (const x of [.17, .5, .83]) for (const y of [.17, .5, .83]) oben += klar([m(0, x), m(1, y), k[5] + e]) / 9;
        for (const f of [.2, .5, .8]) for (const z of [.15, .6]) for (const [x, y, n] of [[k[0] - e, m(1, f), -r[0]], [k[3] + e, m(1, f), r[0]], [m(0, f), k[1] - e, -r[1]], [m(0, f), k[4] + e, r[1]]]) if (n > 0) seite += n * klar([x, y, m(2, z)]) / 6;
        summe += (oben * .6 + seite * .4) * (/^(brick|plate)/.test(t.part) ? 1 : 3); });
      return summe;
    }), best = Math.max(...sicht);
    return sicht.map(x => x < 0 ? 99 : Math.max(0, 1 - x / best - .12));
  });
  // Günstigste Folge über alle Schritte: schlechte Sicht kostet, Drehen kostet auch
  const weit = (x, y) => { const d = Math.abs(x - y) % (2 * Math.PI); return Math.min(d, 2 * Math.PI - d) / (90 * G); }, start = kand.length - 1;
  let kosten = kand.map(k => weit(k[0], home) * .15); const woher = [];
  verlust.forEach((l, nr) => { const alt = kosten, w = []; kosten = kand.map((k, i) => { let m = 1e9; (nr ? kand : [kand[start]]).forEach((p, j) => { const c = (nr ? alt[j] : 0) + (i === j ? 0 : .06) + weit(k[0], p[0]) * .16 + Math.abs(k[1] - p[1]) * .1; if (c < m) { m = c; w[i] = nr ? j : start; } }); return m + l[i] + weit(k[0], home) * .05 + (k[1] > 1 ? .03 : 0); }); woher.push(w); });
  let i = kosten.indexOf(Math.min(...kosten)); const out = [];
  for (let nr = b.steps.length - 1; nr >= 0; nr--) { out[nr] = [+kand[i][0].toFixed(2), kand[i][1]]; if (nr) i = woher[nr][i]; }
  b.steps.forEach((s, nr) => { if (s.ebene) out[nr] = [0, 1.4]; }); // Ebenen einer Mauer wie ein Bauplan von oben
  // Abstand am Boden: freie Noppen zwischen neuen und stehenden Teilen, je Richtung (längs, quer) höchstens eine gut sichtbare Strecke
  const alt = new Set(), boxen = [], zelle = (a, f) => { const [w, d] = foot(a); for (let x = 0; x < w; x++) for (let y = 0; y < d; y++) f(a.pos[0] + x, a.pos[1] + y); };
  const abstand = b.steps.map((s, nr) => {
    const boden = s.parts.filter(a => a.pos[2] === 0), neu = new Set(), start = new Set(alt), wahl = [];
    boden.forEach(a => zelle(a, (x, y) => neu.add(x + ',' + y))); boxen.push(...s.parts.map(kiste)); boden.forEach(a => zelle(a, (x, y) => alt.add(x + ',' + y)));
    if (!nr || !boden.length) return wahl;
    // Alle freien Strecken von einem neuen Stein bis zum nächsten Teil oder Plattenrand
    const egal = !!s.ebene && /Stelle ist egal/.test(b.place); // steht das Haus irgendwo, hilft Zählen bis zum Plattenrand nicht
    const strecken = [], fest = new Set(), an = boden.map(() => new Set()); let stoesst = false; // fest: Richtungen, in denen schon etwas direkt anstößt
    boden.forEach((t, i) => zelle(t, (x, y) => { for (const quer of [0, 1]) for (const v of [1, -1]) { const l = [];
      for (let n = 1; n <= 15; n++) { const X = quer ? x : x + v * n, Y = quer ? y + v * n : y, k = X + ',' + Y, rand = !!b.place && (X < 0 || Y < 0 || X > 31 || Y > 31);
        if (neu.has(k)) break;
        if (start.has(k) || rand) { if (n > 1 && !(rand && egal)) strecken.push({ i, quer, l, rand }); else if (n < 2 && !rand) { stoesst = true; fest.add(quer); an[i].add(quer); } break; }
        l.push([X, Y]); } } }));
    // Beste Strecken bei einem Blickwinkel. paar: längs und quer am selben Stein, den setzt man zuerst, der Rest kommt daran
    const suche = ([a, h], max, klar, nur, amStein) => {
      const r = [Math.cos(h) * Math.sin(a), Math.cos(h) * Math.cos(a), Math.sin(h)], je = boden.map(() => []);
      const frei = (x, y) => !boxen.some(k => { let von = 1e-6, bis = 1e9; const p = [x + .5, y + .5, .25]; for (const j of [0, 1, 2]) { if (Math.abs(r[j]) < 1e-9) { if (p[j] <= k[j] || p[j] >= k[j + 3]) return false; continue; } const u = (k[j] - p[j]) / r[j], v = (k[j + 3] - p[j]) / r[j]; von = Math.max(von, Math.min(u, v)); bis = Math.min(bis, Math.max(u, v)); } return bis > von + 1e-6; });
      for (const { i, quer, l, rand } of strecken) if (l.length <= max) { const sicht = l.filter(q => frei(...q)).length / l.length, note = l.length + (1 - sicht) * 12 + (rand === !s.ebene ? 6 : 0); if (sicht > klar) { const t = je[i][quer]; if (!t || note < t.note - 1e-9) je[i][quer] = { note, l, gleich: [l] }; else if (note < t.note + 1e-9) t.gleich.push(l); } }
      const paar = je.filter(t => t[0] && t[1]).sort((p, q) => p[0].note + p[1].note - q[0].note - q[1].note)[0], eine = je.flatMap((t, i) => [0, 1].filter(q => t[q] && (!nur || !nur.has(q)) && (!amStein || an[i].size === 1 && !an[i].has(q))).map(q => t[q])).sort((p, q) => p.note - q.note)[0];
      // Gleich gute Strecken: die beiden, die sich an einer Ecke des Steins treffen
      const ecke = paar && paar[0].gleich.flatMap(p => paar[1].gleich.map(q => [p, q])).sort((p, q) => { const d = ([m, n]) => Math.abs(m[0][0] - n[0][0]) + Math.abs(m[0][1] - n[0][1]); return d(p) - d(q); })[0];
      return { paar: ecke, eine: eine && [eine.l] };
    };
    // Stößt etwas direkt an, liegt eine Richtung schon fest: dann genügt eine Strecke in der anderen, bis Stufe 4 gar keine
    if (stoesst && (!s.ebene || egal)) { if (b.level < 5) return []; const { paar, eine } = suche(out[nr], 6, .7, fest); return paar || eine || (fest.size < 2 && suche(out[nr], 10, .7, fest).eine) || []; }
    const erst = suche(out[nr], 10, .7); if (erst.paar) return erst.paar;
    // Frei stehendes Teil: längere Strecke oder Blick steiler von oben, wenn nur so beide Richtungen zu sehen sind
    for (const [max, blick] of [[15, out[nr]], [10, [out[nr][0], 1.25]], [15, [out[nr][0], 1.25]], [15, [out[nr][0], 1.45]]]) { const { paar } = suche(blick, max, .7); if (paar) { out[nr] = blick; return paar; } }
    // Liegt in Stufe 4 ein Stein schon an, zählt an ihm nur die andere Richtung
    if (stoesst && b.level < 5) return suche(out[nr], 15, .7, null, true).eine || suche(out[nr], 10, .7, fest).eine || [];
    return erst.eine || [];
  });
  return { abstand, blick: out, vorher: verlust.reduce((n, l) => n + (l[start] > .3), 0), nachher: verlust.reduce((n, l, k) => n + (l[kand.findIndex(q => +q[0].toFixed(2) === out[k][0] && q[1] === out[k][1])] > .3), 0) };
}
