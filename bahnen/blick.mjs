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
    const [a, h] = out[nr], r = [Math.cos(h) * Math.sin(a), Math.cos(h) * Math.cos(a), Math.sin(h)];
    const frei = (x, y) => !boxen.some(k => { let von = 1e-6, bis = 1e9; const p = [x + .5, y + .5, .25]; for (const j of [0, 1, 2]) { const u = (k[j] - p[j]) / r[j], v = (k[j + 3] - p[j]) / r[j]; von = Math.max(von, Math.min(u, v)); bis = Math.min(bis, Math.max(u, v)); } return bis > von + 1e-6; });
    let stoesst = false;
    const stein = new Map(); boden.forEach((t, i) => zelle(t, (x, y) => stein.set(x + ',' + y, i))); const je = boden.map(() => [null, null]); // beste Strecke je Stein, längs und quer
    for (const achse of [[1, 0], [0, 1]]) {
      let best = null, dicht = false;
      for (const c of neu) for (const v of [1, -1]) { const [x, y] = c.split(',').map(Number), l = [];
        for (let n = 1; n <= 11; n++) { const X = x + achse[0] * v * n, Y = y + achse[1] * v * n, k = X + ',' + Y, rand = !!b.place && (X < 0 || Y < 0 || X > 31 || Y > 31);
          if (neu.has(k)) break;
          if (start.has(k) || rand) { if (n === 1) { dicht = dicht || !rand; break; } const sicht = l.filter(q => frei(...q)).length / l.length, note = l.length + (1 - sicht) * 12 + (rand === !s.ebene ? 6 : 0), t = je[stein.get(c)], q = achse[1]; if (sicht > .7 && (!t[q] || note < t[q].note)) t[q] = { note, l }; if (sicht > .7 && (!best || note < best.note)) best = { note, l }; break; }
          l.push([X, Y]); } }
      stoesst ||= dicht; if (best && (!dicht || s.ebene)) wahl.push(best.l);
    }
    // Beide Strecken führen möglichst zum selben Stein. Den setzt man zuerst, der Rest kommt daran
    if (!stoesst) { const eck = je.filter(t => t[0] && t[1]).sort((p, q) => p[0].note + p[1].note - q[0].note - q[1].note)[0]; if (eck) return eck.map(t => t.l); }
    // Stößt etwas direkt an, hilft nur noch eine kurze Strecke, bis Stufe 4 gar keine
    return stoesst && !s.ebene ? wahl.filter(l => b.level > 4 && l.length <= 6) : wahl;
  });
  return { abstand, blick: out, vorher: verlust.reduce((n, l) => n + (l[start] > .3), 0), nachher: verlust.reduce((n, l, k) => n + (l[kand.findIndex(q => +q[0].toFixed(2) === out[k][0] && q[1] === out[k][1])] > .3), 0) };
}
