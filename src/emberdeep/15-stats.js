/* =============================================================================
 * STATS: every number the hero has, where it comes from, and how it reads in a tooltip
 * A stat source is a function (h, add) that calls add(key, value) for each contribution. Gear, the passive
 * tree, buffs and powers each register one with statSource(fn). computeStats(h) sums them over the base.
 * Keys ending in Pct / inc* / res* are percents. 'rank:<skillId>' adds levels to one skill.
 * Their words are lines (15-stats.lines.json; DESIGN.md, Words): a stat's name is stat.<its key in snake form>.name
 * (lifePct: stat.life_pct.name), and a stat line is stats.line ('{value} {stat}') or stats.line.rank ('{value} to {skill}').
 * ============================================================================= */
const STATS = {
  life: { name: TX('stat.life.name'), f: 'flat' }, lifePct: { name: TX('stat.life_pct.name'), f: 'pct' }, lifeRegen: { name: TX('stat.life_regen.name'), f: 'dec' },
  lifeOnHit: { name: TX('stat.life_on_hit.name'), f: 'flat' }, lifeOnKill: { name: TX('stat.life_on_kill.name'), f: 'flat' }, leech: { name: TX('stat.leech.name'), f: 'pctd' },
  ember: { name: TX('stat.ember.name'), f: 'flat' }, emberRegen: { name: TX('stat.ember_regen.name'), f: 'dec' }, emberOnHit: { name: TX('stat.ember_on_hit.name'), f: 'dec' },
  dmgFlat: { name: TX('stat.dmg_flat.name'), f: 'flat' }, dmgPct: { name: TX('stat.dmg_pct.name'), f: 'pct' },
  incDmg: { name: TX('stat.inc_dmg.name'), f: 'pct' }, incMelee: { name: TX('stat.inc_melee.name'), f: 'pct' }, incSpell: { name: TX('stat.inc_spell.name'), f: 'pct' },
  incProj: { name: TX('stat.inc_proj.name'), f: 'pct' }, incAoe: { name: TX('stat.inc_aoe.name'), f: 'pct' }, incDot: { name: TX('stat.inc_dot.name'), f: 'pct' },
  incPhys: { name: TX('stat.inc_phys.name'), f: 'pct' }, incFire: { name: TX('stat.inc_fire.name'), f: 'pct' }, incFrost: { name: TX('stat.inc_frost.name'), f: 'pct' },
  incStorm: { name: TX('stat.inc_storm.name'), f: 'pct' }, incVoid: { name: TX('stat.inc_void.name'), f: 'pct' }, incVenom: { name: TX('stat.inc_venom.name'), f: 'pct' },
  incElite: { name: TX('stat.inc_elite.name'), f: 'pct' }, incBoss: { name: TX('stat.inc_boss.name'), f: 'pct' }, incStatus: { name: TX('stat.inc_status.name'), f: 'pct' },
  moreDmg: { name: TX('stat.more_dmg.name'), f: 'pct' },
  atkSpeed: { name: TX('stat.atk_speed.name'), f: 'pct' }, castSpeed: { name: TX('stat.cast_speed.name'), f: 'pct' }, moveSpeed: { name: TX('stat.move_speed.name'), f: 'pct' },
  crit: { name: TX('stat.crit.name'), f: 'pctd' }, critDmg: { name: TX('stat.crit_dmg.name'), f: 'pct' },
  armor: { name: TX('stat.armor.name'), f: 'flat' }, armorPct: { name: TX('stat.armor_pct.name'), f: 'pct' }, dodge: { name: TX('stat.dodge.name'), f: 'pctd' },
  resFire: { name: TX('stat.res_fire.name'), f: 'pct' }, resFrost: { name: TX('stat.res_frost.name'), f: 'pct' }, resStorm: { name: TX('stat.res_storm.name'), f: 'pct' },
  resVoid: { name: TX('stat.res_void.name'), f: 'pct' }, resVenom: { name: TX('stat.res_venom.name'), f: 'pct' }, resAll: { name: TX('stat.res_all.name'), f: 'pct' },
  area: { name: TX('stat.area.name'), f: 'pct' }, projectiles: { name: TX('stat.projectiles.name'), f: 'plus' }, pierce: { name: TX('stat.pierce.name'), f: 'plus' },
  chains: { name: TX('stat.chains.name'), f: 'plus' }, cdr: { name: TX('stat.cdr.name'), f: 'pct' }, costRed: { name: TX('stat.cost_red.name'), f: 'pct' },
  statusChance: { name: TX('stat.status_chance.name'), f: 'pct' }, statusDmg: { name: TX('stat.status_dmg.name'), f: 'pct' },
  thorns: { name: TX('stat.thorns.name'), f: 'flat' }, dodgeCharges: { name: TX('stat.dodge_charges.name'), f: 'plus' }, dodgeCd: { name: TX('stat.dodge_cd.name'), f: 'pct' },
  goldFind: { name: TX('stat.gold_find.name'), f: 'pct' }, magicFind: { name: TX('stat.magic_find.name'), f: 'pct' }, xpGain: { name: TX('stat.xp_gain.name'), f: 'pct' },
  pickup: { name: TX('stat.pickup.name'), f: 'pct' }, potionHeal: { name: TX('stat.potion_heal.name'), f: 'pct' }, potionCharges: { name: TX('stat.potion_charges.name'), f: 'plus' },
  knockback: { name: TX('stat.knockback.name'), f: 'pct' }, allSkills: { name: TX('stat.all_skills.name'), f: 'plus', rank: true }, stun: { name: TX('stat.stun.name'), f: 'pctd' }
};
/** a stat's amount as its line shows it, signed: '+12%', '-5%', '+2.5', '+30', '+12.3K%' (pct: a percentage), in the
 *  player's digits and percent sign (12 %, %12) */
function statAmount(v, pct) {
  const a = Math.abs(v), o = { style: pct ? 'percent' : 'decimal', signDisplay: 'always', useGrouping: false };
  if (a >= 1e4) return E.lang.num(v < 0 ? -1 : 1, o).replace(NUM(pct ? 100 : 1), fmt(a));   // (12.3K where the number is: the language's sign and percent round it)
  const dec = a < 10 && v % 1 ? 1 : 0, x = dec ? +v.toFixed(1) : Math.round(v) || 0;
  return E.lang.num(pct ? x / 100 : x, Object.assign(o, { minimumFractionDigits: dec, maximumFractionDigits: dec }));
}
/** a stat line's parts, for a table that shows them apart (the amount on one side, the name on the other):
 *  { value: '+12%', name: 'Increased Fire Damage', rank: false }; a skill's ranks ('rank:<id>', allSkills) have rank: true
 *  ({ value: '+1', name: 'Whirlwind' }). null for a key with no name */
function statParts(key, v) {
  if (key.startsWith('rank:')) { const s = REG.skills[key.slice(5)]; return { value: E.lang.num(v || 0, { signDisplay: 'always', useGrouping: false }), name: s ? s.name : key.slice(5), rank: true }; }
  const d = STATS[key]; if (!d) return null;
  return { value: statAmount(v, d.f === 'pct' || d.f === 'pctd'), name: d.name, rank: !!d.rank };
}
/** '+12% Increased Fire Damage', '+30 Maximum Life', '+1 to Whirlwind', '+1 to All Skills' (the lines stats.line and
 *  stats.line.rank) */
function statText(key, v) {
  const p = statParts(key, v); if (!p) return key + ' ' + v;
  return p.rank ? TX('stats.line.rank', { value: p.value, skill: p.name }) : TX('stats.line', { value: p.value, stat: p.name });
}
const STAT_SOURCES = [], STAT_FINAL = [];
/** register where stats come from: statSource((h, add) => { add('life', 20); }) */
function statSource(fn) { STAT_SOURCES.push(fn); }
/** rules that read the summed stats and change them (conversions like 'evasion becomes armor'): statFinal((h, s) => {...}) */
function statFinal(fn) { STAT_FINAL.push(fn); }
/** base stats at a hero level */
function baseStats(lvl) {
  const T = TUNE;   // (Settings > Tuning: Hero > Base stats)
  return { life: T.baseLife + lvl * T.lifePerLevel, ember: T.baseEmber, emberRegen: T.emberRegen, lifeRegen: T.lifeRegen + lvl * T.regenPerLevel, crit: T.baseCrit, critDmg: T.baseCritDmg, armor: T.baseArmor + lvl * T.armorPerLevel, dmgFlat: 0, potionCharges: 3 + T.potionCharges, dodgeCharges: 2 + T.dodgeCharges };
}
function computeStats(h) {
  const s = baseStats(h.level);
  const add = (k, v) => { if (!v) return; s[k] = (s[k] || 0) + v; };
  for (const src of STAT_SOURCES) { try { src(h, add); } catch (e) { game.fail('stat source', e); } }
  for (const b of h.buffs) if (b.stats) for (const k in b.stats) add(k, b.stats[k]);
  for (const fn of STAT_FINAL) { try { fn(h, s); } catch (e) { game.fail('stat final', e); } }
  h.stats = s;
  // derived values the combat code reads directly
  const ra = s.resAll || 0, rc = TUNE.resCap;
  h.res = { fire: clamp((s.resFire || 0) + ra, -100, rc) / 100, frost: clamp((s.resFrost || 0) + ra, -100, rc) / 100, storm: clamp((s.resStorm || 0) + ra, -100, rc) / 100, void: clamp((s.resVoid || 0) + ra, -100, rc) / 100, venom: clamp((s.resVenom || 0) + ra, -100, rc) / 100 };
  h.armor = s.armor * (1 + (s.armorPct || 0) / 100);
  h.critChance = clamp(s.crit, 0, 95) / 100; h.critMul = TUNE.critMul + (s.critDmg - 50) / 100;
  h.statusMul = 1 + (s.statusChance || 0) / 100;
  const was = h.maxHp || 1, frac = h.hp / was;
  h.maxHp = Math.round(s.life * (1 + (s.lifePct || 0) / 100) * DIFF.heroHp);
  h.hp = clamp(h.alive ? frac * h.maxHp : h.maxHp, 1, h.maxHp);
  h.maxEmber = Math.round(s.ember); h.ember = Math.min(h.ember === undefined ? h.maxEmber : h.ember, h.maxEmber);
  h.maxPotions = Math.max(1, Math.round(s.potionCharges)); h.maxDodge = Math.max(1, Math.round(s.dodgeCharges));
  // the Settings 'hero speed' slider is the whole tempo: running, attacking and casting (a playtest knob, not only legs)
  h.speedMul = (1 + (s.moveSpeed || 0) / 100) * DIFF.heroSpeed;
  h.atkMul = (1 + (s.atkSpeed || 0) / 100) * DIFF.heroSpeed; h.castMul = (1 + (s.castSpeed || 0) / 100) * DIFF.heroSpeed;
  return s;
}
/** a skill's rank including +skill gear */
function skillRank(h, id) { const k = h.skills[id]; if (!k || !k.rank) return 0; return k.rank + ((h.stats && h.stats['rank:' + id]) || 0) + ((h.stats && h.stats.allSkills) || 0); }

/**
 * The hero's hit for a skill: weapon damage x the skill's scale x every increase that applies to its tags.
 * heroHit(h, 1.2, { el: 'fire', tags: ['spell', 'proj'], kb: 60 }) -> a hit template for FX or dealDamage.
 */
function heroHit(h, scale, o = {}) {
  const s = h.stats, el = o.el || 'phys', tags = o.tags || [], w = h.gear.weapon;
  const base = (w && w.dmg ? (w.dmg[0] + w.dmg[1]) / 2 : 7) * (1 + (s.dmgPct || 0) / 100) + (s.dmgFlat || 0);
  let inc = (s.incDmg || 0) + (s['inc' + capId(el)] || 0);   // (an id: never in the player's capitals)
  if (tags.includes('melee')) inc += s.incMelee || 0;
  if (tags.includes('spell')) inc += s.incSpell || 0;
  if (tags.includes('proj')) inc += s.incProj || 0;
  if (tags.includes('aoe')) inc += s.incAoe || 0;
  if (tags.includes('dot')) inc += s.incDot || 0;
  const rank = o.skill ? skillRank(h, o.skill) : 1, rankMul = 1 + Math.max(0, rank - 1) * TUNE.rankBonus;
  const SK = o.skill && REG.skills[o.skill], amount = base * scale * (1 + inc / 100) * (1 + (s.moreDmg || 0) / 100) * rankMul * (SK && SK.dmgMul !== undefined ? SK.dmgMul : 1);   // (dmgMul: Tuning's skill inspector)
  return Object.assign({ src: h, amount, el, tags, kb: (o.kb || 0) * (1 + (s.knockback || 0) / 100), statusPower: amount * .45 * (1 + (s.statusDmg || 0) / 100), skill: o.skill }, o.extra || {});
}
