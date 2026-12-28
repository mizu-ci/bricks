// Entwurfshilfe: macht aus einem Streckenverlauf (vom Start abwärts) eine Bahn auf Säulen.
// Zeichen: R Rampe, S Gerade, cl/cr Kurve, al/ar großer Bogen, tl/tr Wendekurve abwärts (mehrere hintereinander ergeben einen Kreisel), yl/yr gelbe Wendekurve, F+/F- Trichter mit Rampe darunter (Auslauf in zwei Richtungen)
// H Rampe bergauf (Hügel), F+3 Trichter mit freiem Fall: 3 Steine tiefer als sonst, darunter ein Schacht mit Gitter (nur bahn-21)
// Aufruf: node strecke.mjs, schreibt die unten beschriebenen Bahnen. Danach prüft bauen.mjs alles.
import { readFileSync, writeFileSync } from 'node:fs';
import { check } from './bauen.mjs';
const kern = readFileSync(new URL('kern.js', import.meta.url), 'utf8');
const { T, foot, turnXY, LINE, H } = new Function(kern + ';return{T,foot,turnXY,LINE,H}')();
const near = (a, b) => Math.abs(a - b) < 1e-6;
const PART = { R: ['track-ramp'], H: ['track-ramp'], S: ['track-straight'], X: ['track-cross'], c: ['track-curve'], a: ['track-arc'], t: ['turn-b', 'turn-c'], y: ['turn-a'], G: ['track-end'] };
// Alle Lagen eines Teils, bei denen sein Weg am Punkt at mit Richtung dir beginnt
const LAGE = new Map(); // Anfang, Ende und Richtungen je Teil und Drehung, einmal berechnet
function fits(part, at, dir, rim, auf) {
  const out = [];
  for (const rot of [0, 90, 180, 270]) for (const back of [false, true]) {
    const key = part + rot + back; let g = LAGE.get(key);
    if (!g) {
      const a = { part, pos: [0, 0, 0], rot }; let l = LINE[part]().map(([x, y, z]) => [...turnXY(a, x, y), z / H]); if (back) l = l.reverse();
      const n = l.length, d = (p, q) => { const x = q[0] - p[0], y = q[1] - p[1], k = Math.hypot(x, y); return [Math.round(x / k), Math.round(y / k)]; };
      LAGE.set(key, g = { l: [l[0]], e: l[n - 1], d0: d(l[0], l[1]), d1: d(l[n - 2], l[n - 1]) });
    }
    const { l, e, d0, d1 } = g;
    if (d0[0] !== dir[0] || d0[1] !== dir[1] || (auf ? l[0][2] > e[2] - 1e-6 : l[0][2] < e[2] - 1e-6)) continue;
    const pos = [Math.round(at[0] - l[0][0]), Math.round(at[1] - l[0][1]), Math.round((rim - l[0][2]) * 3)];
    out.push({ a: { part, pos, rot }, at: [e[0] + pos[0], e[1] + pos[1]], dir: [...d1], rim: Math.round(e[2] * 3 + pos[2]) / 3 });
  }
  return out;
}
const wort = ([x, y]) => x > 0 ? 'rechts' : x < 0 ? 'links' : y > 0 ? 'vorne' : 'hinten';
const zahl = n => ['', 'Ein', 'Zwei', 'Drei', 'Vier', 'Fünf', 'Sechs', 'Sieben', 'Acht', 'Neun', 'Zehn', 'Elf', 'Zwölf'][n] || `${n}`;
export function plan(spec, leise) {
  let at = [0, 0], dir = spec.dir, rim = spec.rim;
  const cross = (d, s) => s === 'l' ? [d[1], -d[0]] : [-d[1], d[0]], way = [];
  { const rot = { '1,0': 0, '0,1': 90, '-1,0': 180, '0,-1': 270 }[dir.join()], a = { part: 'track-end', rot, pos: [0, 0, Math.round((rim - 1) * 3)] }, e = turnXY(a, 2, 1); a.pos[0] = at[0] - e[0]; a.pos[1] = at[1] - e[1]; way.push({ k: 'start', a, in: at, dir, end: at, out: dir }); }
  for (const w of spec.weg.split(' ')) {
    if (w === 'p') { rim = Math.round(rim * 3 - 1) / 3; way.at(-1).stufe = true; continue; } // Treppe: ab hier eine Platte tiefer
    if (w[0] === 'F') { // Einlauf (5,0), Richtung +y
      const rot = { '0,1': 0, '-1,0': 90, '0,-1': 180, '1,0': 270 }[dir.join()], a = { part: 'funnel', rot, pos: [0, 0, Math.round((rim - 2) * 3)] }, e = turnXY(a, 5, 0); a.pos[0] = at[0] - e[0]; a.pos[1] = at[1] - e[1];
      const p = (x, y) => turnXY(a, x, y), out = w[1] === '+', hoch = p(out ? 2 : 4, 3), tief = p(out ? 6 : 0, 3), d = [Math.sign(tief[0] - hoch[0]), Math.sign(tief[1] - hoch[1])], fall = +w.slice(2) || 0;
      const r = fits('track-ramp', hoch, d, rim - 3 - fall)[0], sq = (x, y) => p(x, y).map(v => v - 1);
      way.push({ k: 'F', a, ramp: r.a, dir, ...(fall && { fall, schacht: [[1, 1], [1, 5]].map(([x, y]) => sq(out ? x : 6 - x, y).map(Math.round)), gitter: [1, 5].map(y => [[5, 3], [5, y]].map(([x, y]) => sq(out ? x : 6 - x, y).map(Math.round))) }), stop: hoch.map((v, i) => v - d[i] - 1), feet: [sq(3, 1), sq(3, 5)], schmal: spec.schmal && [1, 4].map(y => { const q = [p(2, y), p(4, y + 1)]; return [0, 1].map(i => Math.round(Math.min(q[0][i], q[1][i]))); }), out: d, end: r.at });
      at = r.at; dir = d; rim = r.rim; continue;
    }
    const want = 'RHSGX'.includes(w[0]) ? dir : 'ty'.includes(w[0]) ? dir.map(v => -v) : cross(dir, w[1]);
    let c;
    if (w === 'G') { const rot = { '1,0': 180, '0,1': 270, '-1,0': 0, '0,-1': 90 }[dir.join()], a = { part: 'track-end', rot, pos: [0, 0, Math.round((rim - 1) * 3)] }, e = turnXY(a, 2, 1); a.pos[0] = at[0] - e[0]; a.pos[1] = at[1] - e[1]; c = { a, at, dir, rim }; }
    else c = PART[w[0]].flatMap(p => fits(p, at, dir, rim, w === 'H')).find(f => f.dir.join() === want.join() && (!'ty'.includes(w[0]) || Math.sign((f.at[0] - at[0]) * cross(dir, w[1])[0] + (f.at[1] - at[1]) * cross(dir, w[1])[1]) > 0));
    if (!c) throw Error(`${spec.id}: ${w} passt nicht`);
    way.push({ k: w[0], w, a: c.a, in: at, dir, end: c.at, out: c.dir }); at = c.at; dir = c.dir; rim = c.rim;
  }
  // Von unten nach oben bauen: Säule, dann Teil
  const steps = [], add = (title, hint, parts) => steps.push({ title, hint, parts });
  const feld = (p, d, n = 1) => [p[0] - d[0] * n - 1, p[1] - d[1] * n - 1].map(Math.round); // 2x2 direkt vor dem Punkt p, Richtung d
  const stock = { 'brick-2x4': spec.lang ?? 12 };
  const stapel = (xy, h, hint, lang) => { // lang: zweites Feld, ergibt einen Stein 2x4
    const voll = Math.floor(h + 1e-6), pl = Math.round((h - voll) * 3);
    if (pl) { // Rest aus flachen Platten oben auf der Säule
      stapel(xy, voll, hint, lang);
      const setz = (part, pos, rot, text) => add(pl > 1 ? 'Zwei Platten' : 'Eine Platte', text, Array.from({ length: pl }, (_, i) => ({ part, pos: [...pos, voll * 3 + i], rot })));
      const text = voll ? `Flache Steine, oben auf die Säule. So wird sie ein kleines Stück höher.` : `Flache Steine${pl > 1 ? ' aufeinander' : ''}. ${hint}`, eins = t => pl > 1 ? t : t.replace('Flache Steine', 'Ein flacher Stein');
      if (lang && (stock['plate-2x4'] ??= 18) >= pl) { stock['plate-2x4'] -= pl; setz('plate-2x4', [Math.min(xy[0], lang[0]), Math.min(xy[1], lang[1])], xy[0] === lang[0] ? 90 : 0, eins(text)); }
      else { setz('plate-2x2', xy, 0, eins(text)); if (lang) setz('plate-2x2', lang, 0, 'Direkt daneben, genauso hoch.'); }
      return;
    }
    h = voll; if (h < 1) return;
    let part = 'brick-2x2', pos = xy, rot = 0;
    if (lang) { if (stock['brick-2x4'] >= h) { stock['brick-2x4'] -= h; part = 'brick-2x4'; pos = [Math.min(xy[0], lang[0]), Math.min(xy[1], lang[1])]; rot = xy[0] === lang[0] ? 90 : 0; } else { stapel(xy, h, hint); stapel(lang, h, 'Direkt daneben, genauso hoch.'); return; } }
    if (h > (spec.hoch || 8)) { // höchstens 8 Steine je Schritt, beim Schloss 12
      const u = Math.ceil(h / 2), art = lang ? 'langen' : 'kleinen', st = (von, bis) => Array.from({ length: bis - von }, (_, i) => ({ part, pos: [...pos, (von + i) * 3], rot }));
      add(`Säule aus ${zahl(u).toLowerCase()} ${art} Steinen`, 'Steckt sie aufeinander. ' + hint, st(0, u)); add(`Noch ${zahl(h - u).toLowerCase()} Steine`, 'Oben auf die Säule. So wird sie richtig hoch.', st(u, h)); return;
    }
    add(h === 1 ? (lang ? 'Ein langer Stein' : 'Ein kleiner Stein') : `Säule aus ${zahl(h).toLowerCase()} ${lang ? 'langen' : 'kleinen'} Steinen`, (h > 1 ? 'Steckt sie aufeinander. ' : '') + hint, Array.from({ length: h }, (_, i) => ({ part, pos: [...pos, i * 3], rot })));
  };
  const up = [...way].reverse(); let last = 'das Ziel', skip = null;
  const x0 = way.findIndex(p => p.k === 'X'); // Arm einer Mehrfachbahn: nur der Teil vor der Kreuzung
  if (spec.arm) { up.splice(0, way.length - x0); last = 'die Kreuzung'; }
  up.forEach((p, i) => { teil(p, i); if (p.stufe) steps.at(-1).hint += ' Hier ist eine kleine Stufe.'; });
  function teil(p, i) {
    const next = up[i + 1], b = p.a.pos[2] / 3, richt = wort(p.k === 'start' ? p.out : (p.dir || [0, 0]).map(v => -v)), ende = `Dicht an ${last}.`;
    if (p.k === 'G') { add('Das Ziel', 'Damit geht es los. ' + `Die offene Seite zeigt nach ${wort(p.dir.map(v => -v))}.`, [p.a]); return; }
    if (p.k === 'F') {
      const u = p.ramp.pos[2] / 3; stapel(feld(p.end, p.out), u, ende);
      add('Rampe', `Die tiefe Seite kommt an ${last}.${u ? ' Sie steht auf der Säule.' : ''}`, [p.ramp]);
      stapel(p.stop.map(Math.round), p.fall ? b : u + 3, 'An die hohe Seite der Rampe. So kann die Murmel nicht heraus.');
      if (p.schmal) for (const [j, f] of p.schmal.entries()) add(b > 1 ? `Schmaler Turm aus ${zahl(b).toLowerCase()} Steinen` : 'Ein schmaler Stein', `${b > 1 ? 'Steckt sie aufeinander. ' : ''}${j ? 'Auf die andere Seite der Rampe, genau gegenüber.' : 'Dicht neben die hohe Hälfte der Rampe.'}`, Array.from({ length: b }, (_, h) => ({ part: 'brick-1x2', pos: [...f, h * 3], rot: p.a.rot % 180 })));
      else for (const [j, f] of p.feet.entries()) stapel(f.map(Math.round), b, j ? 'Auf die andere Seite der Rampe, genau gegenüber.' : 'Neben die hohe Hälfte der Rampe, Ecke an Ecke mit der Säule dahinter.');
      if (p.fall) { // Gitter: jede zweite Lage ein langer Stein quer vor den Schacht, die Lücken sind kleiner als die Murmel
        for (const f of p.schacht.slice(0, 2)) stapel(f, b, 'Teil vom Fallturm.');
        const l = []; for (let z = 0; z < b; z++) { const n = z - u - 3, quer = n >= 0 && n % 2 === 0 ? n / 2 % 2 : -1; [0, 1].forEach(k => { const [m, s] = p.gitter[k]; l.push(k === quer ? { part: 'brick-2x4', pos: [Math.min(m[0], s[0]), Math.min(m[1], s[1]), z * 3], rot: m[0] === s[0] ? 90 : 0 } : { part: 'brick-2x2', pos: [...s, z * 3], rot: 0 }); }); }
        add('Gitter', 'Vorne vor den Schacht.', l); steps.at(-1).satz = true; }
      add('Der Trichter', `Die Füße stehen auf den beiden Säulen neben der Rampe. Der Einlauf zeigt nach ${richt}.`, [p.a]); last = 'den Einlauf vom Trichter'; return;
    }
    const e = feld(p.end, p.out);
    if (p.k === 'H') { stapel(e, b, ende, feld(p.end, p.out, 3)); add('Rampe', `Den Hügel hoch: Die hohe Seite kommt an ${last}.`, [p.a]); last = 'die tiefe Seite der Rampe'; }
    else if (p.k === 'R') { if (skip !== i) stapel(e, b, ende); add('Rampe', b ? `Die tiefe Seite kommt an ${last}. Sie steht auf der Säule.` : `Die tiefe Seite kommt an ${last}.`, [p.a]); last = 'die hohe Seite der Rampe'; }
    else if (p.k === 'a') {
      const f = feld(p.in, p.dir, -1), m = [0, 1].map(j => p.out[j] ? e[j] : f[j]);
      const ecke = p.dir[0] ? [e[0], f[1]] : [f[0], e[1]];
      if (b) {
        stapel(e, b, ende);
        add('Abstandsstein', 'Ein kleiner Stein unten an die Säule. Er zeigt, wo die nächste Säule hinkommt.', [{ part: 'brick-2x2', pos: [...ecke, 0], rot: 0 }]);
        const lang = next && next.k === 'R' && next.a.pos[2] / 3 === b ? feld(next.end, next.out) : null;
        stapel(f, b, `An den Abstandsstein, nach ${richt}.`, lang); if (lang) skip = i + 1;
      }
      add('Großer Bogen', b ? `Auf die beiden Säulen. Eine Öffnung an ${last}, die andere zeigt nach ${richt}.` : `An ${last}. Die andere Öffnung zeigt nach ${richt}.`, [p.a]); last = 'den Bogen';
    }
    else if (p.k === 'y') { // Säule unter der Einlaufhälfte, der Auslauf darf frei über einen Kreisel ragen
      const c = [1, 3, 5].map(y => turnXY(p.a, 1, y)).sort((q, r) => Math.hypot(q[0] - p.in[0], q[1] - p.in[1]) - Math.hypot(r[0] - p.in[0], r[1] - p.in[1])).map(q => q.map(v => Math.round(v - 1)));
      const amEnde = spec.yEnde && up[i - 1]?.k !== 't' && up[i - 1]?.k !== 'y'; // ohne Kreisel darunter: Säule direkt an das Teil davor
      stapel(c[1], b, amEnde ? ende : `Neben ${last}.`, amEnde ? c[2] : c[0]); if (amEnde) stapel(c[0], b, 'Direkt daneben, genauso hoch.');
      add('Gelbe Wendekurve', `${b ? 'Auf die Säule. ' : ''}Eine Öffnung kommt an ${last}.`, [p.a]); last = 'die gelbe Kurve';
    }
    else if (p.k === 't' && up.slice(0, i).some(o => o.k === 't' && o.a.part === p.a.part && o.a.rot === p.a.rot && o.a.pos[0] === p.a.pos[0] && o.a.pos[1] === p.a.pos[1] && o.a.pos[2] === p.a.pos[2] - 6)) {
      const f = p.a.part === 'turn-b' ? 'blaue' : 'rote'; add(`Noch eine ${f} Kurve`, `Genau auf die ${f} Kurve darunter. So wächst der Kreisel.`, [p.a]); last = 'die hohe Seite der Wendekurve';
    }
    else if (p.k === 't') {
      const q = [p.a.pos[0], p.a.pos[1]], c = [2, 4].map(y => turnXY({ ...p.a }, 1, p.a.part === 'turn-b' ? y + 1 : y - 1).map(v => Math.round(v - 1)));
      const tief = p.a.part === 'turn-b' ? [c[1], c[0]] : c; stapel(tief[0], b, ende, tief[1]);
      add(p.a.part === 'turn-b' ? 'Blaue Wendekurve' : 'Rote Wendekurve', `${b ? 'Auf die Säule. ' : ''}Die tiefe Seite kommt an ${last}.`, [p.a]); last = 'die hohe Seite der Wendekurve';
    }
    else { if (skip !== i) stapel(e, b, ende);
      add(p.k === 'start' ? 'Der Start' : p.k === 'S' ? 'Gerade' : 'Kurve', p.k === 'start' ? `Ganz oben drauf. Offen zur Bahn.` : p.k === 'S' ? `An ${last}.` : `An ${last}. Die andere Öffnung zeigt nach ${richt}.`, [p.a]); last = p.k === 'S' ? 'die Gerade' : 'die Kurve'; }
  }
  if (spec.arm) { // Kreuzungsfeld liegt fest, danach folgt der flache Auslauf nach außen
    const o = spec.kreuz.map((v, i) => v - way[x0].a.pos[i]), ab = [], x1 = way.findLastIndex(p => p.k === 'X');
    let an = 'die Kreuzung'; way.slice(x1 + 1).forEach(p => {
      const a = `zeigt nach ${wort(p.out || p.dir)}.`;
      if (p.k === 'G' && spec.stopp) { // Ziel ohne Endstück: Gerade mit zwei Steinen davor
        const f = { ...p.a, part: 'track-straight' }; ab.push({ ziel: 1, title: 'Das Ziel', hint: `An ${an}.`, parts: [f] });
        ab.push({ title: 'Stopper', hint: 'Zwei Steine aufeinander, dicht vor die Öffnung. Hier bleibt die Murmel liegen.', parts: [0, 3].map(z => ({ part: 'brick-2x2', pos: [f.pos[0] + 2 * p.dir[0], f.pos[1] + 2 * p.dir[1], z], rot: 0 })) });
      } else if (p.k === 'G') ab.push({ ziel: 1, title: 'Das Ziel', hint: `An ${an}.`, parts: [p.a] });
      else { ab.push({ title: p.k === 'S' ? 'Gerade' : 'Großer Bogen', hint: `An ${an}.${p.k === 'S' ? '' : ' Die andere Öffnung ' + a}`, parts: [p.a] }); an = p.k === 'S' ? 'die Gerade' : 'den Bogen'; }
    });
    const mv = l => l.map(q => ({ ...q, parts: q.parts.map(a => ({ ...a, pos: [a.pos[0] + o[0], a.pos[1] + o[1], a.pos[2]] })) }));
    return { ab: mv(ab), auf: mv(steps), mitte: mv(way.slice(x0, x1 + 1).map(p => ({ parts: [p.a] }))).flatMap(q => q.parts) };
  }
  // Mitten auf die Platte schieben, Nummern vergeben
  const all = steps.flatMap(s => s.parts), lo = [0, 1].map(i => Math.min(...all.map(a => a.pos[i]))), hi = [0, 1].map(i => Math.max(...all.map(a => a.pos[i] + foot(a)[i]))), off = [0, 1].map(i => Math.floor((32 - hi[i] - lo[i]) / 2));
  let n = 0; for (const s of steps) s.parts = s.parts.map(a => ({ uid: `p${++n}`, part: a.part, pos: [a.pos[0] + off[0], a.pos[1] + off[1], a.pos[2]], rot: a.rot }));
  const { id, name, tags, note, view, spots, rev } = spec, u = t => steps.findLast(s => s.title === t).parts[0].uid;
  const b = { id, name, level: n <= 20 ? 1 : n <= 40 ? 2 : n <= 60 ? 3 : n <= 100 ? 4 : 5, set: 'set-504', tags, bridge: true, ...(note && { note }), ...(rev && { rev }), status: 'draft', ...(view != null && { view }), steps, start: { uid: u('Der Start') }, goal: { uid: u('Das Ziel') }, spots, realTest: null };
  if (leise) return b;
  save(b);
}
// Baugruppen ab Stufe 5: Säule und Bahnteil werden erst einzeln zusammengesteckt und dann als Ganzes hingestellt
const ALT = ['bahn-16', 'bahn-17', 'bahn-18', 'bahn-19']; // gab es schon mit Einzelschritten: alte Schrittnummern umrechnen
export function gruppen(b) {
  const st = b.steps, out = [], neu = [], hoch = a => a.pos[2] + Math.round(T[a.part].h * 3), stein = s => /^(brick|plate)/.test(s.parts[0].part);
  const zellen = (a, f) => { const o = []; for (let x = f[0]; x < f[0] + f[2]; x++) for (let y = f[1]; y < f[1] + f[3]; y++) o.push(turnXY(a, x + .5, y + .5).map(Math.floor).join()); return o; };
  const auf = (a, c) => { if (hoch(c) !== a.pos[2] || !T[c.part].top) return false; const t = T[a.part], n = zellen(c, T[c.part].top); return [t.sock || [0, 0, t.w, t.d], ...(t.sock2 ? [t.sock2] : [])].some(f => zellen(a, f).some(z => n.includes(z))); }, was = { 'track-ramp': 'Rampe', 'track-straight': 'Gerade', 'track-arc': 'Bogen', 'track-end': 'Start', 'turn-a': 'Gelbe Kurve', 'turn-b': 'Blaue Kurve', 'turn-c': 'Rote Kurve', funnel: 'Trichter' };
  for (let i = 0; i < st.length;) {
    // Wegsteine (bis zu 3) und Turmringe (4 Steine auf einer Lage) sind ein Schritt
    { const flach = s => s && s.parts.every(a => /^brick/.test(a.part) && a.pos[2] === st[i].parts[0].pos[2]) && s.area === st[i].area, daran = s => /^Direkt daran, nach/.test(s.hint); let e = i + 1, neuS = null;
      if (i && flach(st[i]) && st[i].parts.length === 1 && (daran(st[i]) || /^Ein Wegstein/.test(st[i].hint))) { while (e < i + 3 && flach(st[e]) && st[e].parts.length === 1 && daran(st[e])) e++;
        const l = st.slice(i, e), weg = l.filter(daran).map(s => s.hint.match(/nach \w+/)[0]).filter((r, k, q) => r !== q[k - 1]).join(', dann ');
        if (l.length > 1) neuS = { area: l[0].area, title: `${zahl(l.length)} Wegsteine`, hint: daran(l[0]) ? `Direkt daran: ${weg}.` : `Flach auf die Platte: ${weg}. Sie zeigen, wo das Ziel hinkommt.` }; }
      else if (/Turm$|turm$/.test(st[i].area || '') && flach(st[i])) { while (flach(st[e]) && st.slice(i, e + 1).flatMap(s => s.parts).length <= 4) e++; const l = st.slice(i, e);
        if (l.length > 1) neuS = { area: l[0].area, title: l[0].title === 'Hier entsteht der Turm' ? l[0].title : 'Vier lange Steine', hint: [...new Set(l.map(s => s.hint))].join(' ') }; }
      if (neuS) { for (; i < e; i++) { neu.push(out.length + 1); (neuS.parts ??= []).push(...st[i].parts); } out.push(neuS); continue; } }
    let j = i; while (j < st.length && j - i < 7 && stein(st[j]) && st[j].area === st[i].area) j++;
    const p = st[j], P = p?.parts[0]; let von = j;
    if (p && !stein(p) && p.parts.length === 1 && p.area === st[i].area && was[P.part]) { // rückwärts alles mitnehmen, was dieses Teil trägt
      const drin = [P], nimm = s => s.title === 'Abstandsstein' ? P.part === 'track-arc' : drin.some(a => s.parts[s.parts.every(c => c.pos[0] === s.parts[0].pos[0] && c.pos[1] === s.parts[0].pos[1]) ? 'some' : 'every'](c => auf(a, c)));
      while (von > i && nimm(st[von - 1])) drin.push(...st[--von].parts);
      while (von < j && st[von].title === 'Abstandsstein') von++;
    }
    if (i < von) { neu.push(out.length + 1); out.push(st[i++]); continue; }
    // gleiche Wendekurven darauf gehören dazu
    let k = j + 1; const kurven = [p]; while (st[k] && st[k].parts.length === 1 && st[k].area === p.area && st[k].parts[0].part === P.part && /^turn/.test(P.part) && kurven.length < 3 && auf(st[k].parts[0], st[k - 1].parts[0])) kurven.push(st[k++]);
    const unten = st.slice(i, j).filter(s => s.title !== 'Abstandsstein'), n = new Set(unten.map(s => s.parts[0].pos.slice(0, 2).join())).size;
    for (let x = i; x < k; x++) neu.push(out.length + 1);
    if (!unten.length && kurven.length < 2) { out.push(p); i = k; continue; }
    const parts = [...unten, ...kurven].flatMap(s => s.parts), name = kurven.length > 1 ? `${zahl(kurven.length)} ${{ 'turn-a': 'gelbe', 'turn-b': 'blaue', 'turn-c': 'rote' }[P.part]} Kurven` : was[P.part];
    const saul = !unten.length ? '' : unten.every(u => /^plate/.test(u.parts[0].part)) ? (unten[0].parts.length > 1 ? ' mit zwei Platten' : ' mit Platte') : unten.some(s => hoch(s.parts.at(-1)) - s.parts[0].pos[2] > 3) ? (n > 1 ? ` mit ${zahl(n).toLowerCase()} Säulen` : ' mit Säule') : n > 1 ? ' mit Steinen' : parts.length > 2 || /^brick/.test(unten[0].parts[0].part) ? ' mit Stein' : ' mit Platte';
    const wohin = P.part === 'track-end' ? unten[0].hint.replace('Steckt sie aufeinander. ', '') + ' Offen zur Bahn.' : p.hint.replace(/(Auf die Säule|Auf die beiden Säulen|Sie steht auf der Säule|Ganz oben drauf)\. ?/g, '').replace('Die Füße stehen auf den beiden Säulen neben der Rampe.', 'Auf jede Seite der Rampe kommt eine Säule.').trim();
    out.push({ ...(p.area && { area: p.area }), title: name + saul, hint: wohin, gruppe: true, parts }); i = k;
  }
  return { ...b, ...(ALT.includes(b.id) && { umzug: [neu] }), steps: out };
}
// Zweiter Durchgang: mehrere gleichartige Schritte hintereinander werden ein Schritt (satz)
export function buendeln(b) {
  const st = b.steps, out = [], neu = [], stein = a => /^(brick|plate)/.test(a.part), nurStein = s => s.parts.every(stein), bahn = s => s.parts.filter(a => !stein(a)), wort2 = n => zahl(n).toLowerCase();
  const weg = s => nurStein(s) && s.parts.every(a => a.pos[2] === 0) && /^(Direkt daran|Ein Wegstein|Flach auf die Platte: nach|Damit geht es los\. Ganz in die Ecke)/.test(s.hint);
  const boden = s => !s.gruppe && s.parts.every(a => !stein(a) && a.pos[2] === 0 && a.part !== 'track-cross'), dran = s => /^(An |Die tiefe Seite kommt an)/.test(s.hint);
  const gerade = s => s.gruppe && !s.fest && bahn(s).length === 1 && bahn(s)[0].part === 'track-straight', saeule = s => !s.fest && nurStein(s) && !s.gruppe && !weg(s) && s.title !== 'Stopper' && !/Turm$|turm$/.test(s.area || '');
  const teile = l => l.reduce((n, s) => n + s.parts.length, 0), folge = (i, ok, max, menge) => { let e = i + 1; while (e < st.length && e - i < max && st[e].area === st[i].area && ok(st[e]) && teile(st.slice(i, e + 1)) <= menge) e++; return e; };
  for (let i = 0; i < st.length;) {
    const s = st[i], t = st[i + 1]; let e = i + 1, m = null;
    if (s.fest) { neu.push(out.length + 1); out.push(s); i++; continue; }
    if (weg(s)) { e = folge(i, x => weg(x) && /^Direkt daran/.test(x.hint), 6, 6); const l = st.slice(i, e), r = l.flatMap(x => x.hint.match(/nach \w+/g) || []).filter((x, k, q) => x !== q[k - 1]).join(', dann '), los = /Ganz in die Ecke/.test(s.hint);
      m = { title: `${zahl(teile(l))} Wegsteine`, hint: los ? `${s.hint} Von dort weiter: ${r}.` : /Wegstein|Sie zeigen/.test(s.hint) ? `Flach auf die Platte: ${r}. Sie zeigen, wo das Ziel hinkommt.` : `Direkt daran: ${r}.` }; }
    else if (boden(s)) { e = folge(i, x => boden(x) && dran(x), 5, 18); m = { title: s.title === 'Das Ziel' ? 'Das Ziel und der Weg dahin' : 'Ein Stück Bahn', hint: `${s.hint.replace(' Alle hintereinander.', '')} Dann der Reihe nach weiter, wie im Bild.`, satz: true }; }
    else if (gerade(s)) { e = folge(i, gerade, 4, 50); const l = st.slice(i, e), stufe = l.some(x => /Stufe/.test(x.hint)); m = { title: stufe ? `Treppe aus ${wort2(l.length)} Geraden` : `${zahl(l.length)} Geraden mit Säulen`, hint: `${s.hint.replace(' Hier ist eine kleine Stufe.', '')} Baut sie einzeln und stellt sie hintereinander.${stufe ? ' Es geht in kleinen Stufen nach oben.' : ''}`, satz: true }; }
    else if (/So kann die Murmel nicht heraus/.test(s.hint) && t?.title === 'Trichter mit zwei Säulen' && t.area === s.area) { e = i + 2; m = { title: 'Trichter mit drei Säulen', hint: `Eine Säule steht an der hohen Seite der Rampe, damit die Murmel nicht herausrollt. ${t.hint}`, satz: true }; }
    else if (s.title === 'Rampe' && /^Start mit/.test(t?.title || '') && t.area === s.area) { e = i + 2; m = { title: 'Rampe und Start', hint: `${s.hint} An ihre hohe Seite kommt der Start auf seiner Säule.`, satz: true }; }
    else if (saeule(s)) { const nurUnten = x => saeule(x) && x.parts.every(a => a.pos[2] === 0 || x.parts[0].pos[2] === 0); // im Hochhaus verdecken sich die Steine sonst gegenseitig
      e = b.id === 'bahn-17' && !nurUnten(s) ? i + 1 : folge(i, b.id === 'bahn-17' ? nurUnten : saeule, 3, 24); const l = st.slice(i, e); m = { title: `${zahl(l.length)} Säulen`, hint: `${s.hint} Die anderen direkt daneben.`, satz: true };
      if (l.every(x => x.parts.length < 2)) Object.assign(m, { title: `${zahl(l.length)} Steine`, hint: `${s.hint} Der andere kommt direkt daran.` });
      if (b.id === 'bahn-17') Object.assign(m, { title: `${zahl(l.length)} Teile vom Erdgeschoss`, hint: 'Alles direkt auf die Platte. Schaut genau ins Bild.' }); }
    const l = st.slice(i, e); for (; i < e; i++) neu.push(out.length + 1);
    out.push(l.length < 2 ? s : { ...(s.area && { area: s.area }), ...m, parts: l.flatMap(x => x.parts) });
  }
  return { ...b, ...(b.umzug && { umzug: [...b.umzug, neu] }), steps: out };
}
// Nebeneinander stehende Säulen halten sich gegenseitig (R13): Sie kommen in denselben Schritt, einige Lagen liegen quer über beide
const HOCH = 4, block = a => { const [w, d] = foot(a), o = []; for (let x = 0; x < w; x += 2) for (let y = 0; y < d; y += 2) o.push([a.pos[0] + x, a.pos[1] + y]); return o; };
const gross = a => /^brick-2x[24]$/.test(a.part), ort = q => q.join();
function saeulen(parts) { // Stapel gleicher Grundfläche ab der Platte
  const m = new Map(); for (const a of parts.filter(gross)) { const k = [a.pos[0], a.pos[1], ...foot(a)].join(); m.has(k) ? m.get(k).push(a) : m.set(k, [a]); }
  return [...m.values()].filter(l => l.length >= HOCH && l.some(a => !a.pos[2])).map(l => ({ l, felder: block(l[0]), h: l.length }));
}
const kanten = (a, b) => a.felder.flatMap(p => b.felder.filter(q => Math.abs(p[0] - q[0]) + Math.abs(p[1] - q[1]) === 2 && (p[0] === q[0] || p[1] === q[1])).map(q => [p, q]));
function verzahnen(parts, frei, uid) {
  const S = saeulen(parts), paare = []; S.forEach((a, i) => S.slice(i + 1).forEach(b => { const k = kanten(a, b); if (k.length) paare.push({ k, h: Math.min(a.h, b.h) }); }));
  if (!paare.length) return parts;
  let rest = [...parts]; const oben = Math.min(...paare.map(p => p.h)) - 1;
  // Paare auf zwei Sorten Lagen verteilen, damit auch eine lange Reihe durchgehend verbunden ist
  const sorte = [[], []]; for (const p of paare) { const n = l => l.some(q => q.k.flat().some(f => p.k.flat().some(g => ort(f) === ort(g)))); sorte[!n(sorte[0]) ? 0 : 1].push(p); }
  // Ganz oben, sehr hohe Säulen (ab 9 Steinen) auch in der Mitte. So bleiben darunter glatte Stapel, die man zählen kann
  const lagen = [oben, ...(oben > 7 && parts.length < 40 ? [oben >> 1] : [])].flatMap(z => [[z, sorte[0]], [z - 1, sorte[1]]]);
  for (const [z, l] of lagen) {
    if (!l.length) continue;
    const lage = rest.filter(a => gross(a) && a.pos[2] === z * 3 && S.some(s => s.l.includes(a))), offen = new Map(lage.flatMap(a => block(a).map(f => [ort(f), f]))), neu = [];
    const lang = (p, q) => { offen.delete(ort(p)); offen.delete(ort(q)); neu.push({ part: 'brick-2x4', pos: [Math.min(p[0], q[0]), Math.min(p[1], q[1]), z * 3], rot: p[1] === q[1] ? 0 : 90 }); };
    for (const { k } of l) for (const [p, q] of k) if (offen.has(ort(p)) && offen.has(ort(q))) lang(p, q);
    if (!neu.length) continue;
    for (const a of lage) { const f = block(a); if (f.length === 2 && f.every(q => offen.has(ort(q)))) { f.forEach(q => offen.delete(ort(q))); neu.push({ part: a.part, pos: a.pos, rot: a.rot }); } }
    for (const f of [...offen.values()]) if (offen.has(ort(f))) { const q = [[2, 0], [0, 2], [-2, 0], [0, -2]].map(([x, y]) => [f[0] + x, f[1] + y]).find(q => offen.has(ort(q))); if (q) lang(f, q); else { offen.delete(ort(f)); neu.push({ part: 'brick-2x2', pos: [...f, z * 3], rot: 0 }); } }
    const mehr = neu.filter(a => a.part === 'brick-2x4').length - lage.filter(a => a.part === 'brick-2x4').length; if (mehr > frei.n) continue; // nicht genug lange Steine im Set
    frei.n -= mehr; rest = rest.filter(a => !lage.includes(a)).concat(neu.map(a => ({ uid: uid(), ...a })));
  }
  return rest;
}
export function verbund(b) {
  const st = b.steps, n = st.length, S = st.map(s => s.gruppe ? saeulen(s.parts) : []), nah = (i, j) => S[i].some(a => S[j].some(c => kanten(a, c).length));
  // Günstigste Aufteilung: möglichst keine Säule ohne verbundenen Nachbarn, aber nicht zu viele Teile auf einmal
  const kosten = (i, j) => {
    const l = st.slice(i, j), t = l.flatMap(s => s.parts).length;
    if (l.length > 1 && (l.length > (l.every(s => /^Gerade/.test(s.title)) ? 4 : t < 29 ? 3 : 2) || t > 46 || l.some((s, k) => !s.gruppe || s.area !== l[0].area || k && !nah(i + k - 1, i + k)) || new Set(l.flatMap(s => s.parts.map(a => a.part))).size > 6)) return 1e9;
    const innen = S.slice(i, j).flat(), nachbar = [...(S[i - 1] || []), ...innen, ...(S[j] || [])];
    return 1 + Math.max(0, t - 26) * .06 + innen.filter(a => nachbar.some(c => c !== a && kanten(a, c).length) && !innen.some(c => c !== a && kanten(a, c).length)).length * 2;
  };
  const best = [0], von = []; for (let j = 1; j <= n; j++) { best[j] = 1e9; for (let i = Math.max(0, j - 4); i < j; i++) { const k = best[i] + kosten(i, j); if (k < best[j] - 1e-9) { best[j] = k; von[j] = i; } } }
  const teile = []; for (let j = n; j; j = von[j]) teile.unshift([von[j], j]);
  const alle = st.flatMap(s => s.parts), frei = { n: b.level > 5 ? 999 : T['brick-2x4'].q - alle.filter(a => a.part === 'brick-2x4').length };
  let nr = Math.max(...alle.map(a => +a.uid.slice(1))); const uid = () => `p${++nr}`, neu = [], steps = [];
  for (const [i, j] of teile) {
    const l = st.slice(i, j); for (let k = i; k < j; k++) neu.push(steps.length + 1);
    const parts = verzahnen(l.flatMap(s => s.parts), frei, uid), fest = parts.some(a => !l.some(s => s.parts.includes(a)));
    if (l.length < 2 && !fest) { steps.push(l[0]); continue; }
    parts.sort((a, c) => a.pos[2] - c.pos[2]);
    const kurz = l.map(s => s.title.replace(/ mit .*/, '')), gerade = kurz.every(k => k === 'Gerade'), stufe = l.some(s => /Stufe/.test(s.hint)), hint = l[0].hint.replace(' Hier ist eine kleine Stufe.', '');
    const title = l.length < 2 ? l[0].title : gerade ? (stufe ? `Treppe aus ${zahl(l.length).toLowerCase()} Geraden` : `${zahl(l.length)} Geraden mit Säulen`) : l.length < 3 ? `${kurz[0]} und ${kurz[1]}` : `${zahl(l.length)} Bahnteile mit Säulen`;
    steps.push({ ...(l[0].area && { area: l[0].area }), title, hint: `${hint}${stufe ? ' Es geht in kleinen Stufen nach oben.' : ''}${fest ? ' Einige Steine liegen quer über zwei Säulen, damit nichts wackelt.' : ''}`, satz: true, fest: true, parts });
  }
  return { b: { ...b, steps }, neu };
}
// Fertige Schritte ab Stufe 5. Der gespeicherte Stand wird von der alten Aufteilung auf die neue umgerechnet
function fertig(b) {
  const g = gruppen(b), alt = buendeln({ ...g, umzug: g.umzug || [] }); if (b.id === 'bahn-17') return buendeln(g);
  const v = verbund(g), neu = buendeln({ ...v.b, umzug: [] }), a = alt.umzug.at(-1), z = v.neu.map(k => neu.umzug[0][k - 1]);
  if (!v.b.steps.some(s => s.fest)) return buendeln(g);
  const um = alt.steps.map((_, k) => Math.min(...z.filter((_, i) => a[i] === k + 1)));
  for (const s of neu.steps) delete s.fest;
  return { ...neu, umzug: g.umzug ? [...alt.umzug, um] : [um] };
}
// Bis Stufe 4: Zwei hohe gleiche Säulen direkt nebeneinander bekommen oben einen langen Stein quer darüber (R13)
function quer(b) {
  const k = b.steps.findIndex((s, i) => /genauso hoch/.test(s.hint) && s.parts.length > 4 && s.parts.length === b.steps[i - 1].parts.length && [s, b.steps[i - 1]].every(x => x.parts.every(a => a.part === 'brick-2x2')));
  if (k < 0 || b.steps.flatMap(s => s.parts).filter(a => a.part === 'brick-2x4').length >= T['brick-2x4'].q) return b;
  const l = [b.steps[k - 1], b.steps[k]].map(s => ({ ...s, title: `Säule aus ${zahl(s.parts.length - 1).toLowerCase()} kleinen Steinen`, parts: s.parts.slice(0, -1) })), [p, q] = [k - 1, k].map(i => b.steps[i].parts.at(-1));
  const stein = { uid: p.uid, part: 'brick-2x4', pos: [Math.min(p.pos[0], q.pos[0]), Math.min(p.pos[1], q.pos[1]), p.pos[2]], rot: p.pos[1] === q.pos[1] ? 0 : 90 };
  const steps = [...b.steps.slice(0, k - 1), ...l, { title: 'Ein langer Stein', hint: 'Quer über beide Säulen. Er hält sie zusammen.', parts: [stein] }, ...b.steps.slice(k + 1)];
  return { ...b, umzug: [b.steps.map((_, i) => i <= k ? i + 1 : i + 2)], steps };
}
// Wie beim Hausbau (R15): Alle Säulen eines Abschnitts werden eine Mauer, Ebene für Ebene mit versetzten Fugen. Die Bahnteile kommen danach oben drauf
// ab: Zahl der Schritte davor, die bleiben. Dann wird alles danach eine Mauer, Wegsteine fallen weg, und die Bahnteile kommen bereichsweise oben drauf
function ebenen(b, area, ab, sortieren = !!ab) {
  if (ab) b = { ...b, steps: b.steps.map((s, i) => i >= ab && s.parts.every(a => /^brick/.test(a.part) && !a.pos[2]) && /weg|mittlerer|langer/i.test(s.title) ? { ...s, parts: [] } : s) };
  const von = ab ?? b.steps.findIndex(s => s.area === area), davor = b.steps.slice(0, von), rest = b.steps.slice(von), teile = rest.flatMap(s => s.parts), hoehe = new Map(), feld = k => k.split(',').map(Number), seiten = [[2, 0], [0, 2], [-2, 0], [0, -2]];
  if (!ab && rest.some(s => s.area !== area)) throw Error(`${b.id}: nach „${area}“ kommt noch etwas anderes`);
  for (const a of teile.filter(gross)) for (const f of block(a)) hoehe.set(ort(f), Math.max(hoehe.get(ort(f)) || 0, a.pos[2] / 3 + 1));
  const nachbarn = k => { const [x, y] = feld(k); return seiten.map(([u, v]) => ort([x + u, y + v])); };
  let zufall = 7; const wuerfel = () => (zufall = zufall * 16807 % 2147483647) / 2147483647;
  const mauer = () => { // je Ebene die beste von vielen Verlegungen: wenige kleine Steine, Fugen anders als darunter
    const alter = new Map(), out = []; for (let z = 0; z < Math.max(...hoehe.values()); z++) {
      const da = [...hoehe].filter(([, h]) => h > z).map(([k]) => k), menge = new Set(da), paare = da.flatMap(k => nachbarn(k).slice(0, 2).filter(q => menge.has(q)).map(q => [k, q])); let best = null;
      for (let n = 0; n < 1500; n++) {
        const weg = new Set(), l = []; let note = 0;
        for (const p of paare.map(p => [p, Math.min(4, alter.get(p.join()) ?? 3) + wuerfel() * 5]).sort((a, c) => c[1] - a[1]).map(q => q[0])) if (!weg.has(p[0]) && !weg.has(p[1])) { weg.add(p[0]); weg.add(p[1]); l.push(p); note += Math.min(4, alter.get(p.join()) ?? 3); }
        const klein = da.filter(k => !weg.has(k)); note -= klein.length * 4; if (!best || note > best.note) best = { note, l, klein };
      }
      for (const p of paare) alter.set(p.join(), (alter.get(p.join()) ?? 2) + 1); for (const p of best.l) alter.set(p.join(), 0);
      out.push([...best.l.map(([p, q]) => ({ part: 'brick-2x4', pos: [...feld(p), z * 3], rot: feld(p)[1] === feld(q)[1] ? 0 : 90 })), ...best.klein.map(k => ({ part: 'brick-2x2', pos: [...feld(k), z * 3], rot: 0 }))].sort((a, c) => a.pos[1] - c.pos[1] || a.pos[0] - c.pos[0]));
    }
    return out;
  };
  // Ganze Anlage: Turm für Turm, erst der Weg ins Ziel, dann der Turm, wenn die Reihenfolge baubar ist
  const turm = s => (s.area || '').split(':')[0], reihe = [...new Set(rest.map(turm))], sortiert = ab ? reihe.flatMap(t => rest.filter(s => turm(s) === t)) : rest;
  const oben = (sortieren ? sortiert : rest).flatMap(s => s.parts).filter(a => !gross(a)), bahnen = [], wo = new Map(rest.flatMap(s => s.parts.map(a => [a, sortieren ? turm(s) : s.area]))); for (const a of oben) { const l = bahnen.at(-1); if (!l || wo.get(l[0]) !== wo.get(a) || l.filter(c => !/^plate/.test(c.part)).length >= 4 && !/^plate/.test(l.at(-1).part)) bahnen.push([a]); else l.push(a); }
  if (ab) for (let i = bahnen.length - 1; i > 0; i--) if (bahnen[i].length < 2 && wo.get(bahnen[i][0]) === wo.get(bahnen[i - 1][0])) bahnen[i - 1].push(...bahnen.splice(i, 1)[0]); // einzelner Rest kommt zum vorigen Schritt
  const bau = lagen => { let nr = Math.max(...b.steps.flatMap(s => s.parts).map(a => +a.uid.slice(1))); return { ...b, steps: [...davor,
    ...lagen.map((l, z) => ({ area, title: `Ebene ${z + 1}`, ebene: z + 1, hint: z ? 'Auf die Ebene darunter. Die Steine liegen anders als darunter, so hält alles fest zusammen.' : 'Flach auf die Platte. Das ist der Grundriss der Mauer.', satz: true, parts: l.map(a => ({ uid: `p${++nr}`, ...a })) })),
    ...bahnen.map(l => ({ area: wo.get(l[0]), title: l.length < 2 && ab ? 'Ein Bahnteil' : l.length < 2 ? 'Der Start' : `${zahl(l.filter(a => !/^plate/.test(a.part)).length)} Bahnteile`, hint: l.length < 2 && !ab ? 'Ganz oben drauf. Offen zur Bahn.' : `Oben auf die Mauer, der Reihe nach wie im Bild.${l.some(a => /^plate/.test(a.part)) ? ' Die flachen Platten kommen unter die Geraden.' : ''}`, satz: true, parts: l }))] }; };
  // Lücken füllen, bis alles eine Mauer ist
  const klein = () => [...Array(Math.max(...hoehe.values()))].map((_, z) => [...hoehe].filter(([, h]) => h > z).map(([k]) => ({ part: 'brick-2x2', pos: [...feld(k), z * 3], rot: 0 })));
  const gruppe = () => { const m = new Map(); let n = 0; for (const k of hoehe.keys()) if (!m.has(k)) { const l = [k]; m.set(k, n); while (l.length) for (const q of nachbarn(l.pop())) if (hoehe.has(q) && !m.has(q)) { m.set(q, n); l.push(q); } n++; } return { m, n }; };
  const fehler = () => check(bau(klein())).err.filter(e => !/R7|R8|R9/.test(e));
  if (fehler().length) { if (sortieren) return ebenen(b, area, ab, false); throw Error(fehler().slice(0, 3).join('\n')); }
  for (let neu = true; neu && gruppe().n > 1;) { neu = false; const { m } = gruppe(), kand = [...new Set([...hoehe.keys()].flatMap(nachbarn))].filter(k => !hoehe.has(k)).map(k => ({ k, g: new Set(nachbarn(k).filter(q => m.has(q)).map(q => m.get(q))).size, h: Math.min(...nachbarn(k).filter(q => hoehe.has(q)).map(q => hoehe.get(q))) })).filter(c => c.g > 1).sort((a, c) => c.g - a.g || c.h - a.h);
    suche: for (const c of kand) for (let h = c.h; h > (ab ? 0 : 3); h--) { hoehe.set(c.k, h); if (!fehler().length) { neu = true; break suche; } hoehe.delete(c.k); } }
  // Schmale hohe Einzelsäulen verbreitern
  if (ab) for (let i = 0; i < gruppe().n; i++) for (let mehr = true; mehr;) { mehr = false; const l = [...gruppe().m].filter(q => q[1] === i).map(q => q[0]), h = Math.max(...l.map(k => hoehe.get(k))); if (h < 4 || l.length > 2) break;
    breit: for (const k of new Set(l.flatMap(nachbarn))) if (!hoehe.has(k)) for (let z = h; z > 1; z--) { hoehe.set(k, z); if (!fehler().length) { mehr = true; break breit; } hoehe.delete(k); } }
  const c = bau(mauer());
  for (let i = c.steps.length - 1; i > von; i--) { const s = c.steps[i], v = c.steps[i - 1]; if (s.ebene > 1 && s.parts.length < 3) { v.title += ` und ${s.ebene}`; v.parts.push(...s.parts); c.steps.splice(i, 1); } } // winzige Ebene kommt zur vorigen
  console.log(`${b.id}: Mauer mit ${hoehe.size} Feldern in ${gruppe().n} Stück, ${c.steps.map(s => s.parts.length)}`);
  // Höchstens 10 Steine auf einmal: Ebene in Abschnitte teilen, die nah beieinander liegen
  const mitte = a => { const f = block(a); return [0, 1].map(k => f.reduce((n, q) => n + q[k], 0) / f.length); }, weit = (p, q) => (p[0] - q[0]) ** 2 + (p[1] - q[1]) ** 2;
  const inseln = l => { const f = new Map(l.flatMap(a => block(a).map(q => [ort(q), a]))), offen = new Set(l); let n = 0; while (offen.size) { n++; const w = [offen.values().next().value]; offen.delete(w[0]); while (w.length) for (const q of block(w.pop()).flatMap(q => nachbarn(ort(q)))) { const a = f.get(q); if (a && offen.delete(a)) w.push(a); } } return n; };
  const teilen = (l, n = Math.ceil(l.length / 10)) => { const voll = 10; if (n < 2) return [l]; let best = null;
    for (let v = 0; v < 400; v++) { let z = l.map(a => [wuerfel(), mitte(a)]).sort((a, c) => a[0] - c[0]).slice(0, n).map(a => a[1]), g;
      for (let r = 0; r < 6; r++) { g = z.map(() => []); const wo = new Set();
        for (const [, a, k] of l.flatMap(a => z.map((m, k) => [weit(mitte(a), m), a, k])).sort((a, c) => a[0] - c[0])) if (!wo.has(a) && g[k].length < voll) { wo.add(a); g[k].push(a); }
        z = g.map((q, k) => q.length ? [0, 1].map(i => q.reduce((s, a) => s + mitte(a)[i], 0) / q.length) : z[k]); }
      const note = g.reduce((s, q, k) => s + q.reduce((t, a) => t + weit(mitte(a), z[k]), 0) + (q.length && inseln(q) - 1) * 500 + Math.max(0, 5 - q.length) * 100, 0); if (g.every(q => q.length) && (!best || note < best.note)) best = { note, g, z }; }
    if (l[0].pos[2] === 0 && best.g.some(q => inseln(q) > 1) && n < (ab ? 14 : 6)) return teilen(l, n + 1); // Grundriss: jeder Abschnitt hängt zusammen, kein Stein liegt einsam
    return best.g.map((q, k) => [best.z[k][0] + best.z[k][1] / 9, q]).sort((a, d) => a[0] - d[0]).map(a => a[1]); };
  // Viele Abschnitte: immer den nächsten nehmen, der am Gebauten liegt, angefangen am Weg
  const kette = (l, start) => { const o = [], offen = [...l], da = (start || davor.flatMap(s => s.parts)).flatMap(block); while (offen.length) { const d = q => Math.min(...q.flatMap(block).flatMap(f => da.map(g => Math.max(Math.abs(f[0] - g[0]), Math.abs(f[1] - g[1]))))); offen.sort((p, q) => d(p) - d(q)); const q = offen.shift(); o.push(q); da.push(...q.flatMap(block)); } return o; };
  // Zusammenhängende Abschnitte von einem Stein aus wachsen lassen, viele Versuche, wenige kleine Reste
  const wachsen = l => { const an = new Map(l.flatMap(a => block(a).map(q => [ort(q), a]))), nb = new Map(l.map(a => [a, [...new Set(block(a).flatMap(q => nachbarn(ort(q))).map(k => an.get(k)).filter(q => q && q !== a))]])); let best = null;
    for (let v = 0; v < 600; v++) { const offen = new Set(l), g = []; let note = 0;
      while (offen.size) { const grad = a => nb.get(a).filter(q => offen.has(q)).length, q = [[...offen].map(a => [grad(a) + wuerfel() * 1.5, a]).sort((p, q) => p[0] - q[0])[0][1]]; offen.delete(q[0]);
        while (q.length < 10) { const m = [0, 1].map(k => q.reduce((n, a) => n + mitte(a)[k], 0) / q.length), k = [...new Set(q.flatMap(a => nb.get(a)))].filter(a => offen.has(a)).map(a => [weit(mitte(a), m) * (1 + wuerfel() * .5) + grad(a) * 3, a]).sort((p, q) => p[0] - q[0])[0]; if (!k) break; offen.delete(k[1]); q.push(k[1]); }
        g.push(q); note += 40 + Math.max(0, 5 - q.length) * 12; const m = [0, 1].map(k => q.reduce((n, a) => n + mitte(a)[k], 0) / q.length); note += q.reduce((n, a) => n + weit(mitte(a), m), 0) * .08; }
      if (!best || note < best.note) best = { note, g }; }
    // Über dem Boden dürfen kleine Reste zum nächsten Abschnitt, dort sieht man genau, wo sie hingehören
    const g = best.g, nah = (p, q) => Math.min(...p.flatMap(a => q.map(c => weit(mitte(a), mitte(c)))));
    if (l[0].pos[2]) for (let q; (q = g.filter(p => p.length < 6).sort((a, c) => a.length - c.length).map(p => [p, g.filter(o => o !== p && o.length + p.length <= 10).sort((a, c) => nah(a, p) - nah(c, p))[0]]).find(x => x[1]));) { q[1].push(...q[0]); g.splice(g.indexOf(q[0]), 1); }
    const links = [...g].sort((p, q) => Math.min(...p.map(a => mitte(a)[0])) - Math.min(...q.map(a => mitte(a)[0])))[0]; return [links, ...kette(g.filter(q => q !== links), links)]; };
  const folgen = l => l.length < 2 ? [l] : l.flatMap((a, i) => folgen(l.filter((_, j) => j !== i)).map(r => [a, ...r]));
  const setze = wahl => { const neu = [], start = []; for (const s of c.steps) { start.push(neu.length + 1); if (!s.ebene) { neu.push(s); continue; } const g = s.ebene === 1 ? wahl : stuecke.get(s); g.forEach((parts, k) => neu.push({ ...s, title: g.length > 1 ? `${s.title}, ${k + 1} von ${g.length}` : s.title, parts })); } return { neu, start }; };
  const stuecke = new Map(c.steps.filter(s => s.ebene).map(s => [s, ab ? wachsen(s.parts) : teilen(s.parts)])), ordnung = (ab ? [kette(stuecke.get(c.steps[von]))] : folgen(stuecke.get(c.steps[von]))).find(w => w.every((q, i) => ab || !i || inseln(w.slice(0, i + 1).flat()) === 1) && !check({ ...c, steps: setze(w).neu }).err.length);
  if (!ordnung) throw Error(`${b.id}: ${check({ ...c, steps: setze(stuecke.get(c.steps[von])).neu }).err.slice(0, 4).join(' | ')}`);
  const { neu, start } = setze(ordnung); console.log(`${b.id}: Abschnitte ${neu.map(s => s.parts.length + (s.ebene && inseln(s.parts) > 1 ? '!' : ''))}`);
  // Alter Stand: wer schon an den Säulen baute, beginnt bei Ebene 1. Danach wurden die Ebenen geteilt
  return { ...c, steps: neu, umzug: [...(b.umzug || []), b.steps.map((_, i) => Math.min(i, von) + 1), start] };
}
// Wenige lange Steine so verteilen, dass sie möglichst viele Säulen verbinden (R17). Raum, Zahl der langen Steine und alles andere bleiben gleich
function verteilen(b, lang, ab = 0) { // ab: Steine aus den Schritten davor bleiben liegen
  const alle = b.steps.flatMap(s => s.parts), alt = b.steps.slice(ab).flatMap(s => s.parts).filter(gross), zahlLang = lang || alt.filter(a => a.part === 'brick-2x4').length, felder = new Map(), key = (f, z) => `${f[0]},${f[1]},${z}`;
  for (const a of alt) for (const f of block(a)) felder.set(key(f, a.pos[2] / 3), [f, a.pos[2] / 3]);
  const hoch = new Map(); for (const [f, z] of felder.values()) hoch.set(ort(f), Math.max(hoch.get(ort(f)) || 0, z + 1));
  const paare = [...felder.values()].flatMap(([f, z]) => [[2, 0], [0, 2]].map(([x, y]) => [f, [f[0] + x, f[1] + y], z]).filter(p => felder.has(key(p[1], z)))), fuge = p => ort(p[0]) + '|' + ort(p[1]), alleFugen = new Map(paare.map(p => [fuge(p), Math.min(hoch.get(ort(p[0])), hoch.get(ort(p[1])))]));
  let zufall = 5; const w = () => (zufall = zufall * 16807 % 2147483647) / 2147483647;
  const note = l => { const an = new Map([...hoch.keys()].map(k => [k, k])), wurzel = k => { while (an.get(k) !== k) k = an.get(k); return k; }, je = new Map(); let n = 0;
    for (const p of l) { an.set(wurzel(ort(p[0])), wurzel(ort(p[1]))); const f = fuge(p); je.has(f) ? je.get(f).push(p[2]) : je.set(f, [p[2]]); }
    const grund = new Set(); for (const k of hoch.keys()) { const q = wurzel(k); if (!grund.has(q)) grund.add(q); } n += grund.size * 100;
    for (const [f, h] of alleFugen) { const z = je.get(f) || []; n += h > 2 ? (z.length ? (h - 1 - Math.max(...z)) * 2 : 12 + h) : 0; if (h > 4) n += z.length > 1 && Math.max(...z) - Math.min(...z) > 1 ? 0 : 8; } return n; };
  let ist = [], n = note(ist), best = { l: ist, n }; const frei = (l, p) => !l.some(q => q[2] === p[2] && [q[0], q[1]].some(f => ort(f) === ort(p[0]) || ort(f) === ort(p[1])));
  for (let t = 0; t < 60000; t++) { const p = paare[Math.floor(w() * paare.length)]; let l = ist.filter(q => frei([q], p)); while (l.length >= zahlLang) l = l.filter((_, i, a) => i !== Math.floor(w() * a.length) ); l = [...l, p]; const m = note(l), warm = 12 * (1 - t / 60000) + .05; if (m < n || w() < Math.exp((n - m) / warm)) { ist = l; n = m; if (n < best.n) best = { l, n }; } }
  let nr = Math.max(...alle.map(a => +a.uid.slice(1))); const weg = new Set(best.l.flatMap(p => [key(p[0], p[2]), key(p[1], p[2])]));
  const neu = [...best.l.map(([p, q, z]) => ({ uid: `p${++nr}`, part: 'brick-2x4', pos: [...p, z * 3], rot: p[1] === q[1] ? 0 : 90 })), ...[...felder].filter(([k]) => !weg.has(k)).map(([, [f, z]]) => ({ uid: `p${++nr}`, part: 'brick-2x2', pos: [...f, z * 3], rot: 0 }))];
  console.log(`${b.id}: ${best.l.length} lange Steine verteilt, lose Paare ${losePaare(alt).size} -> ${losePaare(neu).size}`);
  return neu;
}
// Kreiselturm: die drei Türme an der Rückseite des Kreisels als ein Bau. Ebene 2 und 4 liegen quer über den Fugen und verbinden auch die Startsäule
function kreiselturm(b) {
  const stein = a => /^brick/.test(a.part), alt = b.steps.flatMap(s => s.parts), erster = b.steps.findIndex(s => s.parts.some(stein));
  if (alt.filter(stein).map(a => a.pos.join()).sort().join(' ') !== '12,19,0 12,19,12 12,19,3 12,19,6 12,19,9 15,13,0 15,17,0 15,17,12 15,17,3 15,17,6 15,17,9 7,19,0 7,19,12 7,19,15 7,19,3 7,19,6 7,19,9') throw Error('bahn-10: Türme stehen anders als erwartet');
  let nr = Math.max(...alt.map(a => +a.uid.slice(1))); const q = (part, x, y, z, rot = 0) => ({ uid: `p${++nr}`, part: `brick-${part}`, pos: [x, y, z * 3], rot });
  const neu = [q('2x4', 15, 13, 0, 90)];
  for (let z = 0; z < 5; z++) neu.push(...(z % 2 ? [q('2x2', 15, 17, z), q('2x4', 13, 19, z), q('2x4', 9, 19, z), q('2x2', 7, 19, z)] : [q('2x4', 15, 17, z, 90), q('2x3', 12, 19, z), q('2x4', 7, 19, z)]));
  neu.push(q('2x4', 7, 19, 5));
  return { ...b, steps: b.steps.map((s, i) => ({ ...s, parts: [...(i === erster ? neu : []), ...s.parts.filter(a => !stein(a))] })) };
}
// Brückenschlange: Unterbau neu verlegt. Bau unter den hohen Bögen, Startturm (auf Ebene 4 über den Tunnel hinweg verbunden), Säule der roten Kurve (unten und auf Ebene 2 angebunden), flache Reihe hinten
function schlange(b) {
  const stein = a => /^brick/.test(a.part), alt = b.steps.flatMap(s => s.parts), erster = b.steps.findIndex(s => s.parts.some(stein)); let nr = Math.max(...alt.map(a => +a.uid.slice(1)));
  const neu = [
    [0, '2x4 17 10', '2x4 17 12 90', '2x3 13 16', '2x3 16 16', '1x2 7 16 90', '2x3 8 16', '2x3 21 6 90', '2x2 21 9', '2x4 11 6', '2x4 15 6', '2x2 11 8', '2x2 11 12'],
    [1, '2x3 19 10', '2x4 17 10 90', '2x4 17 14 90', '2x2 13 16', '2x2 15 16', '2x3 7 16', '1x2 10 16 90', '1x2 21 6', '2x3 21 7 90', '2x4 11 6 90', '2x4 13 6', '2x2 17 6'],
    [2, '2x4 17 10', '2x4 17 12 90', '2x3 13 16', '2x3 16 16', '1x2 7 16 90', '2x3 8 16', '2x3 21 6 90', '1x2 21 9'],
    [3, '2x2 19 10', '2x2 17 10', '2x2 17 12', '2x2 17 14', '1x2 18 16 90', '2x4 14 16', '2x4 10 16', '2x3 7 16'],
    [4, '2x2 7 16', '2x2 9 16'],
  ].flatMap(([z, ...l]) => l.map(t => { const [p, x, y, rot = 0] = t.split(' '); return { uid: `p${++nr}`, part: `brick-${p}`, pos: [+x, +y, z * 3], rot: +rot }; }));
  return { ...b, steps: b.steps.map((s, i) => ({ ...s, parts: [...(i === erster ? neu : []), ...s.parts.filter(a => !stein(a))] })) };
}
// Hochhaus (R15): dieselben Teile, aber Lage für Lage. Bahnteile kommen in der Lage dazu, auf der sie stehen. Große Lagen werden geteilt
// ab: Schritte davor, die bleiben. Dann hat jede Lage je Turm einen eigenen Schritt. neu: neu verlegte Steine statt der alten
// einzeln: ein Turm nach dem anderen statt alle zusammen
function stockwerke(b, ab = 0, neu, einzeln) {
  const alt = b.steps, davor = alt.slice(0, ab), turm = new Map(), stock = z => alt.filter(s => Math.min(...alt.filter(q => q.area === s.area).flatMap(q => q.parts.map(a => a.pos[2]))) <= z).at(-1).area, vorher = new Set(davor.flatMap(s => s.parts)), alle = [...alt.flatMap(s => s.parts).filter(a => !vorher.has(a) && !(neu && gross(a))), ...(neu || [])], stein = a => /^brick/.test(a.part), steps = [...davor];
  if (ab) for (const s of alt) for (const a of s.parts) { turm.set(a, s.area); if (gross(a)) for (const f of block(a)) turm.set(ort(f), s.area); }
  const zu = a => !ab ? '' : turm.get(a) || turm.get(ort(block(a)[0]));
  const abstand = (p, q) => { const f = foot(p), g = foot(q); return [0, 1].reduce((n, k) => n + Math.max(p.pos[k] - q.pos[k] - g[k], q.pos[k] - p.pos[k] - f[k], 0), 0); };
  // Stufe 4: nur über Eck berührt zählt nicht als verbunden, außer beide liegen an der fertigen Bahn
  const kante = (p, q) => { const f = foot(p), g = foot(q); return !abstand(p, q) && [0, 1].some(k => Math.min(p.pos[k] + f[k], q.pos[k] + g[k]) > Math.max(p.pos[k], q.pos[k])); }, liegt = a => [...vorher].some(v => kante(a, v));
  const nah = (p, q) => !abstand(p, q) && (b.level > 4 || kante(p, q) || liegt(p) && liegt(q));
  let da = [...vorher];
  const lagen = [...new Set(alle.map(a => a.pos[2]))].sort((a, c) => a - c), wen = [...new Set(alle.map(zu))].sort();
  for (const [z, wer] of einzeln ? wen.flatMap(w => lagen.map(z => [z, w])) : lagen.flatMap(z => wen.map(w => [z, w]))) {
    const lage = alle.filter(a => a.pos[2] === z && zu(a) === wer); if (!lage.length) continue; const e = z / 3 + 1, l = [], offen = [...lage]; // Reihenfolge: immer das nächste Teil daneben, Bahnteile zuletzt
    while (offen.length) { const an = l.length ? l : z ? [] : da; offen.sort((p, q) => stein(q) - stein(p) || (an.length ? Math.min(...an.map(a => abstand(a, p))) - Math.min(...an.map(a => abstand(a, q))) : 0)); l.push(offen.shift()); }
    // Am Boden ist jeder freistehende Turmfuß ein eigener Schritt, damit seine Abstände im Bild stehen
    const teile = []; if (ab && !z) { const rest = [...l]; while (rest.length) { const t = rest.splice(b.level > 4 ? 0 : Math.max(0, rest.findIndex(liegt)), 1); for (let m; (m = rest.findIndex(a => t.some(q => nah(q, a)))) >= 0;) t.push(rest.splice(m, 1)[0]); teile.push(t); } } else teile.push(l);
    const stuecke = teile.flatMap(l => { let n = Math.ceil(l.length / 10), g; const sorten = q => new Set(q.map(a => a.part)).size; // höchstens 10 Teile aus 5 Sorten
    for (;; n++) { g = Math.ceil(l.length / n); if ([...Array(n)].every((_, k) => sorten(l.slice(k * g, k * g + g)) < 6)) break; }
      return [...Array(n)].map((_, k) => l.slice(k * g, k * g + g)); }), n = stuecke.length;
    for (let k = 0; k < n; k++) { const parts = stuecke[k], nur = parts.every(a => !stein(a));
      steps.push({ area: ab ? wer : stock(z), title: `Ebene ${e}${n > 1 ? `, ${k + 1} von ${n}` : ''}`, ebene: e, hint: z ? `Auf die Ebene darunter, wie im Bild von oben.${nur || parts.every(stein) ? '' : ' Erst die Steine, dann die Bahnteile.'}` : k || ab ? 'Daneben auf die Platte, wie im Bild.' : b.steps[0].hint, satz: true, parts }); }
    da = ab ? [...da, ...l] : l;
  }
  const fertigBis = alt.map((_, i) => { const hat = new Set(alt.slice(0, i).flatMap(s => s.parts)), k = steps.findIndex(s => s.parts.some(a => !hat.has(a))); return einzeln && i >= ab ? steps.findIndex(s => s.area === alt[i].area) + 1 : ab ? Math.min(i, ab) + 1 : k + 1; });
  const c = { ...b, steps, umzug: [...(b.umzug || []), fertigBis] }; console.log(`${b.id}: Lagen ${steps.map(s => s.parts.length)}`);
  const err = check(c).err; if (err.length) throw Error(`${b.id}: ${err.slice(0, 8).join(' | ')}`);
  return c;
}
// Einzeln stehende Säulen (R14): breitere Steine, sehr hohe bekommen einen Fuß. Jede Änderung muss die Prüfregeln bestehen
function stark(b) {
  if (b.id === 'bahn-17') return b; // das Hochhaus ist schon verzahnt
  let nr = Math.max(...b.steps.flatMap(s => s.parts).map(a => +a.uid.slice(1)));
  const gut = c => { try { return !check(c).err.length; } catch { return false; } }, mit = (i, parts, extra) => ({ ...b, steps: b.steps.map((s, k) => k === i ? { ...s, ...extra, parts } : s) });
  const einzeln = () => b.steps.flatMap((s, i) => saeulen(s.parts).filter(S => S.l.every((a, k, l) => !k || l.some(c => c.pos[2] === a.pos[2] - 3)) && !b.steps.some(q => q.parts.some(a => /^brick/.test(a.part) && !S.l.includes(a) && S.felder.some(f => block(a).some(g => ort(f) === ort(g)))))).map(S => ({ ...S, i }))).sort((a, c) => c.h - a.h);
  if (!gut(b)) throw Error(`${b.id}: schon vor dem Verstärken ungültig: ${check(b).err.slice(0, 4).join(" | ")}`);
  // Kleine Steine gegen lange oder mittlere tauschen, die Teilezahl bleibt gleich
  for (const S of einzeln()) if (S.l[0].part === 'brick-2x2') {
    const [x, y] = S.l[0].pos, s = b.steps[S.i];
    wahl: for (const [part, n] of [['brick-2x4', 2], ['brick-2x3', 1]]) for (const [dx, dy, rot] of [[0, 0, 0], [-n, 0, 0], [0, 0, 90], [0, -n, 90]]) {
      const c = mit(S.i, s.parts.map(a => S.l.includes(a) ? { ...a, part, pos: [x + dx, y + dy, a.pos[2]], rot } : a), { title: s.title.replace(/kleinen Steinen/, part === 'brick-2x4' ? 'langen Steinen' : 'mittleren Steinen') });
      if (gut(c)) { b = c; break wahl; }
    }
  }
  // Hohe Säulen aus langen Steinen: halb so hoher Fuß daneben, oben am Fuß quer verzahnt
  if (b.level > 5) for (const S of einzeln()) if (S.l[0].part === 'brick-2x4' && S.h > 7) {
    const { pos: [x, y], rot } = S.l[0], q = rot % 180 !== 0, f = Math.ceil(S.h / 2), s = b.steps[S.i];
    for (const v of [2, -2]) {
      const fx = q ? x + v : x, fy = q ? y : y + v, ox = Math.min(x, fx), oy = Math.min(y, fy), z = (f - 1) * 3, alt = S.l.find(a => a.pos[2] === z);
      const neu = [...Array(f - 1)].map((_, k) => ({ uid: `p${++nr}`, part: 'brick-2x4', pos: [fx, fy, k * 3], rot }));
      neu.push(...[0, 2].map(k => ({ uid: `p${++nr}`, part: 'brick-2x4', pos: q ? [ox, oy + k, z] : [ox + k, oy, z], rot: q ? 0 : 90 })));
      const c = mit(S.i, [...s.parts.filter(a => a !== alt), ...neu].sort((a, c) => a.pos[2] - c.pos[2])); if (gut(c)) { b = c; break; }
    }
  }
  const rest = einzeln(); if (rest.length) console.log(`${b.id}: ohne Verstärkung ${rest.map(S => `${S.l[0].part.slice(6)} Höhe ${S.h} bei ${S.l[0].pos.slice(0, 2)}`).join(' | ')}`);
  return b;
}
// Berühren sich Säulen in einem Schritt, liegen Steine quer über die Fugen (R16): oben, ab 6 Steinen Höhe auch in der Mitte. Jede Änderung muss die Prüfregeln bestehen
function teileInseln(l) { // Nummer der zusammenhängenden Gruppe je Stein, nur über Noppen verbunden
  const an = new Map(l.flatMap(a => block(a).map(f => [[...f, a.pos[2]].join(), a]))), nr = new Map(); let n = 0;
  for (const s of l) if (!nr.has(s)) { const w = [s]; nr.set(s, n); while (w.length) { const a = w.pop(); for (const f of block(a)) for (const z of [-3, 3]) { const q = an.get([...f, a.pos[2] + z].join()); if (q && !nr.has(q)) { nr.set(q, n); w.push(q); } } } n++; }
  return { nr, n, an };
}
function losePaare(l) { // Höhe, bis zu der sich zwei lose Gruppen berühren
  const { nr, an } = teileInseln(l), p = new Map();
  for (const a of l) for (const [x, y] of block(a)) for (const [u, v] of [[2, 0], [0, 2]]) { const q = an.get([x + u, y + v, a.pos[2]].join()); if (q && nr.get(q) !== nr.get(a)) { const k = [nr.get(a), nr.get(q)].sort().join(); p.set(k, Math.max(p.get(k) || 0, a.pos[2] / 3)); } }
  return p;
}
function querlagen(b) {
  let zufall = 11; const w = () => (zufall = zufall * 16807 % 2147483647) / 2147483647; let nr = Math.max(...b.steps.flatMap(s => s.parts).map(a => +a.uid.slice(1)));
  const lang = l => l.filter(a => a.part === 'brick-2x4').length, vorrat = () => b.level > 5 ? 999 : T['brick-2x4'].q - lang(b.steps.flatMap(s => s.parts)), offen = [], gut = [];
  const legen = (l, z, bis) => { // Lage z neu verlegen, so dass unterhalb von bis möglichst alles zusammenhängt
    const lage = l.filter(a => a.pos[2] === z * 3), fest = l.filter(a => a.pos[2] !== z * 3), feld = lage.flatMap(block), da = new Set(feld.map(ort)), frei = vorrat() + lang(lage);
    const paare = feld.flatMap(f => [[2, 0], [0, 2]].map(([x, y]) => [f, [f[0] + x, f[1] + y]])).filter(p => da.has(ort(p[1])));
    const note = v => teileInseln([...fest, ...v].filter(a => a.pos[2] < bis * 3)).n * 100 + v.length; let best = { v: lage, n: note(lage) };
    for (let t = 0; t < 600; t++) { const weg = new Set(), v = []; for (const [p, q] of paare.map(p => [w(), p]).sort((a, c) => a[0] - c[0]).map(a => a[1])) if (v.length < frei && !weg.has(ort(p)) && !weg.has(ort(q))) { weg.add(ort(p)); weg.add(ort(q)); v.push({ part: 'brick-2x4', pos: [...p, z * 3], rot: p[1] === q[1] ? 0 : 90 }); }
      for (const f of feld) if (!weg.has(ort(f))) v.push({ part: 'brick-2x2', pos: [...f, z * 3], rot: 0 }); const n = note(v); if (n < best.n) best = { v, n }; }
    return best.v === lage ? l : [...fest, ...best.v.map(a => ({ uid: lage.find(c => c.part === a.part && c.pos.join() === a.pos.join() && c.rot === a.rot)?.uid || `p${++nr}`, ...a }))];
  };
  b.steps.forEach((s, i) => {
    if (s.ebene) return; let l = s.parts.filter(gross); const vor = losePaare(l); if (![...vor.values()].some(h => h > 1)) return;
    for (const oben of [...new Set(vor.values())].filter(h => h > 1).sort((a, c) => c - a)) { l = legen(l, oben, 99); if (losePaare(l).size && oben > 2) l = legen(l, oben - 1, 99); if (oben > 4) l = legen(l, (oben + 1 >> 1) - 1, oben - 1); }
    const parts = [...l, ...s.parts.filter(a => !gross(a))].sort((a, c) => a.pos[2] - c.pos[2]), neu = { ...b, steps: b.steps.map((q, k) => k === i ? { ...q, parts, hint: /quer/.test(q.hint) ? q.hint : `${q.hint} Einige Steine liegen quer über zwei Säulen, damit nichts wackelt.` } : q) }, err = check(neu).err, rest = losePaare(l).size;
    if (err.length || rest >= vor.size) offen.push(`${i + 1} (${err[0] || 'kein langer Stein frei'})`); else { b = neu; gut.push(`${i + 1}${rest ? ` noch ${rest} lose` : ''}`); }
  });
  if (gut.length || offen.length) console.log(`${b.id}: Querlagen in Schritt ${gut.join(', ') || 'keinem'}${offen.length ? `, nicht möglich in ${offen.join(', ')}` : ''}`);
  return b;
}
// Ergebnisse der Familie. Gelten, solange der Weg der Murmel gleich bleibt
const GETESTET = { 'bahn-20': { date: '2026-12-28', runs: 10, successes: 9 } };
function save(b) {
  if (!b.huegel) { b = b.level > 4 ? fertig(b) : quer(b); if (b.id === 'bahn-20') b = ebenen(b, 'Auf dem Gipfel'); if (b.id === 'bahn-19') b = ebenen(b, 'Das Schloss', 2); if (b.id === 'bahn-17') b = stockwerke(b); b = querlagen(stark(b)); if (b.id === 'bahn-18') b = stockwerke(b, 4, verteilen(b)); if (b.id === 'bahn-16') b = stockwerke(b, 12, verteilen(b, T['brick-2x4'].q - 2, 12), true); if (b.id === 'bahn-10') b = stockwerke(kreiselturm(b), 5); if (b.id === 'bahn-12') b = stockwerke(schlange(b), 4); if (b.id === 'bahn-15' || b.id === 'bahn-13') b = stockwerke(b, 6, verteilen(b, T['brick-2x4'].q)); }
  if (GETESTET[b.id]) b = { ...b, status: 'approved', realTest: GETESTET[b.id] };
  const t = JSON.stringify(b, null, 1).replace(/\{\s+"uid": ("p\d+"),\s+"part": ("[^"]+"),\s+"pos": \[\s+(\d+),\s+(\d+),\s+(\d+)\s+\],\s+"rot": (\d+)\s+\}/g, '{ "uid": $1, "part": $2, "pos": [$3,$4,$5], "rot": $6 }');
  writeFileSync(new URL(`${b.id}.json`, import.meta.url), t + '\n');
}
// Geraden am Boden hintereinander sind ein Schritt
function reihen(steps) {
  for (let i = steps.length - 1; i > 0; i--) { const s = steps[i], v = steps[i - 1], q = s.parts[0]; if (s.title === 'Gerade' && v.title === 'Gerade' && s.area === v.area && q.pos[2] === 0 && v.parts[0].pos[2] === 0) { v.zahl = (s.zahl || 1) + 1; v.parts.push(...s.parts); steps.splice(i, 1); } }
  for (const s of steps) if (s.zahl) { s.title = `${zahl(s.zahl)} Geraden`; s.hint += ' Alle hintereinander.'; delete s.zahl; }
}
// Vier verschiedene Bahnen durch ein gemeinsames Feld aus vier Kreuzungen. arme: je { name, weg, stopp } im Uhrzeigersinn, der erste kommt von links.
// weg enthält die Kreuzungen als "X S X". Gebaut wird: Feld, Ausläufe, dann die Zuläufe in der Reihenfolge folge
export function vier(spec, leise) {
  const D = [E, V, W, N], K = [[13, 13], [17, 13], [17, 17], [13, 17]], von = ['links', 'hinten', 'rechts', 'vorne'];
  const fall = w => w.split(' ').reduce((n, t) => n + ('Rt'.includes(t[0]) ? 1 : t[0] === 'F' ? 4 : 0), 1);
  const L = spec.arme.map((a, k) => plan({ id: spec.id, arm: true, kreuz: K[k], dir: D[k], rim: fall(a.weg), weg: a.weg + ' G', stopp: a.stopp, lang: 3 }));
  const kr = (...p) => p.map(q => ({ part: 'track-cross', pos: [...q, 0], rot: 0 })), ge = (...p) => p.map(([x, y, r]) => ({ part: 'track-straight', pos: [x, y, 0], rot: r }));
  // Anfang in der Ecke hinten rechts: lange Steine am Rand entlang bis zum ersten Ziel, von dort nach innen
  const feld = 'Kreuzungsfeld', rand = 'Anfang in der Ecke', z1 = L[0].ab.find(s => s.ziel), lang = (y) => [{ part: 'brick-2x4', pos: [32 - spec.schub[0] - 2, y - spec.schub[1], 0], rot: 90 }];
  const flach = L[0].ab.filter(s => s !== z1).reverse();
  const steps = [
    { area: rand, title: 'Ein langer Stein', hint: 'Ganz in die Ecke hinten rechts, am rechten Rand entlang.', parts: lang(0) },
    { area: rand, title: 'Noch ein langer Stein', hint: 'Davor, wieder ganz am Rand.', parts: lang(4) },
    { area: 'Ziel 1 von 4', title: 'Das Ziel', ziel: 1, hint: 'Direkt an den langen Stein, auch am Rand. Die offene Seite zeigt nach vorne.', parts: z1.parts },
    ...flach.map((s, i) => ({ area: 'Ziel 1 von 4', ...s, hint: s.title === 'Gerade' ? 'An den Bogen, nach links.' : 'An das Ziel. Die andere Öffnung zeigt nach links.' })),
    { area: feld, title: 'Die erste Kreuzung', hint: 'An die Geraden.', parts: kr(K[1]) },
    { area: feld, title: 'Zwei Geraden', hint: 'Eine nach links, eine nach vorne.', parts: ge([15, 13, 0], [17, 15, 90]) },
    { area: feld, title: 'Zwei Kreuzungen', hint: 'An jede Gerade eine.', parts: kr(K[0], K[2]) },
    { area: feld, title: 'Zwei Geraden', hint: 'Sie zeigen beide zur leeren Ecke.', parts: ge([13, 15, 90], [15, 17, 0]) },
    { area: feld, title: 'Die letzte Kreuzung', hint: 'In die Ecke. Jetzt ist es ein Quadrat mit Loch.', parts: kr(K[3]) }];
  L.forEach((l, k) => k && l.ab.forEach((s, i) => steps.push({ area: `Ziel ${k + 1} von 4`, ...s, hint: i ? s.hint : s.hint.replace('An die Kreuzung', `An die Kreuzung, ${['', 'vorne rechts', 'links vorne', 'hinten links'][k]}`) })));
  spec.folge.forEach((k, i) => L[k].auf.forEach((s, j) => steps.push({ area: `Bahn ${i + 1} von 4: ${spec.arme[k].name}`, ...s, hint: j ? s.hint : s.hint.replace('die Kreuzung', `die freie Öffnung ${['links', 'hinten', 'rechts', 'vorne'][k]}`) })));
  reihen(steps);
  let n = 0; const id = new Map(); for (const s of steps) s.parts = s.parts.map(a => { const q = { uid: `p${++n}`, part: a.part, pos: [a.pos[0] + spec.schub[0], a.pos[1] + spec.schub[1], a.pos[2]], rot: a.rot }; id.set(a, q.uid); return q; });
  const routes = L.map((l, k) => ({ name: spec.arme[k].name, end: `im Ziel ${k + 1}`, start: { uid: id.get(l.auf.at(-1).parts[0]) }, goal: { uid: id.get(l.ab.find(s => s.ziel).parts[0]) } }));
  for (const s of steps) delete s.ziel;
  const b = { id: spec.id, name: spec.name, level: 5, set: 'set-504', tags: spec.tags, bridge: true, race: true, note: spec.note, place: spec.place, status: 'draft', ...(spec.view != null && { view: spec.view }), steps, routes, spots: spec.spots, realTest: null };
  if (leise) return b;
  save(b);
}
// Hochhaus: Strecke wie bei plan, aber mit eigenem Gerüst statt einzelner Säulen.
// steine: [Teil, x, y, Lage, Drehung, Anzahl übereinander] im Feld der Strecke, Blick von hinten; wird mit der Strecke um 180 Grad gedreht
export function haus(spec, leise) {
  const b = plan({ ...spec, lang: 0 }, true), alle = b.steps.flatMap(s => s.parts.map(a => ({ a, s }))).filter(o => !/^brick/.test(o.a.part)), items = [];
  const lo = [0, 1].map(i => Math.min(...alle.map(o => o.a.pos[i]))), [gx, gy] = spec.feld;
  for (const { a, s } of alle) items.push({ z: a.pos[2] / 3, bahn: 1, title: s.title, hint: s.title === 'Das Ziel' ? 'An die Gerade. Hier kommt die Murmel an.' : s.title === 'Der Trichter' ? 'Er steht auf den beiden Säulen neben der Rampe.' : s.hint, parts: [{ ...a, pos: [a.pos[0] - lo[0], a.pos[1] - lo[1], a.pos[2]] }] });
  for (const [t, x, y, z, rot, n = 1, titel, hint] of spec.steine) {
    const part = `brick-${t}`, [w, d] = foot({ part, rot }), pos = [gx - x - w, gy - y - d], lang = t === '2x4' || t === '2x3';
    items.push({ z, title: titel || (lang ? (t === '2x4' ? 'Ein langer Stein' : 'Die Klammer') : t === '1x2' ? (n > 1 ? 'Ein schmaler Turm' : 'Ein schmaler Stein') : n > 1 ? `${zahl(n)} kleine Steine` : 'Ein kleiner Stein'),
      hint: hint || (t === '2x4' ? (z ? 'Quer oben drauf. Er hält die Säulen zusammen.' : 'Flach auf die Platte, dicht an die anderen.') : t === '2x3' ? 'Sie greift über beide Säulen und hält sie zusammen.' : `${n > 1 ? 'Steckt sie aufeinander. ' : ''}${z ? 'Oben auf die Säule.' : 'Dicht an die anderen Teile.'}`),
      parts: Array.from({ length: n }, (_, i) => ({ part, pos: [...pos, (z + i) * 3], rot })) });
  }
  // Reihenfolge: nur was unten liegt und schon etwas berührt. Stockwerk für Stockwerk, Bahnteile zuerst, sonst von unten nach oben
  const box = a => { const [w, d] = foot(a), z = a.pos[2] / 3; return [a.pos[0], a.pos[1], z, a.pos[0] + w, a.pos[1] + d, z + T[a.part].h]; }, ov = (p, q, i) => Math.min(p[i + 3], q[i + 3]) - Math.max(p[i], q[i]);
  const paare = (s, t, f) => s.parts.some(a => t.parts.some(c => f(box(a), box(c))));
  const unter = (s, t) => paare(s, t, (p, q) => ov(p, q, 0) > 0 && ov(p, q, 1) > 0 && q[2] < p[2]), an = (s, t) => paare(s, t, (p, q) => { const g = [0, 1, 2].map(i => ov(p, q, i)).sort((x, y) => x - y); return g[0] === 0 && g[1] > 0; });
  const offen = [...items], fertig = offen.splice(offen.findIndex(s => s.hint === spec.anfang), 1), stufe = s => spec.stock.findLastIndex(([h]) => s.z >= h);
  while (offen.length) {
    const kann = offen.filter(s => (s.title !== 'Der Start' || offen.length === 1) && !offen.some(t => t !== s && unter(s, t)) && fertig.some(t => an(s, t)));
    if (!kann.length) throw Error('Reihenfolge hängt: ' + offen.map(s => s.title + s.parts[0].pos).join(' | '));
    const last = fertig.at(-1), nah = s => Math.hypot(...[0, 1].map(i => s.parts[0].pos[i] - last.parts[0].pos[i]));
    kann.sort((s, t) => stufe(s) - stufe(t) || (t.bahn || 0) - (s.bahn || 0) || s.z - t.z || nah(s) - nah(t)); fertig.push(offen.splice(offen.indexOf(kann[0]), 1)[0]);
  }
  // Zwei gleiche Einzelsteine hintereinander auf gleicher Höhe sind ein Schritt
  for (let i = 2; i < fertig.length; i++) { const [v, s] = [fertig[i - 1], fertig[i]]; if (v.parts.length > 1 || s.parts.length > 1 || v.z !== s.z || v.bahn || s.parts[0].part !== v.parts[0].part || !['Ein kleiner Stein', 'Die Klammer'].includes(s.title) || !fertig.slice(0, i - 1).some(t => an(s, t))) continue;
    v.parts.push(...s.parts); if (s.title === 'Die Klammer') { v.title = 'Zwei Klammern'; v.hint = 'Sie greifen über die Säulen und halten sie zusammen.'; } else { v.title = 'Zwei kleine Steine'; v.hint = v.z ? 'Auf jede Säule einer.' : 'Beide dicht an die anderen Teile.'; } fertig.splice(i, 1); }
  let n = 0, oben = 0; b.steps = fertig.map(({ z, title, hint, parts }) => ({ area: spec.stock[oben = Math.max(oben, spec.stock.findLastIndex(([h]) => z >= h))][1], title, hint, parts: parts.map(a => ({ uid: `p${++n}`, part: a.part, pos: [a.pos[0] + spec.schub[0], a.pos[1] + spec.schub[1], a.pos[2]], rot: a.rot })) }));
  const u = t => b.steps.findLast(s => s.title === t).parts[0].uid; b.start = { uid: u('Der Start') }; b.goal = { uid: u('Das Ziel') }; b.level = 5; b.place = spec.place;
  if (leise) return b;
  save(b);
}
// Zwei verschiedene Bahnen, die sich an einer Kreuzung am Boden schneiden und in der Mitte zusammenstoßen.
// wege: zwei mal { name, dir, weg }, weg endet mit der letzten Geraden vor dem Treffpunkt. Die Bahnen dürfen über- und untereinander laufen
export function duell(spec, leise) {
  const eben = s => s.parts.every(a => a.pos[2] === 0 && !/^brick/.test(a.part)), L = spec.wege.map((w, k) => {
    const rim = w.weg.split(' ').reduce((n, t) => n + (t === 'R' || t[0] === 't' ? 1 : t[0] === 'F' ? 4 : 0), 1), b = plan({ id: spec.id, name: spec.name, tags: [], dir: w.dir, rim, weg: w.weg + ' G', lang: 6, schmal: true }, true);
    const g = b.steps[0].parts[0], o = turnXY(g, 2, 1), st = b.steps.slice(1).map(s => ({ ...s, parts: s.parts.map(a => ({ part: a.part, rot: a.rot, pos: [a.pos[0] - o[0], a.pos[1] - o[1], a.pos[2]] })) }));
    const x = st.findIndex(s => s.parts[0].part === 'track-cross'); st[x].title = 'Die Kreuzung'; st[x].hint = 'An ' + st[x].hint.split('An ')[1].split('.')[0] + '. Hier kreuzen sich die beiden Bahnen.';
    st[x + 1].hint = st[x + 1].hint.replace('die Kurve', 'die Kreuzung'); st[0].treff = 1; st[0].title = k ? 'Noch eine Gerade' : 'Eine Gerade'; st[0].hint = k ? 'Genau gegenüber. Hier knallen später die Murmeln zusammen!' : 'Damit geht es los. Hier ist später der Treffpunkt.';
    st.at(-1).start = 1; return { unten: st.slice(0, x + 1).map(s => ({ ...s, area: 'Die Mitte' })), oben: st.slice(x + 1).map(s => ({ ...s, area: w.name })) };
  });
  L[1].unten.pop(); const mitte = [L[0].unten[0], L[1].unten[0], ...L[0].unten.slice(1), ...L[1].unten.slice(1)];
  if (!mitte.every(eben)) return null;
  // Beide Türme wachsen abwechselnd: weiter am selben Turm, bis etwas vom anderen darunter gehört
  const box = a => { const [w, d] = foot(a), z = a.pos[2] / 3; return [a.pos[0], a.pos[1], z, a.pos[0] + w, a.pos[1] + d, z + T[a.part].h]; };
  const unter = (s, t) => s.parts.some(a => t.parts.some(c => { const p = box(a), q = box(c); return [0, 1].every(i => Math.min(p[i + 3], q[i + 3]) > Math.max(p[i], q[i])) && q[2] < p[2]; }));
  const q = L.map(l => [...l.oben]), steps = [...mitte]; let k = 0;
  while (q[0].length || q[1].length) { const frei = i => q[i].length && !q[1 - i].some(t => unter(q[i][0], t)); if (!frei(k)) k = 1 - k; if (!frei(k)) return null; steps.push(q[k].shift()); }
  reihen(steps);
  const all = steps.flatMap(s => s.parts), lo = [0, 1].map(i => Math.min(...all.map(a => a.pos[i]))), hi = [0, 1].map(i => Math.max(...all.map(a => a.pos[i] + foot(a)[i]))), off = [0, 1].map(i => Math.floor((32 - hi[i] - lo[i]) / 2) + (spec.schub || [0, 0])[i]);
  if (spec.anfang) steps[0].hint = spec.anfang;
  let n = 0; const uids = { start: [], treff: [] };
  for (const s of steps) { s.parts = s.parts.map(a => ({ uid: `p${++n}`, part: a.part, pos: [a.pos[0] + off[0], a.pos[1] + off[1], a.pos[2]], rot: a.rot })); for (const t of ['start', 'treff']) if (s[t]) { uids[t].push([s.area, s.parts[0].uid]); delete s[t]; } }
  const routes = spec.wege.map((w, i) => ({ name: w.name, end: 'in der Mitte', start: { uid: uids.start.find(u => u[0] === w.name)[1] }, goal: { uid: uids.treff[i][1] } }));
  const b = { id: spec.id, name: spec.name, level: 5, set: 'set-504', tags: spec.tags, bridge: true, race: true, crash: true, note: spec.note, ...(spec.place && { place: spec.place }), status: 'draft', ...(spec.view != null && { view: spec.view }), steps, routes, spots: spec.spots, realTest: null };
  if (leise) return b;
  save(b);
}
// Schloss: vier Bahnen, die sich oben auf einem Turm in der Mitte kreuzen (Feld aus vier Kreuzungen auf Höhe h) und auf der anderen Seite wieder hinunterlaufen.
// bahnen: vier mal { name, ein, aus, stopp }, ein = Start bis Feld, aus = Feld bis Ziel am Boden. Die erste kommt von links, dann im Uhrzeigersinn
export function schloss(spec, leise) {
  const D = [E, V, W, N], EIN = [[13, 14], [18, 13], [19, 18], [14, 19]], AUS = [[19, 14], [18, 19], [13, 18], [14, 13]], von = ['links', 'hinten', 'rechts', 'vorne'], h = spec.h;
  const fall = w => w.split(' ').reduce((n, t) => n + ('Rt'.includes(t[0]) ? 1 : t[0] === 'F' ? 4 : 0), 0), brick = (n, x, y, z, rot = 0) => ({ part: `brick-2x${n}`, pos: [x, y, z * 3], rot });
  const teil = (k, weg, ein) => { // Abschnitt planen und ans Feld schieben
    const b = plan({ id: spec.id, name: '', tags: [], dir: D[k], rim: h + 1 + (ein ? fall(weg) : 0), weg: weg + ' G', lang: 999, yEnde: true, hoch: 12 }, true), alle = b.steps.flatMap(s => s.parts);
    const o = turnXY(alle.find(a => a.uid === (ein ? b.goal : b.start).uid), 2, 1), z = (ein ? EIN : AUS)[k], mv = a => ({ part: a.part, rot: a.rot, pos: [a.pos[0] + z[0] - o[0], a.pos[1] + z[1] - o[1], a.pos[2]] });
    const st = b.steps.map(s => ({ title: s.title, hint: s.hint, parts: s.parts.map(mv) }));
    if (ein) { st.shift(); for (const s of st) s.hint = s.hint.replace('das Ziel', `die freie Öffnung ${von[k]} am Schlossturm`); st.at(-1).start = k; }
    else { const p = st.pop().parts[0].pos; while (/^brick/.test(st.at(-1).parts[0].part) && st.at(-1).parts[0].pos.slice(0, 2).join() === p.slice(0, 2).join()) st.pop(); st[0].ziel = k; }
    return st;
  };
  const turm = 'Der Schlossturm', mitte = [];
  for (let z = 0; z < h; z++) {
    const q = z % 2 ? [[13, 13, 90], [13, 17, 0], [17, 15, 90], [15, 13, 0]] : [[13, 13, 0], [17, 13, 90], [15, 17, 0], [13, 15, 90]], l = q.map(([x, y, r]) => brick(4, x, y, z, r));
    if (!z) l.forEach((a, i) => mitte.push({ title: i ? 'Ein langer Stein' : 'Hier entsteht der Turm', hint: i < 3 ? 'Dicht daran, immer im Kreis herum.' : 'Jetzt ist der Ring zu. In der Mitte bleibt ein Loch.', parts: [a] }));
    else for (const i of [0, 2]) mitte.push({ title: 'Zwei lange Steine', hint: i ? `Der ${['', '', 'zweite', 'dritte', 'vierte', 'fünfte', 'sechste', 'siebte'][z + 1]} Ring ist fertig.` : 'Oben auf den Ring, über die Fugen. So hält der Turm gut.', parts: [l[i], l[i + 1]] });
  }
  const oben = (t, l) => l.map(([x, y, r = 0]) => ({ part: t, pos: [x, y, h * 3], rot: r }));
  mitte.push({ title: 'Zwei Kreuzungen', hint: 'Oben auf zwei Ecken vom Turm.', parts: oben('track-cross', [[13, 13], [17, 17]]) }, { title: 'Noch zwei Kreuzungen', hint: 'Auf die beiden anderen Ecken.', parts: oben('track-cross', [[17, 13], [13, 17]]) },
    { title: 'Zwei Geraden', hint: 'Dazwischen, hinten und vorne.', parts: oben('track-straight', [[15, 13], [15, 17]]) }, { title: 'Zwei Geraden', hint: 'Dazwischen, links und rechts. Hier oben kreuzen sich alle vier Bahnen.', parts: oben('track-straight', [[13, 15, 90], [17, 15, 90]]) });
  for (const s of mitte) s.area = turm;
  const L = []; // erst alle Ausläufe, dann die Türme
  spec.folge.forEach(k => { const b = spec.bahnen[k], st = teil(k, b.aus, false); if (b.stopp) { const g = st[0].parts[0], d = ({ 0: [-1, 0], 90: [0, -1], 180: [1, 0], 270: [0, 1] })[g.rot]; // Gerade mit zwei Steinen davor statt Endstück
    st[0].parts = [{ ...g, part: 'track-straight' }]; st.splice(1, 0, { title: 'Stopper', hint: 'Zwei Steine aufeinander, dicht vor die Öffnung. Hier bleibt die Murmel liegen.', parts: [0, 1].map(z => brick(2, g.pos[0] + 2 * d[0] * (spec.stoppSeite || 1), g.pos[1] + 2 * d[1] * (spec.stoppSeite || 1), z)) }); }
    st.forEach(s => s.area = `${b.name}: der Weg ins Ziel`); L.push(st); });
  spec.folge.forEach(k => { const st = teil(k, spec.bahnen[k].ein, true); st.forEach(s => s.area = `${spec.bahnen[k].name}: der Turm`); L.push(st); });
  return zusammen(spec, L, mitte, spec.bahnen, leise);
}
// Abschnitte L (je von unten nach oben) zu einer Anleitung verbinden: Säulen verstärken, Wegsteine aus der Ecke, Reihenfolge, Nummern. mitte: Schritte für einen Turm, der zuerst gebaut wird, oder leer
function zusammen(spec, L, mitte, bahnen, leise) {
  const D = [E, V, W, N], brick = (n, x, y, z, rot = 0) => ({ part: `brick-2x${n}`, pos: [x, y, z * 3], rot });
  // Hohe dünne Säulen (ab 7 Steinen) werden doppelt so dick, wo Platz ist
  { const teile = [...mitte, ...L.flat()].flatMap(s => s.parts), feld2 = a => { const [w, d] = foot(a); return [a.pos[0], a.pos[1], a.pos[0] + w, a.pos[1] + d]; };
    for (const st of L.flat()) { const p = st.parts, n = p.length; if (n < (spec.dick || 7) || p[0].part !== 'brick-2x2') continue;
      for (const [dx, dy] of [[0, 2], [0, -2], [2, 0], [-2, 0]]) { const [x, y] = p[0].pos, q = [x + dx, y + dy, x + dx + 2, y + dy + 2]; if (q[0] < 0 || q[1] < 0 || q[2] > 32 || q[3] > 32) continue;
        if (L.some(l => l[0].ziel != null && [0, 1].every(i => q[i] < l[0].parts[0].pos[i] + 6 && q[i + 2] > l[0].parts[0].pos[i] - 4))) continue; // Platz für die Hand am Ziel
        if (teile.some(a => { const f = feld2(a); return Math.min(f[2], q[2]) > Math.max(f[0], q[0]) && Math.min(f[3], q[3]) > Math.max(f[1], q[1]); })) continue;
        p.forEach(a => { a.part = 'brick-2x4'; a.rot = dy ? 90 : 0; a.pos[0] = Math.min(x, x + dx); a.pos[1] = Math.min(y, y + dy); }); st.title = st.title.replace('kleinen', 'langen'); break; } } }
  // Feste Teile und Freiraum am Boden, dazwischen suchen sich die Wegsteine ihren Platz
  const zu = new Set(), sperr = (a, l) => { const [w, d] = foot(a); for (let x = 0; x < w; x++) for (let y = 0; y < d; y++) l.add([a.pos[0] + x, a.pos[1] + y].join()); }, alle = [...mitte, ...L.flat()].flatMap(s => s.parts);
  for (const a of alle) if (a.pos[2] === 0) sperr(a, zu);
  const kante = (a, b) => { const g = [0, 1].map(i => Math.min(a[i] + a[i + 2], b[i] + b[i + 2]) - Math.max(a[i], b[i])).sort((p, q) => p - q); return g[0] === 0 && g[1] >= 2; }, rect = a => [a.pos[0], a.pos[1], ...foot(a)];
  const weg = (von, ziel) => { // kürzester Weg aus Steinen 2x4, 2x3 und 2x2, von: Startfelder 2x2 oder Teile
    const offen = [], best = new Map(), frei = r => { for (let x = 0; x < r[2]; x++) for (let y = 0; y < r[3]; y++) if (r[0] + x < 0 || r[1] + y < 0 || r[0] + x > 31 || r[1] + y > 31 || zu.has([r[0] + x, r[1] + y].join())) return false; return true; };
    // Kosten: wenige Steine, lange Steine, wenige Knicke, bündig statt versetzt
    const dazu = (r, vor, d) => { if (!frei(r)) return; for (let p = vor; p; p = p.vor) if ([0, 1].every(i => Math.min(r[i] + r[i + 2], p.r[i] + p.r[i + 2]) > Math.max(r[i], p.r[i]))) return; const k = r.join() + d, g = (vor ? vor.g + (vor.d === d ? 0 : .3) : 0) + 1 + (4 - Math.max(r[2], r[3])) * .1 + (vor && ![0, 1].some(i => r[i] === vor.r[i] || r[i] + r[i + 2] === vor.r[i] + vor.r[i + 2]) ? 1 : 0); if ((best.get(k) ?? 99) <= g) return; best.set(k, g); offen.push({ r, vor, d, g }); };
    const um = (r, d, n) => { const w = d[0] ? n : 2, t = d[0] ? 2 : n, out = []; if (d[0]) for (let y = r[1]; y <= r[1] + r[3] - 2; y++) out.push([d[0] > 0 ? r[0] + r[2] : r[0] - w, y, w, t]); else for (let x = r[0]; x <= r[0] + r[2] - 2; x++) out.push([x, d[1] > 0 ? r[1] + r[3] : r[1] - t, w, t]); return out; };
    const los = (r, vor) => { for (const d of D) for (const n of [4, 3, 2]) for (const q of um(r, d, n)) dazu(q, vor, wort(d)); };
    for (const v of von) v.ecke ? v.r.forEach(r => dazu(r, null, '')) : los(rect(v), null);
    while (offen.length) { offen.sort((p, q) => p.g - q.g); const c = offen.shift(); if (ziel.some(z => kante(c.r, rect(z)))) { const l = []; for (let p = c; p; p = p.vor) l.unshift(p); return l; } los(c.r, c); }
    return null;
  };
  const stein = ({ r }) => brick(Math.max(r[2], r[3]), r[0], r[1], 0, r[2] >= r[3] ? 0 : 90), name = r => ({ 4: 'Ein langer Stein', 3: 'Ein mittlerer Stein', 2: 'Ein kleiner Stein' })[Math.max(r[2], r[3])];
  // Liegt das Ziel selbst in einer Ecke der Platte, geht es dort los, ohne Wegsteine
  const eckZiel = !mitte.length && L.length === 1 && L[0][0].parts[0].pos.slice(0, 2).every(v => v === 0 || v === 30);
  const ecken = eckZiel ? [{ w: [] }] : [[0, 0, 'hinten links'], [28, 0, 'hinten rechts'], [0, 30, 'vorne links'], [28, 30, 'vorne rechts']].map(([x, y, n]) => ({ n, w: weg([{ ecke: 1, r: [[x, y, 4, 2], [x ? 30 : 0, y ? 28 : 0, 2, 4]] }], mitte.length ? mitte.slice(0, 4).map(s => s.parts[0]) : L.map(l => l[0].parts[0])) })).filter(e => e.w).sort((p, q) => p.w.length - q.w.length);
  if (!ecken.length) throw Error('Kein Schlossweg');
  const wegName = spec.wegName || 'Der Schlossweg';
  const steps = ecken[0].w.map((q, i) => ({ area: wegName, title: name(q.r), hint: i ? `Direkt daran, nach ${q.d}.` : `Damit geht es los. Ganz in die Ecke ${ecken[0].n}.`, parts: [stein(q)] })); steps.forEach(s => sperr(s.parts[0], zu));
  if (mitte.length) { const an = s => steps.at(-1) && kante(rect(steps.at(-1).parts[0]), rect(s.parts[0])), i = mitte.slice(0, 4).findIndex(an), r = mitte.splice(0, 4), t = r.map(s => [s.title, s.hint]); [0, 1, 2, 3].forEach(j => { const s = r[(i + j) % 4]; [s.title, s.hint] = t[j]; steps.push(s); }); steps.at(-4).hint = 'Ans Ende vom Schlossweg.'; steps.push(...mitte); }
  // Reihenfolge: am selben Abschnitt weiter, bis etwas von einem anderen darunter gehört
  const box = a => { const [w, d] = foot(a), z = a.pos[2] / 3; return [a.pos[0], a.pos[1], z, a.pos[0] + w, a.pos[1] + d, z + T[a.part].h]; };
  const unter = (s, t) => s.parts.some(a => t.parts.some(c => { const p = box(a), q = box(c); return [0, 1].every(i => Math.min(p[i + 3], q[i + 3]) > Math.max(p[i], q[i])) && q[2] < p[2]; }));
  if (eckZiel) { const s = L[0][0], [x, y] = s.parts[0].pos; s.hint = s.hint.replace('Damit geht es los.', `Damit geht es los. Ganz in die Ecke ${y ? 'vorne' : 'hinten'} ${x ? 'rechts' : 'links'}.`); }
  const q = L.map(l => [...l]); let k = mitte.length || eckZiel ? 0 : Math.max(0, L.findIndex(l => kante(rect(steps.at(-1).parts[0]), rect(l[0].parts[0]))));
  const pfad = g => { const auf = steps.flatMap(t => t.parts), da = auf.filter(a => a.pos[2] === 0); if (da.some(a => kante(rect(a), rect(g)))) return []; const vor = new Set(zu); auf.forEach(a => sperr(a, zu)); const w = weg(da, [g]); zu.clear(); vor.forEach(c => zu.add(c)); return w; }; // das Ziel braucht einen Nachbarn: notfalls führen Wegsteine hin
  while (q.some(l => l.length)) {
    let w = null; const kann = i => { if (!q[i]?.length || q.some((l, j) => j !== i && l.some(t => unter(q[i][0], t)))) return false; const s = q[i][0]; if (s.ziel == null) return true; if (eckZiel) { w = []; return true; } w = pfad(s.parts[0]); return !!w && (w.length < 5 || i > 3 || !q.slice(4).some((l, j) => l.length && !q.some((m, o) => o !== j + 4 && m.some(t => unter(l[0], t))))); };
    if (!mitte.length) { const z = [k, ...q.keys()].find(i => q[i][0]?.ziel != null && kann(i)); if (z != null) k = z; } // erst alle Ziele, solange der Boden frei ist
    if (!kann(k)) { k = q.findIndex((_, i) => kann(i)); if (k < 0) throw Error(q.some(l => l[0]?.ziel != null && !pfad(l[0].parts[0])) ? 'Kein Weg zum Ziel' : 'Reihenfolge hängt'); }
    const s = q[k].shift(); if (s.ziel != null && !eckZiel) {
      for (const p of w) { steps.push({ area: s.area, title: name(p.r), hint: p.vor ? `Direkt daran, nach ${p.d}.` : 'Ein Wegstein, flach auf die Platte. Er zeigt, wo das Ziel hinkommt.', parts: [stein(p)] }); sperr(steps.at(-1).parts[0], zu); }
      s.hint = s.hint.replace('Damit geht es los.', w.length ? 'An den Wegstein.' : 'Dicht an die anderen Teile.'); }
    steps.push(s);
  }
  reihen(steps);
  let n = 0; const u = { start: [], ziel: [] }; for (const s of steps) { s.parts = s.parts.map(a => ({ uid: `p${++n}`, ...a })); for (const t of ['start', 'ziel']) if (s[t] != null) { u[t][s[t]] = s.parts[0].uid; delete s[t]; } }
  const b = { id: spec.id, name: spec.name, level: 6, set: 'set-504', tags: spec.tags, bridge: true, ...(bahnen.length > 1 && { race: true }), ...(spec.rev && { rev: spec.rev }), note: spec.note, place: spec.place, status: 'draft', ...(spec.view != null && { view: spec.view }), steps: steps.map(({ area, title, hint, parts }) => ({ area, title, hint, parts })), ...(bahnen.length < 2 ? { start: { uid: u.start[0] }, goal: { uid: u.ziel[0] } } : { routes: bahnen.map((w, i) => ({ name: w.name, end: spec.folge ? `im Ziel ${spec.folge.indexOf(i) + 1}` : 'im Ziel', start: { uid: u.start[i] }, goal: { uid: u.ziel[i] } })) }), spots: spec.spots, realTest: null };
  if (leise) return b;
  save(b);
}
// Bergrennen: ganze Bahnen, die sich eine Platte teilen und über- und untereinander laufen. bahnen: { name, weg, dreh, ort }, dreh in Vierteldrehungen, ort = hintere linke Ecke der Bahn auf der Platte
export function rennen(spec, leise) {
  if (!spec.dick) { let e; for (const dick of [7, 8, 9, 10, 11, 12, 99]) try { return rennen({ ...spec, dick }, leise); } catch (f) { e = f; } throw e; } // so viele Säulen verstärken, wie der Weg zu den Zielen zulässt
  const L = spec.bahnen.map((b, k) => {
    const rim = b.weg.split(' ').reduce((n, t) => n + ('Rt'.includes(t[0]) ? 1 : t[0] === 'F' ? 4 : t === 'p' ? 1 / 3 : 0), 1), p = plan({ id: spec.id, name: '', tags: [], dir: [E, V, W, N][b.dreh], rim, weg: b.weg + ' G', lang: 999, yEnde: true, hoch: 12 }, true);
    const alle = p.steps.flatMap(s => s.parts), o = [0, 1].map(i => b.ort[i] - Math.min(...alle.map(a => a.pos[i])));
    const st = p.steps.map(s => ({ area: b.name, title: s.title, hint: s.hint, parts: s.parts.map(a => ({ part: a.part, rot: a.rot, pos: [a.pos[0] + o[0], a.pos[1] + o[1], a.pos[2]] })) }));
    if (spec.bahnen.length === 1) for (let i = st.length - 1, z = 99; i >= 0; i--) { const a = st[i].parts[0]; if (!/^(brick|plate)/.test(a.part)) z = a.pos[2] / 3; st[i].area = z < 3 ? 'Im Tal' : z < 7 ? 'Am Hang' : 'Auf dem Gipfel'; } // eine lange Bahn: nach Höhe gliedern
    st[0].ziel = k; st.at(-1).start = k; return st;
  });
  return zusammen(spec, L, [], spec.bahnen, leise);
}
// Turm mit freiem Fall, davor eine Achterbahn mit Hügeln. Erst die Achterbahn in Stücken (spec.stuecke: [Titel, Hinweis, Steine vom Ziel aus gezählt, Zahl der Bahnteile ab dem Ziel]), dann der Turm Ebene für Ebene
export function achterbahn(spec) {
  const p = plan({ ...spec, lang: 999, yEnde: true, hoch: 12 }, true), g = p.steps[0].parts[0].pos, weg = [30 - g[0], 30 - g[1]]; // Ziel in die Ecke vorne rechts
  for (const s of p.steps) for (const a of s.parts) a.pos = [a.pos[0] + weg[0], a.pos[1] + weg[1], a.pos[2]];
  const alle = p.steps.flatMap(s => s.parts), bahn = alle.filter(a => !/^brick/.test(a.part)), steps = [], [gx, gy] = bahn[0].pos;
  let nr = Math.max(...alle.map(a => +a.uid.slice(1))), k = 0; const stein = ([part, x, y, z = 0, rot = 0]) => ({ uid: `p${++nr}`, part: `brick-${part}`, pos: [x, y, z * 3], rot });
  for (const [title, hint, l, n] of spec.stuecke) steps.push({ area: spec.namen[0], title, hint, [l.length > 1 ? 'gruppe' : 'satz']: true, parts: [...l.map(([t, x, y, ...q]) => stein([t, gx + x, gy + y, ...q])), ...bahn.slice(k, k += n)] });
  // Turm: alle Säulen ab der ersten erhöhten Rampe, in 2x2-Felder zerlegt
  const oben = new Set(bahn.slice(k)), ab = p.steps.findIndex(s => s.parts.some(a => oben.has(a))), von = p.steps.slice(0, ab).findLastIndex(s => s.parts.some(a => !/^brick/.test(a.part))) + 1, gitter = p.steps.find(s => s.title === 'Gitter').parts.filter(a => a.part === 'brick-2x4').map(a => ({ part: a.part, pos: a.pos, rot: a.rot }));
  // Tunnel hinter dem Schacht: spec.tunnel = Höhe des Dachs je 2 Noppen. Dachsteine stecken abwechselnd hinten und vorne, vorne bleiben dazwischen Fenster, 1 Stein hoch
  const [fx, fy] = bahn.find(a => a.part === 'funnel').pos, wand = []; (spec.tunnel || []).forEach((h, i) => { const x = fx + 6 + 2 * i, hinten = i % 2 === 0; gitter.push({ part: 'brick-2x4', pos: [x, fy + (hinten ? 0 : 2), h * 3], rot: 90 }); wand.push([x, fy, hinten ? h : h + 1], [x, fy + 4, hinten ? h - 1 : h]); });
  const zu = new Set(gitter.flatMap(a => block(a).map(f => [...f, a.pos[2]].join()))), felder = new Map();
  for (const a of p.steps.slice(von).flatMap(s => s.parts).filter(gross)) for (const f of block(a)) { const q = [...f, a.pos[2]]; if (!zu.has(q.join())) felder.set(q.join(), q); }
  for (const [x, y, h] of spec.dazu || []) for (let z = 0; z < h; z++) felder.set([gx + x, gy + y, z * 3].join(), [gx + x, gy + y, z * 3]);
  for (const [x, y, h] of wand) for (let z = 0; z < h; z++) if (!zu.has([x, y, z * 3].join())) felder.set([x, y, z * 3].join(), [x, y, z * 3]);
  const turm = { area: spec.namen[1], title: 'Turm', hint: '', satz: true, parts: [...felder.values()].map(([x, y, z]) => stein(['2x2', x, y, z / 3])) }, b = { ...p, level: 6, huegel: true, place: spec.place, steps: [...steps, turm] };
  const neu = [...verteilen(b, 999, steps.length)]; nr = Math.max(...neu.map(a => +a.uid.slice(1))); neu.push(...gitter.map(a => ({ ...a, uid: `p${++nr}` })));
  turm.parts.push(...gitter, ...oben);
  const { umzug, ...c } = stockwerke(b, steps.length, neu, true); // neue Bahn: kein alter Baustand
  let n = 0; const id = new Map(); c.steps = c.steps.map(s => ({ ...s, parts: s.parts.map(a => { id.set(a.uid, `p${++n}`); return { ...a, uid: `p${n}` }; }) }));
  c.start = { uid: id.get(p.start.uid) }; c.goal = { uid: id.get(p.goal.uid) }; save(c);
}
const E = [1, 0], W = [-1, 0], N = [0, -1], V = [0, 1];
export { E, W, N, V };
