/* =============================================================================
 * A PART AS IT IS WRITTEN for src/emberdeep/17-hands.js, whole and small: what a depth holds for hands, its uses, its floor, its records for a shared
 * world, its maker, its ally, its word of its own, and its show. For the suites alone: lib.mjs's withPart() puts it into a copy of the built page
 * (filed.mjs plays it in a round of three copies, shows.mjs by the show autopilot). It is never in the game, so its words are plain text here: a real
 * part's are lines (TX).
 * ============================================================================= */
{
/* ---------- a lid: a tap opens it, and gold leaps out; there is no more to do at it then (u.dead) ---------- */
function SMP_lid(x, y) { return { kind: 'SMP_lid', x, y, r: 6, solid: false, hittable: false, open: false, shut: false, update() {}, draw(r) { r.prop('crate', this.x, this.y, 0, { color: this.open ? '#6a5030' : '#c8a050' }); } }; }
/** (the burst is a maker: made in a press it shows on every copy. The coin is the host's: a client's own is swept) */
function SMP_burst(x, y) { const n = P.list.length; P.glints(x, y, 10, 12, '#ffd36a', 20); if (P.list.length > n) SMP.bursts++; }   // (counted where it is seen)
const SMP = { bursts: 0, hops: [], wags: 0, drinks: 0, dry: false };
const SMP_opens = t => { t.open = true; SMP_burst(t.x, t.y); ED.drops.push({ kind: 'gold', n: 7, x: t.x, y: t.y + 8, z: 4, vx: 0, vy: 0, vz: 20, t: 0, rest: false, bounces: 0 }); };

/* ---------- a wheel and its gate: held, two seconds in all; let go it sinks back; whole, the gate is open ---------- */
/** the gate stands open where the floor really changed: on another copy changeFloor answers false until the record says so (put, below), so its state is never ahead of the floor */
const SMP_raise = t => { if (!t.up && changeFloor(ED.L, t.gate.map(([cx, cy]) => ({ cx, cy, wall: 0 })), { force: true })) t.up = true; };
function SMP_wheel(x, y, gate) { return { kind: 'SMP_wheel', x, y, r: 5, solid: false, hittable: false, gate, up: false, update() {}, draw(r) { r.prop('barrel', this.x, this.y, 0, { color: '#8a8494', size: 1 + this.use.at * .3 }); } }; }

/* ---------- planks over the dark: a kick, and they go one after another ---------- */
const SMP_drop = (t, n) => { while (t.gone < n && changeFloor(ED.L, [{ cx: t.row[t.gone][0], cy: t.row[t.gone][1], tag: 'pit' }], { paint: false, force: true })) t.gone++; };
function SMP_planks(x, y, row) { return { kind: 'SMP_planks', x, y, r: 4, solid: false, hittable: false, row, gone: 0, go: false, t: 0, update(dt) { if (!this.go || this.gone >= this.row.length) return; this.t += dt; if (this.t > .1) { this.t = 0; SMP_drop(this, this.gone + 1); } }, draw(r) { for (const [cx, cy] of this.row.slice(this.gone)) r.decal(() => r.groundDisc((cx + .5) * T16, (cy + .5) * T16, 7, '#8a6844', 1)); } }; }

/* ---------- where they stand ---------- */
def('placers', 'sample', { dressed: true, proving: true, vs: true, place(L0, R) {
  const m = L0.map, open = (cx, cy) => m.walkable(cx, cy) && !(m.floorTags && m.floorTags[cy * m.w + cx]), at = (cx, cy) => [(cx + .5) * T16, (cy + .5) * T16], sx = Math.floor(L0.start.x / T16), sy = Math.floor(L0.start.y / T16), spots = [];
  for (let r = 3; r < 16 && spots.length < 5; r++) for (let k = 0; k < 24 && spots.length < 5; k++) { const cx = sx + Math.round(Math.cos(k / 24 * TAU) * r), cy = sy + Math.round(Math.sin(k / 24 * TAU) * r); if ([-1, 0, 1].every(a => [-1, 0, 1].every(b => open(cx + a, cy + b))) && spots.every(q => Math.abs(q[0] - cx) + Math.abs(q[1] - cy) > 4)) spots.push([cx, cy]); }
  if (spots.length < 5) return; const [A, B, C, D, F] = spots, lid = addThing(L0, SMP_lid(...at(...A))), wheel = addThing(L0, SMP_wheel(...at(...B), [[B[0], B[1] - 1]])), both = addThing(L0, SMP_lid(...at(...C))), planks = addThing(L0, SMP_planks(...at(D[0] - 1, D[1]), [[D[0], D[1]], [D[0], D[1] + 1]]));
  changeFloor(L0, [{ cx: B[0], cy: B[1] - 1, wall: 3 }], { force: true }); changeFloor(L0, planks.row.map(([cx, cy]) => ({ cx, cy, tag: 'span' })), {});
  addUse(L0, { thing: lid, text: 'Open it', verb: 'Open', can: () => !lid.shut, press(h, u) { SMP_opens(lid); u.dead = true; } });
  addUse(L0, { thing: wheel, text: 'Turn the wheel', verb: 'Turn', can: () => !wheel.up, hold: { secs: 2, keep: true, back: .5, sound: ['clang', .5], done: () => SMP_raise(wheel) } });
  addUse(L0, { thing: both, text: 'Take it', verb: 'Take', press: h => { both.taps = (both.taps || 0) + 1; }, hold: { secs: .4, done: () => { both.holds = (both.holds || 0) + 1; } } });
  addUse(L0, { thing: planks, text: 'Kick them', verb: 'Kick', fight: true, can: () => !planks.go, press: () => { planks.go = true; } });
  addUse(L0, { x: at(...F)[0], y: at(...F)[1], size: 5, text: 'Drink', verb: 'Drink', can: () => !SMP.dry, press(h, u) { SMP.drinks++; u.dead = true; } });   // (a spring, a place alone: one draught)
} });

/* ---------- its show: nothing its uses do not do by themselves ---------- */
def('shows', 'sample', { step() { SMP.shows = (SMP.shows || 0) + 1; return false; } });

/* ---------- for a shared world ---------- */
function SMP_dog(h, x, y) { const a = { kind: 'SMP_dog', team: 'hero', owner: h, x, y, vx: 0, vy: 0, facing: 0, r: 4, alive: true, tail: 0, update(dt) { if (ED.net !== 'client') this.tail = (this.tail + dt) % 4; return true; }, draw(r) { r.shadow(this.x, this.y, 4, .4); } }; ED.allies.push(a); return a; }
netFile({
  things: {
    SMP_lid: { read: t => [t.open ? 1 : 0, t.taps || 0, t.holds || 0], put(t, r) { t.open = !!r[0]; t.taps = r[1]; t.holds = r[2]; } },
    SMP_wheel: { read: t => [t.up ? 1 : 0], put(t, r) { if (r[0]) SMP_raise(t); } },
    SMP_planks: { read: t => [t.go ? 1 : 0, t.gone], put(t, r) { t.go = !!r[0]; SMP_drop(t, r[1]); }, step: null }
  },
  makers: { SMP_burst: [() => SMP_burst, f => { SMP_burst = f; }] },
  allies: { SMP_dog: { born: a => ({ x: Math.round(a.x), y: Math.round(a.y) }), make: (d, h) => SMP_dog(h, d.x, d.y), read: a => [Math.round(a.tail * 10) / 10], put(a, r) { a.tail = r[0]; }, gone() { SMP.wags = -1; } } },
  did: { SMP_hop: { go(h, g) { if (g[0] === 'no') return false; SMP.hops.push([h.pid, ...g]); return true; }, missed(h, g) { SMP.missed = [h.pid, ...g]; } } }
});
window.__sample = { SMP, dog: SMP_dog, say: (...a) => netDid(...a), lid: () => ED.L.things.filter(t => t.kind === 'SMP_lid'), thing: k => ED.L.things.find(t => t.kind === k) };
}
