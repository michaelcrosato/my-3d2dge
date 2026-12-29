// Three hands at one doorway. The oak lies right against the portcullis, which can still move while somebody holds the oak.
// The lever must keep working either way round, without giving a third player a path through shut doors.
import { game, check, done, player } from './lib.mjs';
async function hall() {
  const G = await game({ depth: 8, keep: true, draw: 0, heroes: 3 }), [h, q, r] = G.hs;
  const t = G.L.BWD.find(t => t.kind === 'BWD_door'), g = t.gate, lever = t.q.lever;
  G.ED.foes = G.ED.foes.filter(m => t.q.foes.includes(m));
  const at = (p, d, b = 0) => G.put(p, ...G.page.window.__edTimber.at(t, d, b), t.a + Math.PI);
  const [brace, heave, pull] = G.hs.map(p => { p.inv = 99; return player(G, p); });
  at(h, 9); at(q, 14, -15); G.put(r, lever.x + 10, lever.y); await G.step(5);
  const side = () => (q.x - t.x) * t.c + (q.y - t.y) * t.s;
  const tap = async key => { key(true); await G.step(3); key(false); };
  return { G, h, q, t, g, brace, heave, pull, side, tap };
}
{
  const { G, h, q, t, g, brace, heave, pull, side, tap } = await hall();
  brace(true); await tap(pull);
  await G.until(() => g.z < 1 && !g.to, 100);
  check(t.holder === h && t.st === 1 && g.shut && !g.to && g.z < 1, 'one holds the oak, another drops the iron');
  let free = 0, through = 0; heave(true);
  await G.step(200, i => {
    if (i === 3) heave(false);
    if (t.st !== 1) return false;
    if (q.HND_u === g.use || q.act?.gate === g) free++;
    if (side() < 0) through++;
  });
  brace(false);
  check(t.st === 3 && !free && !through && g.shut, 'the third cannot lift the oak by its iron or pass under it', [t.st, free, through, g.shut]);
  await G.until(() => q.HND_u === g.use, 24); await tap(heave);
  await G.until(() => side() < -16, 200);
  check(side() < -16, 'once the oak is open he can still lift the grate and go through', [side(), q.act?.name]);
}
{
  const { G, h, q, t, g, brace, heave, pull, tap } = await hall();
  await tap(pull); await G.until(() => q.HND_u === g.use, 120); heave(true);
  await G.until(() => q.act?.gate === g && g.z > 18, 160);
  await tap(pull); await G.until(() => g.to && g.z >= 22, 120);
  check(g.to && !g.shut && q.act?.gate === g && g.use.who === q, 'the lever raises the iron while somebody bears it', [g.to, g.shut, q.act?.name, g.z]);
  await tap(brace); await G.step(8);
  check(!t.st && !t.holder && h.HND_u !== t.use, 'the oak cannot close on the bearer');
  heave(false); await G.until(() => h.HND_u === t.use, 180); await tap(brace);
  check(t.holder === h && t.st === 1, 'when he is through the hold is offered again', [t.st, h.HND_u?.id, q.act?.name, g.to]);
}
done();
