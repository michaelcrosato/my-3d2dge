/* =============================================================================
 * TOOLS AND TUNING: the playtester's two pages of Settings (64-menu.js draws them; their rows are 60a-rows.js's). In English: they are for whoever makes the game better.
 *   Tools    six tabs. Cheats: the switches (invulnerable, unlimited resources, no cooldowns, monsters that stand still, a paused or faster world, the collision circles). Travel: any
 *            depth, every place, mechanics added to each depth. Spawn: monsters, bosses, bots beside you. Hero: points, skills, arts, levels, gold, items. Autopilot: it plays your
 *            hero, or runs depth after depth. Report: a session recorded for a bug report. They act on the hero you play, and he saves as usual: the whole game is a test bench. The
 *            switches last for this visit
 *   Tuning   the game's rule numbers (01-tune.js), a tab a part of the game: Simple shows the few that change it the most, Advanced every one. Each says what it changes, its default and
 *            which source file reads it. The inspectors change one monster, boss, item or skill: those edits are kept as overrides (ed:tune:ovr) and laid over the registries when
 *            the game loads
 * ============================================================================= */
const DEV_DEFAULT = {
  god: false,
  resources: false,
  cooldowns: false,
  freezeFoes: false,
  paused: false,
  speed: 1,
};
const DEV = {
  ...DEV_DEFAULT,
  steps: 0,
  depth: 1,
  monster: "husk",
  count: 1,
  elite: 0,
  rarity: 3,
  itemLevel: 1,
  boss: null,
  mechs: [], // the mechanics added to every depth from the next one (46-mechanics-a.js reads them)
  runFrom: 1,
  runTo: 10,
};
/** true while the hero is in a world the tools can act on (the town, a depth, the Proving Grounds) */
const devInWorld = () => !!ED.hero && !!ED.L && ["town", "level", "proving"].includes(ED.mode);
function devRestore() {
  if (!ED.hero) return;
  reviveHero(ED.hero);
  ED.hero.cds = {};
  ED.hero.dodges = ED.hero.maxDodge;
  ED.hero.inv = 1;
}
function devStep() {
  if (!DEV.paused || !devInWorld()) return;
  // Step the same scene update used by live play, with the panels and their buttons put aside meanwhile, and the press
  // that asked for it used up: the step reads the buttons too, and would press this one again.
  const { stack, hot } = UI;
  UI.stack = [];
  UI.hot = [];
  game.input.consumeAll();
  DEV.steps = 1;
  try {
    game.scene.update(1 / 60);
  } finally {
    DEV.steps = 0;
    UI.stack = stack;
    UI.hot = hot;
    syncTouchControls(true);
  }
}
function devTravel(depth) {
  if (!Number.isFinite(depth)) return;
  DEV.depth = clamp(Math.round(depth), 1, 500);
  if (!ED.hero || ED.mode === "title") ED.hero = loadHeroOrNew(); // from the title: the chosen character's hero
  ED.savedLevel = null;
  devRestore();
  UI.closeAll();
  descend(DEV.depth);
}
function devSpawn(boss = false) {
  if (!devInWorld()) return;
  if (ED.foes.length >= 300) {
    menuSay("Spawn limit reached (300). Clear the monsters first.");
    return;
  }
  const h = ED.hero;
  const count = Math.min(boss ? 1 : DEV.count, 300 - ED.foes.length);
  for (let i = 0; i < count; i++) {
    const a = h.facing + (i - (DEV.count - 1) / 2) * 0.4,
      pt = {
        x: h.x + Math.cos(a) * 52,
        y: h.y + Math.sin(a) * 52,
        z: 0,
        r: 8,
        step: 2,
      };
    ED.L.map.collide(pt);
    const m = boss
      ? spawnBoss(DEV.boss || Object.keys(REG.bosses)[0], pt.x, pt.y, {
          level: Math.max(1, ED.depth),
        })
      : spawnMonster(DEV.monster, pt.x, pt.y, {
          level: Math.max(1, ED.depth),
          elite: DEV.elite,
        });
    if (m && boss) {
      ED.boss = m;
      wakeBoss(m);
    }
  }
  menuSay(
    "Spawned " + (boss ? "the boss" : count + (count === 1 ? " monster" : " monsters")) + ". Back to resume.",
  );
}
/** a bot's seat in the world (19-heroes.js): a character nobody plays yet, else the first; he drops in beside you */
function devCompanion() {
  if (!devInWorld() || !PTY_can()) return menuSay("No companions here: a round and a scene are played alone.");
  const ids = Object.keys(REG.characters), taken = ED.heroes.map((h) => h.character);
  const h = PTY_botSeat({ character: ids.find((id) => !taken.includes(id)) || ids[0], drop: true });
  menuSay(h ? seatName(h) + ", " + characterOf(h).name + ", joins you. Back to resume." : "The party is full: four heroes at most.");
}

/* =============================================================================
 * TUNING: overrides (one field of one registered part: a monster, a boss, an item base, an affix, a skill), what the inspectors know of the fields, the rows
 * ============================================================================= */
/** tier: Simple (1) or Advanced (2), kept; pick: the part each inspector shows; sure: the reset that waits for its second press, and since when */
const DEV_UI = { tier: E.store.get("ed:dev:tier", 1), pick: {}, sure: null, sureT: 0 };
const TUNE_OVR = {};
const TUNE_ORIG = {};
{
  const saved = E.store.get("ed:tune:ovr", {});
  if (saved && typeof saved === "object")
    for (const k in saved) if (Number.isFinite(saved[k])) TUNE_OVR[k] = saved[k];
}
/** 'archetypes.husk.attacks.0.dmg' -> [the object holding it, its last key] (null if the part or path is gone) */
function ovrSlot(key) {
  const [kind, id, ...path] = key.split(".");
  let o = REG[kind] && REG[kind][id];
  if (!o || !path.length) return null;
  for (let i = 0; i < path.length - 1; i++) {
    o = o[path[i]];
    if (!o || typeof o !== "object") return null;
  }
  return [o, path[path.length - 1]];
}
/** the value a field had before any override (what Reset brings back) */
function ovrDefault(key) {
  if (key in TUNE_ORIG) return TUNE_ORIG[key];
  const s = ovrSlot(key);
  return s ? s[0][s[1]] : undefined;
}
function ovrWrite(key, v) {
  const s = ovrSlot(key);
  if (!s) return false;
  if (!(key in TUNE_ORIG)) TUNE_ORIG[key] = s[0][s[1]];
  if (v === undefined) {
    if (TUNE_ORIG[key] === undefined) delete s[0][s[1]];
    else s[0][s[1]] = TUNE_ORIG[key];
  } else s[0][s[1]] = v;
  const [kind, id] = key.split(".");
  if (kind === "archetypes") REG.archetypes[id]._measured = false; // (its swings are measured again)
  return true;
}
function ovrSet(key, v) {
  if (v === undefined) delete TUNE_OVR[key];
  else TUNE_OVR[key] = v;
  ovrWrite(key, v);
  E.store.set("ed:tune:ovr", TUNE_OVR);
  if (ED.hero && ED.hero.stats) computeStats(ED.hero);
}
for (const k in TUNE_OVR) ovrWrite(k, TUNE_OVR[k]);
const ovrCount = (prefix) => Object.keys(TUNE_OVR).filter((k) => k.startsWith(prefix)).length;

/* ---------- what the inspectors show: every number in a part's spec, with plain words for the known ones ---------- */
const DEV_SKIP = new Set(["palettes", "pal", "rig", "blob", "look", "over", "colors", "names", "runes", "tags", "themes", "slots", "music", "combo", "patterns", "body"]);
const DEV_FIELD = {
  archetypes: {
    hp: "Life at depth 1. Depth multiplies it (Monsters > Life growth per depth), then the Settings slider.",
    dmg: "Damage of one hit at depth 1, before each attack's own multiplier.",
    speed: "Walking speed in world units a second (16 is one tile; the hero runs 84).",
    r: "Body radius: how wide it is for collisions and for your swings to connect.",
    xp: "Experience it gives at depth 1 (grows with depth).",
    mass: "Weight. Knockback is divided by it; at 2 or more its swings also wind up slower.",
    armor: "Armor against physical hits (grows with depth).",
    weight: "How often it is picked for a pack, against the others allowed here (husks are 14, most 4 to 12). 0 removes it from random packs.",
    minDepth: "The first depth it can appear on (a pack may reach 2 depths ahead).",
    head: "Height of its head: where hits spark and damage numbers appear.",
    "attacks.*.dmg": "This attack's damage, times the monster's damage.",
    "attacks.*.wind": "Wind-up length, times the move's own (higher is slower and easier to dodge).",
    "attacks.*.recover": "Extra seconds it stays open after the swing.",
    "attacks.*.cool": "Seconds it waits after this attack before the next.",
    "attacks.*.kb": "How hard this attack shoves you.",
    "attacks.*.half": "Half the width of its swing, in radians (1.1 is about 63 degrees each side).",
    "shot.every": "Seconds between its shots (plus a random extra).",
    "shot.speed": "Speed of its projectiles.",
    "shot.dmg": "Shot damage, times the monster's damage.",
    "shot.n": "Projectiles per volley.",
    "shot.spread": "Angle between the projectiles of a volley.",
    "res.*": "Resistance to this element: 0.5 takes half damage, negative takes more.",
  },
  bosses: {
    hp: "Life, counted in normal monsters of its depth (14 = fourteen times a normal one).",
    dmg: "Damage, times a normal monster of its depth.",
    size: "How big it is drawn and how wide it is.",
    minDepth: "The first depth it can be the boss of.",
    "phases.*.at": "This phase begins when its life falls under this share (0.6 = 60%).",
    "phases.*.gap": "Seconds of rest between attack patterns in this phase.",
  },
  itemBases: {
    minIlvl: "The first item level it can drop at.",
    "dmg.0": "Lowest weapon damage at item level 1 (grows with item level).",
    "dmg.1": "Highest weapon damage at item level 1.",
    armor: "Armor at item level 1 (grows with item level).",
    weight: "How often it drops against the other bases of its slot (10 is standard; 0 never).",
    "implicit.*": "A stat every one of these carries, whatever else it rolls.",
  },
  itemAffixes: {
    "v.0": "The least it can roll at item level 1.",
    "v.1": "The most it can roll at item level 1 (deeper items roll higher).",
    weight: "How often it is chosen against the other affixes that fit (10 is standard; 0 never).",
    minIlvl: "The first item level it can appear on.",
    cap: "The most one line of it can ever reach.",
  },
  skills: {
    dmgMul: "A damage multiplier for this skill only (a tuning setting: 1 is the shipped damage).",
    cost: "Ember spent each use.",
    cd: "Cooldown in seconds.",
    gen: "Ember gained per hit (generators).",
    unlock: "Hero level needed to learn it.",
  },
  affixes: {
    minDepth: "The first depth an elite can roll it.",
    weight: "How often it is chosen.",
  },
};
const DEV_INSPECT = {
  monsters: [{ kind: "archetypes", name: "Monster", note: "Changes count for monsters that appear after the change (Tools, Spawn: clear the monsters, then spawn new ones). Attack timings re-measure on the next swing." },
    { kind: "affixes", name: "Elite affix", note: "Champion and rare affixes (Hasted, Stoneskin, Vampiric...). Their effects are code; their rarity is here." }],
  bosses: [{ kind: "bosses", name: "Boss", note: "Life, damage and size count from the next time it spawns. Phase thresholds and pattern gaps count at once, even mid-fight." }],
  loot: [{ kind: "itemBases", name: "Item base", note: "Counts for items made after the change (drops, the vendor, Tools, Hero: make an item)." },
    { kind: "itemAffixes", name: "Item affix", note: "Counts for items made after the change." }],
  skills: [{ kind: "skills", name: "Skill", note: "Counts at once." }],
};
/** what the code uses when a spec leaves a field out (shown as the default, and what Reset returns to) */
const DEV_IMPLIED = { "skills.dmgMul": 1, "archetypes.attacks.*.dmg": 1, "archetypes.attacks.*.wind": 2.2, "archetypes.attacks.*.recover": 0.14, "archetypes.attacks.*.cool": 0.8, "archetypes.attacks.*.kb": 80, "archetypes.attacks.*.half": 1.1 };
const devImplied = (kind, path) => DEV_IMPLIED[kind + "." + path.replace(/\.\d+\./, ".*.")];
function devFieldHelp(kind, path) {
  const H = DEV_FIELD[kind] || {},
    star = path.replace(/\.\d+\./, ".*.").replace(/^(res|implicit)\.[^.]+$/, "$1.*");
  return H[path] || H[star] || H[path.split(".").pop()] || "A number in this part's definition. Search the source for its id to see how it is used.";
}
function devFields(spec, kind) {
  const out = [];
  const walk = (o, path, depth) => {
    for (const k of Object.keys(o)) {
      if (k.startsWith("_") || DEV_SKIP.has(k)) continue;
      const v = o[k],
        p = path ? path + "." + k : k;
      if (typeof v === "number" && Number.isFinite(v)) out.push(p);
      else if (v && typeof v === "object" && depth < 2 && (Array.isArray(v) || Object.getPrototypeOf(v) === Object.prototype)) walk(v, p, depth + 1);
    }
  };
  walk(spec, "", 0);
  if (kind === "skills" && !out.includes("dmgMul")) out.unshift("dmgMul");
  if (kind === "archetypes" && Array.isArray(spec.attacks))   // each melee attack's timing, even where it uses the code's default
    spec.attacks.forEach((a, i) => {
      for (const f of ["dmg", "wind", "recover", "cool", "kb", "half"]) if (a && typeof a === "object" && !out.includes("attacks." + i + "." + f)) out.push("attacks." + i + "." + f);
    });
  const order = Object.keys(DEV_FIELD[kind] || {});
  return out.sort((a, b) => {
    const ia = order.indexOf(a), ib = order.indexOf(b);
    return (ia < 0 ? 99 : ia) - (ib < 0 ? 99 : ib);
  });
}

const DEV_NAMES = { hp: "Life", dmg: "Damage", speed: "Speed", r: "Body radius", xp: "Experience", mass: "Mass", armor: "Armor", weight: "Rarity weight", minDepth: "First depth", head: "Head height", cost: "Ember cost", cd: "Cooldown", gen: "Ember gained", unlock: "Unlock level", dmgMul: "Damage multiplier", size: "Size", minIlvl: "First item level", cap: "Cap", at: "Starts below", gap: "Rest between patterns", wind: "Wind-up", recover: "Recovery", cool: "Cooldown", kb: "Knockback", half: "Swing width", every: "Shot interval", n: "Projectiles", spread: "Spread", dur: "Duration" };
/** 'attacks.1.wind' -> 'Attack 2 › Wind-up', 'dmg.0' -> 'Damage (min)', 'res.fire' -> 'Resistance › fire' */
function devFieldName(path) {
  const seg = path.split("."), last = seg[seg.length - 1];
  if (/^\d+$/.test(last) && seg.length === 2) return (DEV_NAMES[seg[0]] || seg[0]) + (last === "0" ? " (min)" : last === "1" ? " (max)" : " #" + last);
  return seg.map((k, i) => (/^\d+$/.test(k) ? null : seg[i + 1] && /^\d+$/.test(seg[i + 1]) ? cap(k.replace(/s$/, "")) + " " + (+seg[i + 1] + 1) : k === "res" ? "Resistance" : k === "shot" ? "Shot" : k === "implicit" ? "Built-in" : DEV_NAMES[k] || k)).filter(Boolean).join(" › ");
}

/* ---------- the rows ---------- */
/** the number as its knob writes it: 1.25×, 0.35 s, 40% */
const devFmt = (v, K) => {
  const dec = (String(K.step).split(".")[1] || "").length,
    n = (+v).toFixed(dec);
  return K.unit === "x" ? n + "×" : K.unit === "%" ? n + "%" : K.unit === "s" ? n + " s" : K.unit === "+" ? (v > 0 ? "+" : "") + n : n;
};
/** a tuning knob as a row; what the code calls it (key) and its group are for the search */
const devKnob = K => ({ kind: 'slide', id: 'knob:' + K.id, key: K.id, group: K.group, label: K.label, help: K.about, where: K.where, min: K.min, max: K.max, step: K.step, def: K.def, at: () => TUNE[K.id], set: v => tuneSet(K.id, v), say: v => devFmt(v, K) });
const devVisible = K => DEV_UI.tier === 2 || K.tier === 1 || tuneChanged(K.id);
/** a press that undoes much waits for a second one, within four seconds: its words say so meanwhile */
const devSure = (id, label, fn) => ({ label: DEV_UI.sure === id && game.real - DEV_UI.sureT < 4 ? 'Press again: ' + label.toLowerCase() : label, go: () => { if (DEV_UI.sure === id && game.real - DEV_UI.sureT < 4) { DEV_UI.sure = null; fn(); } else Object.assign(DEV_UI, { sure: id, sureT: game.real }); } });
/** the next number a press of the arrows gives a field: a tenth or less of its own size */
const devBy = (v, d, def) => { const s = Math.abs(def) || Math.abs(v) || 1, p = Math.pow(10, Math.floor(Math.log10(s) - 1)); return +(v + d * p).toFixed(6); };
/** an inspector: pick one part, see and change every number in it */
function devInspector(I) {
  const parts = Object.values(REG[I.kind]).filter(p => !String(p.id).startsWith('composed')); if (!parts.length) return [];
  const pick = DEV_UI.pick[I.kind] = REG[I.kind][DEV_UI.pick[I.kind]] ? DEV_UI.pick[I.kind] : parts[0].id, spec = REG[I.kind][pick], name = spec.name || pick, own = I.kind + '.' + pick + '.', n = ovrCount(own), world = devWorld();
  const rows = [{ kind: 'head', id: 'inspect:' + I.kind, label: I.name + ' inspector', color: '#8fe3ff' }, { kind: 'note', id: 'inspect:about:' + I.kind, text: I.note },
    { kind: 'pick', id: 'inspect:pick:' + I.kind, label: I.name, many: true, options: parts.map(p => { const k = ovrCount(I.kind + '.' + p.id + '.'); return [p.id, (p.name || p.id) + (p.slot ? ' (' + p.slot + ')' : '') + (k ? ' • ' + k : '')]; }), at: () => DEV_UI.pick[I.kind], set: v => { DEV_UI.pick[I.kind] = v; } }];
  for (const path of devFields(spec, I.kind)) {
    const key = own + path, def = ovrDefault(key), implied = devImplied(I.kind, path), base = def === undefined ? implied : def;
    rows.push({ kind: 'num', id: 'ovr:' + key, key: path, label: devFieldName(path), help: devFieldHelp(I.kind, path), where: path, def: base === undefined ? 0 : base, say: v => String(+(+v).toFixed(4)), at: () => key in TUNE_OVR ? TUNE_OVR[key] : base === undefined ? 0 : base, changed: () => key in TUNE_OVR, by: (v, d) => devBy(v, d, base),
      set: v => { ovrSet(key, base !== undefined && Math.abs(v - base) < 1e-9 ? undefined : v); } });
  }
  const test = I.kind === 'archetypes' ? ['Spawn one to test', () => { const was = [DEV.monster, DEV.count]; DEV.monster = pick; DEV.count = 1; devSpawn(); [DEV.monster, DEV.count] = was; }] : I.kind === 'bosses' ? ['Spawn it to test', () => { const was = DEV.boss; DEV.boss = pick; devSpawn(true); DEV.boss = was; }]
    : I.kind === 'itemBases' ? ['Make one', () => { if (ED.hero.bag.length >= BAG_MAX) return menuSay('Bag full. Make room first.'); ED.hero.bag.push(makeItem({ base: pick, ilvl: DEV.itemLevel, rarity: DEV.rarity })); menuSay('Added a ' + name + ' to the bag.'); }] : null;
  rows.push({ kind: 'gos', id: 'inspect:do:' + I.kind, items: [{ label: 'Reset this ' + I.name.toLowerCase(), help: 'Every number of it as the game ships it.', off: () => n ? null : 'Nothing of it is changed.', go: () => { for (const k of Object.keys(TUNE_OVR)) if (k.startsWith(own)) ovrSet(k, undefined); menuSay(name + ' is back to its shipped numbers.'); } }].concat(test ? [{ label: test[0], off: () => world, go: test[1] }] : []) });
  return rows;
}
/** a tuning tab's rows. all: for the search, every knob and nothing else */
function devTuneRows(sec, all) {
  const S = TUNE_SECTIONS.find(s => s.id === sec), K0 = TUNE_KNOBS.filter(K => K.sec === sec), kinds = (DEV_INSPECT[sec] || []).map(I => I.kind + '.'); if (all) return K0.map(devKnob);
  const n = TUNE_KNOBS.filter(K => tuneChanged(K.id)).length + Object.keys(TUNE_OVR).length, out = [{ kind: 'note', id: 'blurb', text: S.blurb }];
  if (K0.length) out.push({ kind: 'pick', id: 'detail', label: 'Show', help: 'Simple: the settings that change the game the most, and any you changed. Advanced: every one.', options: [[1, 'Simple'], [2, 'Advanced']], at: () => DEV_UI.tier, set: v => { DEV_UI.tier = v; E.store.set('ed:dev:tier', v); } });
  let group = null; for (const K of K0.filter(devVisible)) { if (K.group !== group) out.push({ kind: 'head', id: 'group:' + (group = K.group), label: K.group }); out.push(devKnob(K)); }
  for (const I of DEV_INSPECT[sec] || []) out.push(...devInspector(I));
  return out.concat([{ kind: 'head', id: 'tuning', label: 'All of the tuning' }, { kind: 'note', id: 'tuned', text: n ? n + ' change' + (n === 1 ? '' : 's') + ' from the shipped game, kept in this browser.' : 'The game is as shipped.', tone: n ? 'good' : 'dim' },
    { kind: 'gos', id: 'tuning:do', items: [{ label: 'Copy', help: 'Every change on the clipboard, to keep, to share, or to hand to Claude to make them the game\'s own.', go: () => menuCopy(devExport(), 'Tuning copied. Paste it back later, or hand it to Claude to bake in as the defaults.') }, { label: 'Paste', help: 'Tuning copied from here, in place of every change you have.', go: devPaste },
      Object.assign({ help: 'Everything on this page as the game ships it.' }, devSure('page', 'Reset ' + TX('menu.tuning.' + sec), () => { tuneReset(K0.map(K => K.id)); for (const k of Object.keys(TUNE_OVR)) if (kinds.some(p => k.startsWith(p))) ovrSet(k, undefined); menuSay(TX('menu.tuning.' + sec) + ' is back to the shipped game.'); })),
      Object.assign({ help: 'Every number of every page, and every inspector\'s, as the game ships them.' }, devSure('all', 'Reset everything', () => { tuneReset(); for (const k of Object.keys(TUNE_OVR)) ovrSet(k, undefined); menuSay('Everything is back to the shipped game.'); }))] }]);
}
/** the search's part of the inspectors: every monster, boss, item and skill of that name, as rows that open them */
function devFound(holds) {
  const out = []; for (const sec in DEV_INSPECT) for (const I of DEV_INSPECT[sec]) for (const p of Object.values(REG[I.kind])) if (out.length < 40 && !String(p.id).startsWith('composed') && holds(((p.name || '') + ' ' + p.id).toLowerCase()))
    out.push({ kind: 'go', id: 'found:' + I.kind + '.' + p.id, label: I.name + ': ' + (p.name || p.id), help: 'Opens it in Tuning.', more: true, go: () => { DEV_UI.pick[I.kind] = p.id; menuGo('tuning/' + sec, 'inspect:pick:' + I.kind); } });
  return out;
}
/** how many of a tuning tab's numbers are changed from the shipped game; how many of the switches are on */
const devTabCount = id => { const kinds = (DEV_INSPECT[id] || []).map(I => I.kind + '.'); return TUNE_KNOBS.filter(K => K.sec === id && tuneChanged(K.id)).length + Object.keys(TUNE_OVR).filter(k => kinds.some(p => k.startsWith(p))).length; };
const devCheats = () => ['god', 'resources', 'cooldowns', 'freezeFoes', 'paused'].filter(k => DEV[k]).length + (DEV.speed !== 1 ? 1 : 0) + (DEV.mechs.length ? 1 : 0);
/** every change, as text to keep or to share, and that text in place of every change there is (a line says what was wrong instead) */
const devExport = () => JSON.stringify({ emberdeepTuning: 1, tune: Object.fromEntries(TUNE_KNOBS.filter(K => tuneChanged(K.id)).map(K => [K.id, TUNE[K.id]])), overrides: TUNE_OVR }, null, 1);
const devPaste = () => UI.open('sheet', { title: 'Paste tuning', about: 'Paste tuning copied from Settings here (Ctrl+V or ⌘V; on a phone, hold the sheet and choose Paste), then load it.', act: 'Load it', go: devLoad });
function devLoad(text) {
  if (!text.trim()) return menuSay('Nothing was pasted.');
  try {
    const o = JSON.parse(text); if (!o || o.emberdeepTuning !== 1) throw new Error('not copied tuning');
    tuneReset(); for (const k of Object.keys(TUNE_OVR)) ovrSet(k, undefined);
    for (const id in o.tune || {}) tuneSet(id, +o.tune[id]);
    for (const k in o.overrides || {}) if (Number.isFinite(o.overrides[k])) ovrSet(k, o.overrides[k]);
    menuRender(); menuSay('Tuning loaded.');
  } catch (err) { menuSay('That is not tuning copied from Settings (' + err.message + ').'); }
}

/* ---------- recording a session for a bug report (E.session: the engine records, tools/replay.mjs replays) ---------- */
// a sharper checksum for the recording: the hero, the level and the crowd, so a replay stops at the first frame that differs
game.stateHash = () => {
  const h = ED.hero;
  return [ED.mode || "", ED.depth || 0, h ? h.x : 0, h ? h.y : 0, h ? h.hp : 0, (ED.foes || []).length, (ED.drops || []).length];
};

/* ---------- Tools, tab by tab. What acts on the world waits for one (devWorld); going somewhere starts a game from the title ---------- */
/** what the window's foot, its search and a knob's row say of these two pages */
const DEV_SAYS = {
  tools: 'For playtesting. These act on the hero you play, and he saves as usual; the switches last until you reload.',
  tuning: 'For playtesting: the numbers the game runs on. Changes count at once and stay in this browser until you reset them.',
  found: 'In the inspectors', where: 'read in '
};
const DEV_TABS = [['cheats', 'Cheats'], ['travel', 'Travel'], ['spawn', 'Spawn'], ['hero', 'Hero'], ['autopilot', 'Autopilot'], ['report', 'Report']];
const devWorld = () => devInWorld() ? null : 'Start or continue a game first.';
const devRow = (label, help, go, off = devWorld) => ({ label, help, go, off });
const devNum = (k, label, help, min = 1, max = 500) => ({ kind: 'num', id: 'dev:' + k, label, help, def: DEV_FIRST[k], at: () => DEV[k], set: v => { DEV[k] = clamp(Math.round(v), min, max); }, by: (v, d) => clamp(v + d, min, max) });
const DEV_FIRST = { depth: 1, runFrom: 1, runTo: 10, itemLevel: 1 };
/** somewhere else: from the title with the chosen hero, whole, the panels shut */
const devAway = fn => () => { if (!ED.hero || ED.mode === 'title') ED.hero = loadHeroOrNew(); UI.closeAll(); devRestore(); fn(); };
const DEV_ROWS = {
  cheats: () => [
    { kind: 'head', id: 'switches', label: 'Your hero and the monsters' },
    ...[['god', 'Invulnerable', 'Nothing hurts you.'], ['resources', 'Unlimited ember, potions & dodges', 'They are full again at every step.'], ['cooldowns', 'No skill cooldowns', 'Every skill is ready at once.'], ['freezeFoes', 'Monsters stand still', 'They neither move nor strike, and can be struck.']].map(([k, label, help]) => ({ kind: 'flip', id: k, label, help, def: false, at: () => DEV[k], set: v => { DEV[k] = v; if (k === 'cooldowns' && v && ED.hero) ED.hero.cds = {}; } })),
    { kind: 'go', id: 'restore', label: 'Restore life & resources', help: 'Life, ember, potions, dodges and cooldowns, once.', off: devWorld, go: () => { devRestore(); menuSay('Life, ember, potions, dodges and cooldowns restored.'); } },
    { kind: 'head', id: 'time', label: 'Time' },
    { kind: 'pick', id: 'speed', label: 'Game speed', help: 'The whole world slower or faster.', options: [.25, .5, 1, 2, 4].map(v => [v, v + '×']), def: 1, at: () => DEV.speed, set: v => { DEV.speed = v; slowMoReset(v); } },
    { kind: 'flip', id: 'paused', label: 'Stop the world', help: 'It stays as it is, with no window over it, and goes on a step at a time.', def: false, at: () => DEV.paused, set: v => { DEV.paused = v; } },
    { kind: 'go', id: 'step', label: 'One step on', help: 'A sixtieth of a second, while the world is stopped.', off: () => devWorld() || (DEV.paused ? null : 'Stop the world first.'), go: devStep },
    { kind: 'head', id: 'look', label: 'To look at' },
    Object.assign({ kind: 'flip', label: TX('menu.hitboxes.name'), help: TX('menu.hitboxes.about') }, menuOpt('hitboxes'))
  ],
  travel: () => [
    { kind: 'head', id: 'depth', label: 'A depth' },
    devNum('depth', 'Depth', 'Which one, 1 to 500. Every fifth has a boss; the first fifteen are laid out by the plan, the rest are made up of what those bring.'),
    { kind: 'go', id: 'go', label: 'Go to depth ' + DEV.depth, help: 'You land in it whole. What you were doing is left behind.', more: true, go: () => devTravel(DEV.depth) },
    { kind: 'gos', id: 'quick', items: [1, 5, 10, 15, 20, 30, 50, 100].map(d => ({ label: String(d), help: 'Go to depth ' + d + '.', go: () => devTravel(d) })) },
    { kind: 'head', id: 'places', label: 'A place' },
    { kind: 'gos', id: 'places:do', items: [devRow('Emberhold', 'The town.', devAway(() => goTown()), null), devRow('Proving Grounds', 'An endless horde, wave after wave.', devAway(() => game.go('proving')), null), devRow('Playground', 'Every move a hero can make.', devAway(() => game.go('playground', { place: 'yard', hero: ED.hero.character })), null), devRow('Gallery', 'Every skill, monster, boss, pose and object.', devAway(() => game.go('gallery')), null),
      devRow('Hall of the Road', 'How the engine came to Emberdeep.', devAway(() => goTown({ inside: 'museum' })), null), devRow('Workshop', 'The kits and the labs.', devAway(() => goTown({ inside: 'workshop' })), null)].concat(ED.mode === 'title' ? [devRow('Attract mode', 'Its clips in order, as the title plays them when left alone; any key or button comes back.', () => { UI.closeAll(); attractNext(); }, null)] : []) },
    { kind: 'head', id: 'mechs', label: 'Mechanics added to every depth' },
    { kind: 'note', id: 'mechs:about', text: 'From the next one on, beside its own, until you reload (a ?mechs= link does the same).' },
    { kind: 'chips', id: 'mechs:which', options: Object.values(REG.mechanics).map(M => [M.id, M.name || M.id, M.tip || M.brief || '']), on: v => DEV.mechs.includes(v), flip: v => { DEV.mechs = DEV.mechs.includes(v) ? DEV.mechs.filter(x => x !== v) : DEV.mechs.concat(v); } }
  ],
  spawn: () => [
    { kind: 'head', id: 'monsters', label: 'Monsters' },
    { kind: 'pick', id: 'monster', label: 'Monster', help: 'Which kind.', many: true, options: Object.values(REG.archetypes).map(m => [m.id, m.name || m.id]), at: () => DEV.monster, set: v => { DEV.monster = v; } },
    { kind: 'pick', id: 'count', label: 'How many', help: 'All at once, before you.', options: [1, 5, 10, 25].map(n => [n, String(n)]), at: () => DEV.count, set: v => { DEV.count = v; } },
    { kind: 'pick', id: 'tier', label: 'Rank', help: 'A champion has one affix, a rare two or three.', options: [[0, 'Normal'], [1, 'Champion'], [2, 'Rare']], at: () => DEV.elite, set: v => { DEV.elite = v; } },
    { kind: 'go', id: 'spawn', label: 'Spawn them', off: devWorld, go: () => devSpawn() },
    { kind: 'head', id: 'bosses', label: 'A boss' },
    { kind: 'pick', id: 'boss', label: 'Boss', help: 'Which one. It wakes at once.', many: true, options: Object.values(REG.bosses).map(b => [b.id, b.name || b.id]), at: () => DEV.boss || Object.keys(REG.bosses)[0], set: v => { DEV.boss = v; } },
    { kind: 'go', id: 'spawn:boss', label: 'Spawn it', off: devWorld, go: () => devSpawn(true) },
    { kind: 'head', id: 'level', label: 'The level' },
    { kind: 'gos', id: 'level:do', items: [devRow('Clear the monsters', 'Every monster and projectile goes, with no reward for it.', () => { ED.foes.length = 0; ED.boss = null; ED.fx.length = 0; GRID.build([]); menuSay('Monsters cleared without kill rewards.'); }), devRow('Reveal the map', 'The whole level on the minimap.', () => { ED.L.seen.fill(1); ED.L.seenV = (ED.L.seenV || 0) + 1; menuSay('Map revealed.'); })] },
    { kind: 'head', id: 'party', label: 'Beside you' },
    { kind: 'gos', id: 'party:do', items: [devRow('Add a bot', 'A hero the autopilot plays, at your level, with gear for your deepest depth: the game as two to four play it on one screen. They leave when you go back to the title.', () => devCompanion()), devRow('Send the bots away', 'The players beside you stay.', () => { for (const h of ED.heroes.slice(1)) if (!JOIN_player(h)) PTY_unseat(h); menuSay(ED.heroes.length > 1 ? 'Only players beside you now.' : 'You are alone again.'); })] }
  ],
  hero: () => [
    { kind: 'head', id: 'grow', label: 'Growing' },
    { kind: 'gos', id: 'grow:do', items: [
      devRow('Gain a level', 'With the points it brings.', () => { const h = ED.hero, k = (1 + (h.stats.xpGain || 0) / 100) * DIFF.xp; gainXp(h, Math.max(1, SCALE.xpNeed(h.level) - h.xp) / k + 0.01); menuSay('Level ' + h.level + '.'); }),   // (gainXp scales by the hero's bonus and Difficulty's)
      devRow('+10 points', 'Ten skill points and ten passive ones.', () => { ED.hero.pts.skill += 10; ED.hero.pts.passive += 10; menuSay('Granted 10 points of each type.'); }),
      devRow('+10,000 gold', 'For the vendor, the smith and the mystic.', () => { ED.hero.gold += 10000; menuSay('Granted 10,000 gold.'); }),
      devRow('Unlock all skills', 'Each at rank 1. Put them in slots in Skills.', () => { for (const id in REG.skills) if (!ED.hero.skills[id] && !REG.skills[id].art) ED.hero.skills[id] = { rank: 1 }; menuSay('All skills unlocked. Assign them in Skills.'); }),
      devRow('Learn every art', 'The skills no level buys, which are found in the deep and read.', () => { const h = ED.hero; for (const S of ART_all()) { if (!ART_knows(h, S.id)) (h.arts = h.arts || []).push(S.id); if (!PRG_base(h, S.id)) h.skills[S.id] = { rank: 1 }; } computeStats(h); menuSay('Every art learnt. Assign them in Skills.'); })] },
    { kind: 'head', id: 'items', label: 'An item in your bag' },
    devNum('itemLevel', 'Item level', 'How strong it can roll: about the depth it would drop at.'),
    { kind: 'pick', id: 'rarity', label: 'Rarity', help: 'Legendary items carry a power that changes how you fight.', options: [[0, 'Common'], [1, 'Magic'], [2, 'Rare'], [3, 'Legendary']], at: () => DEV.rarity, set: v => { DEV.rarity = v; } },
    { kind: 'go', id: 'item', label: 'Make one', help: 'Of a kind chosen by chance. Tuning, Loot has every kind by name.', off: devWorld, go: () => { if (ED.hero.bag.length >= BAG_MAX) return menuSay('Bag full. Make room first.'); const it = makeItem({ ilvl: DEV.itemLevel, rarity: DEV.rarity }); ED.hero.bag.push(it); menuSay(it.name + ' is in your bag.'); } }
  ],
  autopilot: () => [
    { kind: 'head', id: 'plays', label: 'It plays for you' },
    { kind: 'flip', id: 'bot', label: 'Autopilot', help: 'It fights, loots and goes down with your hero until you turn it off.', off: devWorld, at: () => !!(ED.hero && ED.hero.bot), set: v => botOn(ED.hero, v) },
    { kind: 'head', id: 'run', label: 'A run, depth after depth' },
    { kind: 'note', id: 'run:about', text: 'At three times the speed, each depth logged: a soak or a balance run (__ed.botRun). It revives and goes on after a death, up to ten times.' },
    devNum('runFrom', 'From depth', 'Where it begins.'), devNum('runTo', 'To depth', 'Where it ends.'),
    { kind: 'go', id: 'run:go', label: BOT_RUN.on ? 'Stop the run' : 'Start the run', more: !BOT_RUN.on, go: () => { if (BOT_RUN.on) { BOT_RUN.on = false; slowMoReset(DEV.speed); if (ED.hero) botOn(ED.hero, false); menuSay('Run stopped.'); } else { if (!ED.hero || ED.mode === 'title') ED.hero = loadHeroOrNew(); UI.closeAll(); botRun({ from: DEV.runFrom, to: Math.max(DEV.runFrom, DEV.runTo) }); } } },
    ...BOT_RUN.log.slice(-12).map((r, i) => ({ kind: 'info', id: 'log:' + i, label: 'Depth ' + r.depth + ' · ' + r.name, text: () => 'level ' + r.level + ' · ' + r.hp + '% · ' + (r.cleared ? r.deaths + ' deaths' : 'died') }))
  ],
  report() {
    const S = E.session, live = S.recording || S.replaying, secs = () => { const d = S.data; return d.frames.length ? (d.frames[d.frames.length - 1] - d.frames[0]) / 1000 : 0; };   // (a replay lays the page out as the recording did, so its presses land on the same rows)
    return [
      { kind: 'head', id: 'record', label: 'A session for a bug report' },
      { kind: 'note', id: 'record:about', text: 'Turn recording on and play. When something goes wrong, save the session and send it to Claude: it replays your exact game, frame by frame, and sees what you saw.' },
      { kind: 'flip', id: 'record:on', label: 'Record sessions', help: 'From the next load on, until you turn it off. While it records, the GPU lighting is off.', def: false, at: () => S.wanted(), set: v => S.record(v) },
      live && { kind: 'info', id: 'record:now', label: 'Recording this session', text: () => Math.floor(secs() / 60) + ' min ' + Math.round(secs() % 60) + ' s, ' + S.data.events.length + ' inputs' },
      live && { kind: 'go', id: 'record:save', label: 'Save this session', help: 'As a file. Send it to Claude with what went wrong and when.', go: () => { if (S.share) S.share().then(() => menuSay('Session saved: send the file to Claude with what went wrong and when.')); } },
      !live && S.wanted() && !window.AIHubSettings && { kind: 'go', id: 'record:start', label: 'Start recording now', help: 'The page loads again.', go: () => location.reload() },   // (not on 52in1: a reload there would drop the player's session, so recording starts the next time the game opens)
      { kind: 'go', id: 'details', label: 'What to send with it', help: 'This build\'s details, in a line to copy.', more: true, go: () => menuGo('help/about') }
    ];
  }
};
const devToolRows = tab => DEV_ROWS[tab]();
/** every step before the world moves: the switches that keep the hero topped up */
function devBeforeWorld() {
  const h = ED.hero;
  if (DEV.resources && h && h.alive) {
    h.ember = h.maxEmber;
    h.potions = h.maxPotions;
    h.dodges = h.maxDodge;
    const C = characterOf(h);
    if (C.prime) C.prime(h); // a character's own resource too (Dan's brood)
  }
  if (DEV.cooldowns && h) h.cds = {};
}
/** what the screen says about a game that is not as shipped: TUNED (the tuning), the switches in force, and the
 *  overlays Settings turns on (Tools: the collision circles, in each view of a split; Graphics: the frame rate and timings, once) */
function devDraw(r) {
  if (ED.mode === "title" || ED.demo || UI_bare()) return;
  if (OPT.hitboxes)
    for (const u of [ED.hero, ...ED.foes])
      if (u && u.alive) r.decal(() => r.groundRing(u.x, u.y, u.r, u === ED.hero ? "#8fe3ff" : "#ff8a6a", 0.9), { emissive: true });
  if (r.viewport) return;
  const tuned = menuTuned(),
    on = [DEV.god && "INVULNERABLE", DEV.resources && "UNLIMITED", DEV.cooldowns && "NO COOLDOWNS", DEV.freezeFoes && "AI FROZEN", DEV.paused && "PAUSED", DEV.speed !== 1 && DEV.speed + "X"].filter(Boolean);
  if (!tuned && !on.length && !OPT.perfOverlay) return;
  r.overlay((g) => {
    let y = UI.frame.t + (HUD_strip(r.W - UI.frame.l - UI.frame.r, r.H)?.boss ? 26 : 4);
    const line = (t, c) => {
      E.font.text(g, t, r.W / 2, y, c, UI_tf({ align: "center" })); // (the normal font on a TV)
      y += 9;
    };
    if (tuned) line(menuTunedText(), "#8fe3ff"); // (its word is a line: 64-menu.js)
    if (on.length) line(on.join(" • "), "#ffc06a");
    if (OPT.perfOverlay) line(menuPerfText(), "#e8e0f8"); // (the Overlays switch of Graphics: its words are lines too)
  });
}
