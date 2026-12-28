// Prüft alle bahn-*.json gegen R1 bis R9 (SPEC.md, 6.4) und baut daraus je eine Seite in fertig/.
// Aufruf: node bahnen/bauen.mjs
import { blicke } from './blick.mjs';
import { readFileSync, writeFileSync, mkdirSync, readdirSync, cpSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
const dir = fileURLToPath(new URL('.', import.meta.url)), read = f => readFileSync(dir + f, 'utf8');
const kern = read('kern.js');
const { T, LINE, foot, turnXY, route, track, launch, step, crash, GAP, BR, H, ways } = new Function(kern + ';return{T,LINE,foot,turnXY,route,track,launch,step,crash,GAP,BR,H,ways}')();

for (const k in LINE) { const f = LINE[k]; let l; LINE[k] = () => (l ??= f()).map(p => [...p]); } // Mittellinien nur einmal berechnen
const cells = (a, [x, y, w, d]) => { // gedrehtes Feld als Noppenliste
  const out = [];
  for (let i = x; i < x + w; i++) for (let j = y; j < y + d; j++) out.push(turnXY(a, i + .5, j + .5).map(Math.floor).join());
  return out;
};
export function check(b) {
  const err = [], done = [], need = {};
  const fail = (rule, s, text) => err.push(`${b.id}, Schritt ${s}, ${rule}: ${text}`);
  b.steps.forEach((s, i) => {
    const nr = i + 1, before = [...done];
    // Säule: bis zu 8 gleiche Steine genau übereinander gelten als ein Teil
    const pile = s.parts.length > 1 && s.parts.every((a, k) => /^(brick|plate)/.test(a.part) && a.pos[0] === s.parts[0].pos[0] && a.pos[1] === s.parts[0].pos[1] && a.rot === s.parts[0].rot && a.pos[2] === s.parts[0].pos[2] + Math.round(T[a.part].h * 3) * k);
    // Reihe: bis zu 5 Geraden (ab Stufe 5: 12) hintereinander gelten ebenso als ein Teil
    const row = s.parts.length > 1 && s.parts.every((a, k) => a.part === 'track-straight' && a.pos[2] === 0 && (!k || Math.abs(a.pos[0] - s.parts[k - 1].pos[0]) + Math.abs(a.pos[1] - s.parts[k - 1].pos[1]) === 2 && a.pos[0] - s.parts[k - 1].pos[0] === s.parts[1].pos[0] - s.parts[0].pos[0]));
    const flach = b.level > 4 && s.parts.length > 1 && s.parts.every(a => /^brick/.test(a.part) && a.pos[2] === s.parts[0].pos[2]); // Wegsteine oder ein Turmring
    let near = false;
    // Baugruppe (ab Stufe 5): wird für sich zusammengesteckt, alle Teile hängen über Noppen zusammen
    if (s.satz) { // mehrere Einzelteile oder Baugruppen hintereinander
      if (b.level < (s.ebene ? 2 : 5) || s.parts.length > (s.ebene && b.level < 5 ? 10 : 50) || new Set(s.parts.map(a => a.part)).size > 6) fail('R7', nr, 'zu viel für einen Schritt');
    } else if (s.gruppe) {
      const f = s.parts.map(a => { const t = T[a.part]; return { z: a.pos[2], o: a.pos[2] + Math.round(t.h * 3), top: t.top ? cells(a, t.top) : [], sock: new Set([t.sock || [0, 0, t.w, t.d], t.sock2 || [0, 0, 0, 0]].flatMap(q => cells(a, q))) }; }), da = new Set([0]);
      for (let k = 0; k < f.length; k++) f.forEach((p, x) => { if (!da.has(x) && [...da].some(y => { const q = f[y]; return p.z === q.o && q.top.some(c => p.sock.has(c)) || q.z === p.o && p.top.some(c => q.sock.has(c)); })) da.add(x); });
      if (b.level < 5 || da.size < f.length || f.length > 36 || new Set(s.parts.map(a => a.part)).size > 5) fail('R7', nr, 'keine gültige Baugruppe');
    } else if (flach) { if (s.parts.length > 6) fail('R7', nr, 'höchstens 6 Steine auf einer Lage'); }
    else if (s.parts.length < 1 || s.parts.length > (pile ? (b.level > 4 ? 12 : 8) : row ? (b.level > 4 ? 12 : 5) : 2) || new Set(s.parts.map(a => a.part)).size > 1) fail('R7', nr, 'höchstens 2 gleiche Teile je Schritt');
    if (!i && s.parts.length !== 1 && b.level < 5) fail('R9', nr, 'erster Schritt braucht genau 1 Teil');
    for (const a of s.parts) {
      const t = T[a.part]; if (!t) { fail('R1', nr, `unbekanntes Teil ${a.part}`); continue; }
      const [w, d] = foot(a), z = a.pos[2] / 3;
      const n = { a, z, h: t.h, body: new Set(cells(a, [0, 0, t.w, t.d])), top: t.top ? cells(a, t.top) : [], x: a.pos[0], y: a.pos[1], w, d };
      const sock = [t.sock || [0, 0, t.w, t.d], t.sock2 || [0, 0, 0, 0]].flatMap(f => cells(a, f));
      if ((need[a.part] = (need[a.part] || 0) + 1) > t.q && !(b.level > 5 && /^brick/.test(a.part))) fail('R1', nr, `nur ${t.q}x ${t.n} im Set`);
      if (n.x < 0 || n.y < 0 || n.x + w > 32 || n.y + d > 32 || z < 0) fail('R2', nr, `${a.uid} liegt neben der Platte`);
      for (const o of done) if ([...n.body].some(c => o.body.has(c))) {
        if (z < o.z + o.h - 1e-6 && o.z < z + n.h - 1e-6) fail('R2', nr, `${a.uid} überschneidet ${o.a.uid}`);
        else if (o.z > z) fail('R4', nr, `${o.a.uid} ist im Weg über ${a.uid}`);
      }
      if (z > 0 && !(pile && a !== s.parts[0]) && !(s.gruppe || s.satz ? done : before).some(o => Math.abs(o.z + o.h - z) < 1e-9 && o.top.some(c => sock.includes(c)))) fail('R3', nr, `${a.uid} steckt auf nichts`);
      const touch = o => { const g = [Math.min(n.x + w, o.x + o.w) - Math.max(n.x, o.x), Math.min(n.y + d, o.y + o.d) - Math.max(n.y, o.y), Math.min(z + n.h, o.z + o.h) - Math.max(z, o.z)].sort((p, q) => p - q); return Math.abs(g[0]) < 1e-9 && g[1] > 0; };
      if (s.ebene === 1 && before.some(o => o.z === 0 && Math.max(n.x - o.x - o.w, o.x - n.x - w, 0) + Math.max(n.y - o.y - o.d, o.y - n.y - d, 0) <= 2)) near = true; // Grundriss einer Mauer: höchstens 2 Noppen Abstand, gelb angezeigt
      if (before.some(touch)) near = true;
      if (i && !(pile || row || s.gruppe || s.satz ? near || a !== s.parts.at(-1) : (flach ? done : before).some(touch))) fail('R9', nr, `${a.uid} berührt kein früheres Teil`);
      done.push(n);
    }
  });
  const parts = b.steps.flatMap(s => s.parts), last = b.steps.length, rs = ways(b).map(w => route(parts, w.start.uid, w.goal.uid, w.start.dir));
  for (const r of rs) {
  if (!r.ok) fail('R5', last, `Weg endet nach ${r.used.map(a => a.uid).join(' > ')}`);
  if (!b.huegel && r.pts.some((p, i) => i && p[2] > r.pts[i - 1][2] + 1e-4)) fail('R6', last, 'Weg führt bergauf');
  }
  // Beim Zusammenstoß (crash) treffen sich beide Wege am selben Punkt
  if (b.crash && rs.every(r => r.ok) && (rs.length !== 2 || rs[0].pts.at(-1).slice(0, 3).some((v, i) => Math.abs(v - rs[1].pts.at(-1)[i]) > 1e-6))) fail('R5', last, 'Die Wege treffen sich nicht in der Mitte');
  // Jede Seite einer Kreuzung ist an eine Rinne angeschlossen oder durch ein Teil verschlossen
  for (const o of done.filter(o => o.a.part === 'track-cross')) for (const [x, y] of [[-1, 0], [2, 0], [0, -1], [0, 2]]) {
    const side = [0, 1].map(k => [o.x + x + (x ? 0 : k), o.y + y + (x ? k : 0)].join());
    if (!done.some(p => p.z <= o.z && p.z + p.h > o.z && side.every(c => p.body.has(c)))) fail('R5', last, `${o.a.uid} ist an einer Seite offen`);
  }
  // R10: Zwei Steine, die zusammen genau einen größeren ergeben, werden durch ihn ersetzt, solange der Bestand reicht
  const st = done.filter(o => /^brick/.test(o.a.part));
  if (!b.bridge) for (const o of st) for (const p of st) if (o.z === p.z) { // bei Säulen (bridge) stehen kleine Steine absichtlich nebeneinander
    const row = o.y === p.y && o.d === p.d && o.x + o.w === p.x, col = o.x === p.x && o.w === p.w && o.y + o.d === p.y;
    if (!row && !col) continue;
    const big = 'brick-' + [row ? o.w + p.w : o.w, col ? o.d + p.d : o.d].sort().join('x');
    if (T[big] && (parts.filter(a => a.part === big).length < T[big].q)) fail('R10', last, `${o.a.uid} und ${p.a.uid} ergeben zusammen einen ${T[big].n}`);
  }
  // R11: Über der Rinne ist mindestens 1 Stein Platz für die Murmel. Wendekurven dürfen genau übereinander stecken (Kreisel), vom Owner bestätigt
  const bows = done.filter(o => /^turn/.test(o.a.part)).map(o => [o, LINE[o.a.part]().map(([x, y, z]) => [...turnXY(o.a, x, y), z / H + o.z])]);
  // Nur Teile ansehen, die über dieser Noppe liegen
  const uber = new Map(), leer = []; for (const o of done) for (const c of o.body) uber.has(c) ? uber.get(c).push(o) : uber.set(c, [o]);
  const bogen = new Map(); for (const q of bows) for (const c of q[0].body) bogen.has(c) ? bogen.get(c).push(q) : bogen.set(c, [q]);
  for (const r of rs) for (const [x, y, z] of r.pts.slice(0, -1)) { // der letzte Punkt liegt genau am Stopper
    const rim = z / H, c = [Math.floor(x - 1e-6), Math.floor(y - 1e-6)].join();
    const o = (uber.get(c) || leer).find(o => o.a.part !== 'funnel' && o.z + o.h > rim + 1e-6 && (o.z < rim + 1 - 1e-6) && !r.used.includes(o.a) && !/^turn-[bc]/.test(o.a.part))
      // auch die eigene Bahn darf nicht direkt auf der Rinne liegen, geprüft über die Breite der Murmel (Realtest bahn-14: blieb im Tunnel stecken)
      || [-.5, .5].flatMap(u => [-.5, .5].flatMap(v => uber.get([Math.floor(x + u), Math.floor(y + v)].join()) || leer)).find(o => o.z > rim - .01 && o.z < rim + 1 - 1e-6 && !/^turn|funnel/.test(o.a.part) && r.used.includes(o.a))
      || (bogen.get(c) || leer).find(([o, l]) => l.some(p => Math.hypot(p[0] - x, p[1] - y) < .8 && p[2] > rim + .3 && p[2] < rim + 1.65))?.[0];
    if (o) { fail('R11', last, `unter ${o.a.uid} ist zu wenig Platz für die Murmel`); break; }
  }
  // R12: An die Murmel im Ziel kommt eine Hand heran: nichts darüber und auf einer Seite 4x4 Noppen ohne Teile, die mehr als 2 Steine hoch sind
  if (!b.crash) for (const w of ways(b)) {
    const g = done.find(o => o.a.uid === w.goal.uid), hit = (x, y) => done.some(o => o !== g && o.z + o.h > g.z + 2 && o.body.has([x, y].join()));
    const oben = [...g.body].some(c => done.some(o => o !== g && o.body.has(c) && o.z > g.z));
    const frei = [[1, 0], [-1, 0], [0, 1], [0, -1]].some(([x, y]) => [-1, 0, 1, 2].every(k => [1, 2, 3, 4].every(n => !hit(g.x + (x > 0 ? 1 + n : x < 0 ? -n : k), g.y + (y > 0 ? 1 + n : y < 0 ? -n : k)))));
    if (oben || !frei) fail('R12', last, oben ? 'über dem Ziel ist ein Teil im Weg' : 'das Ziel ist von allen Seiten zugebaut');
  }
  // R18: Freier Fall. Fällt die Murmel tiefer als 2 Steine unter die Füße des Trichters, ist der Schacht hinten und an beiden Seiten zu, Lücken sind höchstens 1 Stein hoch. Vorne darf er offen sein
  for (const r of rs) for (const f of r.used.filter(a => a.part === 'funnel')) {
    const u = r.used[r.used.indexOf(f) + 1], [x, y] = turnXY(f, 3, 3).map(Math.round), fuss = f.pos[2] / 3, rand = u ? u.pos[2] / 3 + T[u.part].h : fuss; if (fuss - rand <= 2) continue;
    if (fuss - rand > 8) fail('R18', last, 'die Murmel fällt zu tief');
    const zu = (a, z) => a.every(c => (uber.get(c.join()) || []).some(o => o.z <= z && o.z + o.h > z)), offen = [[-2, 0], [1, 0], [0, -2], [0, 1]].map(([i, j]) => { const c = [0, 1].map(k => i ? [x + i, y - 1 + k] : [x - 1 + k, y + j]); let n = 0, m = 0; for (let z = rand - 1; z < fuss; z++) m = Math.max(m, n = zu(c, z) ? 0 : n + 1); return m; }).sort((p, q) => q - p);
    if (offen[1] > 1) fail('R18', last, 'der Schacht ist nicht dicht');
  }
  // R6: Hügel nur mit genug Schwung, auch für leichte Murmeln, die abheben und springen
  if (b.huegel && rs.every(r => r.ok)) for (const r of rs) {
    const an = (x, y) => (uber.get([Math.floor(x + 1e-6), Math.floor(y + 1e-6)].join()) || []), dach = (x, y, z) => Math.min(99, ...an(x, y).filter(o => o.z > z / H + .5 && !r.used.includes(o.a)).map(o => o.z)) * H;
    const wand = (x, y, dx, dy) => Math.min(...[-1.5, 1.5].map(k => Math.max(0, ...an(x - dy * k, y + dx * k).filter(o => /^brick/.test(o.a.part)).map(o => o.z + o.h)))) * H, [m, s] = flug(r, dach, wand);
    if (m.an < .97 || m.gut < .93 || s.an < .75) fail('R6', last, `über die Hügel kommen ${JSON.stringify([m, s])}`);
  }
  const span = [, [10, 20], [21, 40], [36, 60], [61, 100], [81, 150], [151, 450]][b.level];
  if (parts.length < span[0] || parts.length > span[1]) fail('R8', last, `${parts.length} Teile passen nicht zu Stufe ${b.level}`);
  return { err, parts, rs };
}
// Längsschnitt vom Loch im Trichter bis ins Ziel: Fall, Abprallen im Schacht und unter dem Dach (dach: Unterkante über einer Stelle), Rollen, Drall, Abheben an Kuppen
// Zwei Gruppen von Murmeln: normale und stark springende. an = im Ziel, gut = dabei nie höher als 0,7 Noppen über der Rinne oder höher als die Wände auf beiden Seiten (wand)
export function flug(r, dach, wand) {
  const von = r.pts.findLastIndex(p => p[4]), l = r.pts.slice(von), dx = .02, z = [], o = [], w0 = []; let s = 0;
  for (let i = 1; i < l.length; i++) { const d = Math.hypot(l[i][0] - l[i - 1][0], l[i][1] - l[i - 1][1]); if (d < 1e-9) continue; while (z.length * dx <= s + d) { const f = (z.length * dx - s) / d, m = [0, 1, 2].map(k => l[i - 1][k] + (l[i][k] - l[i - 1][k]) * f); z.push(m[2]); o.push(dach(...m) - BR + GAP); w0.push(Math.max(m[2] + .7, wand(m[0], m[1], (l[i][0] - l[i - 1][0]) / d, (l[i][1] - l[i - 1][1]) / d))); } s += d; }
  // x = 0 ist die Mitte des Schachts, er reicht 1 Noppe weit, dahinter liegt die Rampe unter dem Gitter
  const n = z.length - 1, hoehe = x => { if (x < 0) return z[0] - x * .25; /* auch hinter der Mitte ist die Rampe schräg */ const i = Math.min(n - 1, Math.floor(x / dx)), f = x / dx - i; return z[i] * (1 - f) + z[i + 1] * f; }, oben = x => x < 1 ? 1e3 : o[Math.min(n, Math.floor(x / dx))];
  const sl = x => (hoehe(x + .16) - hoehe(x - .16)) / .32, kr = x => (sl(x + .06) - sl(x - .06)) / .12, fall = r.pts[von - 39][2], tunnel = (() => { let x = 1; while (oben(x) < 500 && x < n * dx) x += .1; return x + BR; })(), rand = 1 - BR;
  const lauf = (mu, e, v0, x0) => { let x = x0, y = fall, vx = v0, vy = 0, v = 0, w = 0, luft = true, hoch = -9; const dt = .003; // Schwerkraft 1, Längen in Noppen
    for (let t = 0; t < 300; t += dt) {
      if (x > n * dx - 1.5) return { an: true, hoch };
      if (!luft) { const a = sl(x), c = 1 / Math.hypot(1, a), druck = c + v * v * kr(x) * c ** 3; if (druck < 0) { luft = true; w = v; vx = v * c; vy = v * a * c; y = hoehe(x); continue; }
        v += (-5 / 7 * a * c - 5 / 7 * mu * druck) * dt; x += v * c * dt; y = hoehe(x); if (v <= 0 && x > .5 && Math.abs(a) < .02 && Math.abs(v) < .02) break; if (v < 0 && x < -rand) { x = -rand; v = -v * e; } continue; }
      vy -= dt; const u = x + vx * dt; y += vy * dt;
      if (u < -rand) { x = -rand; vx = Math.abs(vx) * e; } else if (u > rand && u < 1 && y > oben(1) + BR) { x = rand; vx = -Math.abs(vx) * e; } else if (vx > 0 && u < tunnel && y > oben(u + BR) + BR && y <= oben(x + .6) + BR) vx = -vx * e; else x = u;
      if (x >= 1 && y > oben(x) && vy > 0) { vy = -vy * e; y = oben(x); } if (x > 1) hoch = Math.max(hoch, y - w0[Math.min(n, Math.floor(x / dx))]);
      if (y <= hoehe(x)) { const a = sl(x), c = 1 / Math.hypot(1, a), k = -e * (vy * c - vx * a * c), q = (5 * (vx * c + vy * a * c) + 2 * w) / 7; w = q; y = hoehe(x); if (k < .12) { luft = false; v = q; } else { vx = q * c - k * a * c; vy = q * a * c + k * c; } } }
    return { an: false, x, hoch }; };
  let sd = 11; const w = () => (sd = sd * 16807 % 2147483647) / 2147483647;
  return [[.25, .5], [.5, .75]].map(([a, b]) => { const l = Array.from({ length: 150 }, () => lauf(.015 + w() * .03, a + w() * (b - a), w() - .5, w() * .4 - .2)); return { an: l.filter(q => q.an).length / 150, gut: l.filter(q => q.an && q.hoch <= 0).length / 150, wo: l.filter(q => !q.an).map(q => Math.round(q.x)).sort((a, b) => a - b) }; });
}
export function simulate(r, knall) { // nur für die Animation, ersetzt keinen Realtest
  const k = track(r.pts.map(([x, y, z, k, l]) => [x, y, z - GAP, k, l])), q = launch(); if (knall) crash(k); let t = 0, vmin = 99, vmax = 0, da = false;
  while (!q.done && t < 30) { step(k, q, 1 / 480); t += 1 / 480; if (q.s < k.len - 1.5 && q.v > 0) vmin = Math.min(vmin, q.v); vmax = Math.max(vmax, q.v); if (q.s >= k.len - 1e-6) da = true; }
  return { t, rest: knall && da ? 0 : k.len - q.s, // nach dem Zusammenstoß darf die Murmel zurückrollen
    vmin, vmax };
}
if (process.argv[1] === fileURLToPath(import.meta.url)) {
  mkdirSync(dir + 'fertig', { recursive: true });
  // Skript der Vorlage muss lesbar sein, sonst bleibt die Seite leer. new Function führt nichts aus
  new Function(read('vorlage.html').match(/<script>([\s\S]*)<\/script>/)[1].replace('/*KERN*/', () => kern));
  const gut = [], js = b => JSON.stringify(b);
  // Schrift und 3D-Bibliothek liegen bei, die Seite lädt nichts von fremden Servern (D36)
  const schrift = [500, 700, 800].map(w => `@font-face{font-family:"Baloo 2";font-weight:${w};font-display:swap;src:url(fremd/baloo-2-latin-${w}-normal.woff2) format("woff2")}`).join('\n');
  cpSync(dir + 'fremd', dir + 'fertig/fremd', { recursive: true });
  writeFileSync(dir + 'fertig/hinweise.html', read('hinweise.html').replace('/*SCHRIFT*/', schrift));
  const page = (file, titel, suche, list) => writeFileSync(dir + `fertig/${file}.html`, read('vorlage.html').replace('/*SCHRIFT*/', schrift).replace('/*KERN*/', () => kern).replace('/*BAHNEN*/[]', () => js(list)).replaceAll('%TITEL%', titel).replaceAll('%SUCHE%', suche));
  for (const f of readdirSync(dir).filter(f => /^bahn-\d+\.json$/.test(f)).sort()) {
    const b = JSON.parse(read(f)), { err, parts, rs } = check(b);
    if (err.length) { console.error(err.join('\n')); process.exitCode = 1; continue; }
    const sims = rs.map(r => simulate(r, b.crash)), s = sims.find(s => !(s.rest <= 1.5) || s.t >= 30) || sims[0];
    if (!(s.rest <= 1.5) || s.t >= 30) { console.error(`${b.id}: Murmel bleibt in der Animation ${s.rest.toFixed(1)} Noppen vor dem Ziel stehen`); process.exitCode = 1; continue; }
    const sicht = blicke(b, T, foot); b.blick = sicht.blick; b.abstand = sicht.abstand; gut.push(b);
    page(b.id, `Murmelbricks: ${b.name}`, `Bauanleitung für die Murmelbahn „${b.name}“ aus ${parts.length} Klemmbausteinen, Schritt für Schritt in drehbarem 3D. Erst Teile sammeln und abhaken, dann bauen und am Ende die Murmel rollen lassen. Bunte, kindgerechte Seite fürs Handy, ähnlich einem Bauheft für Bausteine.`, [b]);
    console.log(`${b.id} „${b.name}“ ok: ${parts.length} Teile, ${b.steps.length} Schritte, ${sims.map(s => `Lauf ${s.t.toFixed(1)} s, Tempo ${s.vmin.toFixed(1)} bis ${s.vmax.toFixed(1)}`).join(' | ')}, schlecht zu sehen ${sicht.vorher} -> ${sicht.nachher}`);
  }
  // Die App: Startbildschirm mit allen Bahnen, nach Stufe und Teilezahl sortiert (D39)
  const teile = b => b.steps.reduce((n, s) => n + s.parts.length, 0);
  gut.sort((a, b) => a.level - b.level || teile(a) - teile(b));
  page('index', 'Murmelbricks', `App mit ${gut.length} Murmelbahnen aus Klemmbausteinen zum Nachbauen. Auf dem Startbildschirm drehen sich alle Bahnen in 3D, man filtert nach Stufe und Besonderheiten und markiert gebaute Bahnen mit einem Stern. Jede Bahn öffnet eine Anleitung Schritt für Schritt mit Teileliste, drehbarem Modell und rollender Murmel. Bunt und kindgerecht fürs Handy, wie ein Bauheft.`, gut);
  console.log(`App mit ${gut.length} Bahnen: fertig/index.html`);
}
