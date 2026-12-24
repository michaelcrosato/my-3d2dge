// Tuning in the Settings window: every knob sits at the shipped default, knobs and inspector overrides change the game,
// persist, and reset; the tabs, Simple and Advanced, the search, the guide's links, typing a number and putting one back
// work by the mouse and the keys; Copy and Paste are a sheet of Settings' own, Reset everything waits for a second press,
// and none is a browser dialog (52in1's frame allows none). Run after npm run build.
import assert from "node:assert/strict";
import { mkdirSync } from "node:fs";
import { resolve } from "node:path";
import { pathToFileURL } from "node:url";
import { chromium } from './browser.mjs';
import { windows } from './ed-windows.mjs';

const out = resolve("check-output/tune");
mkdirSync(out, { recursive: true });
const url = pathToFileURL(resolve("examples/emberdeep.html")).href;
const browser = await chromium.launch({ executablePath: process.env.CHROMIUM_PATH || undefined });
const page = await browser.newPage({ viewport: { width: 1280, height: 900 } });
const errors = [];
page.on("pageerror", (e) => errors.push(e.message));
page.on("console", (m) => m.type() === "error" && errors.push(m.text()));
const ready = async () => {
	await page.goto(url + "#town");
	await page.waitForFunction(() => window.__ed?.ED.L);
	await page.waitForTimeout(600);
};
const W = windows(page), checks = [];
async function check(name, fn) {
	await fn();
	checks.push(name);
	console.log("ok", name);
}
await ready();

await check("Shipped defaults: every knob in range, none changed", async () => {
	const r = await page.evaluate(() => {
		const { TUNE, TUNE_KNOBS } = window.__ed;
		return TUNE_KNOBS.map((K) => [K.id, K.def >= K.min && K.def <= K.max, TUNE[K.id] === K.def, !!K.about && !!K.where]);
	});
	assert.ok(r.length >= 60, "expected the full knob set, got " + r.length);
	for (const [id, inRange, atDef, documented] of r) {
		assert.ok(inRange, id + " default outside its range");
		assert.ok(atDef, id + " not at its default");
		assert.ok(documented, id + " has no explanation or source");
	}
});

await check("Knobs and overrides change the game, persist, and reset", async () => {
	const r = await page.evaluate(() => {
		const X = window.__ed, h = X.ED.hero, o = {};
		o.hp0 = h.maxHp;
		X.tuneSet("baseLife", 500);
		o.hp1 = h.maxHp;
		const at = (lvl) => X.spawnMonster("husk", X.ED.hero.x + 40, X.ED.hero.y, { level: lvl, instant: true }).maxHp;
		o.m0 = at(1);
		X.ovrSet("archetypes.husk.hp", 300);
		o.m1 = at(1);
		const hit0 = X.heroHit(X.ED.hero, 1, { skill: "blade" }).amount;
		X.ovrSet("skills.blade.dmgMul", 2);
		o.mul = X.heroHit(X.ED.hero, 1, { skill: "blade" }).amount / hit0;
		X.tuneSet("gravity", 99);
		o.clamped = X.TUNE.gravity;
		return o;
	});
	assert.ok(r.hp1 > r.hp0 + 300, "starting life did not raise maximum life");
	assert.ok(r.m1 > r.m0 * 5, "the husk inspector override did not apply");
	assert.equal(r.mul, 2);
	assert.equal(r.clamped, 5, "a knob must clamp to its range");
	await ready();
	const kept = await page.evaluate(() => [window.__ed.TUNE.gravity, window.__ed.REG.archetypes.husk.hp, window.__ed.REG.skills.blade.dmgMul]);
	assert.deepEqual(kept, [5, 300, 2], "changes must survive a reload");
	const reset = await page.evaluate(() => {
		const X = window.__ed;
		X.tuneReset();
		for (const k of Object.keys(X.TUNE_OVR)) X.ovrSet(k, undefined);
		return [X.TUNE.gravity, X.REG.archetypes.husk.hp, X.REG.skills.blade.dmgMul, X.TUNE.baseLife];
	});
	assert.deepEqual(reset, [1, 30, undefined, 70]);
});

await check("Settings: tuning tabs, Simple and Advanced, typing, the default again, the guide's jump, the search, an inspector", async () => {
	const bars = async () => (await W.rows()).filter((r) => r.kind === "slide").length;
	await page.evaluate(() => window.__ed.UI.open("settings"));
	await W.press("Tuning");
	await W.press("Combat");
	assert.equal(await W.page(), "tuning/combat");
	await W.pick("Show", "Simple");
	const simple = await bars();
	await W.pick("Show", "Advanced");
	const advanced = await bars();
	assert.ok(advanced > simple && simple > 0, "Advanced must show more than Simple");
	await W.type("Knockback strength", 2);
	assert.equal(await page.evaluate(() => window.__ed.TUNE.knockback), 2);
	assert.equal((await W.read("Knockback strength")).changed, true);
	await W.clear("Knockback strength");
	assert.equal(await page.evaluate(() => window.__ed.TUNE.knockback), 1);
	await W.press("Help");
	await W.press("Where is it?");
	await W.row("Change gravity");
	assert.deepEqual([await W.page(), await W.focus()], ["tuning/world", "Gravity"]);
	await page.keyboard.press("/");
	await page.keyboard.type("skeleton");
	await page.keyboard.press("Enter");
	await W.row("Monster: Skeleton");
	assert.deepEqual([await W.page(), await W.value("Monster")], ["tuning/monsters", "skeleton"]);
	await W.type("Life", 99);
	assert.equal(await page.evaluate(() => window.__ed.REG.archetypes.skeleton.hp), 99);
	await page.screenshot({ path: out + "/panel.png" });
	await W.row("Reset this monster");
	assert.equal(await page.evaluate(() => window.__ed.REG.archetypes.skeleton.hp), 24);
});

await check("TUNED shows for the game's rules, not for how the game looks to a player (the four bars of Graphics that are knobs)", async () => {
	const tuned = () => page.evaluate(() => { const T = []; const was = My3D2dge.font.text; My3D2dge.font.text = function (g, s, ...a) { T.push(String(s)); return was.call(this, g, s, ...a); }; return new Promise((ok) => setTimeout(() => { My3D2dge.font.text = was; ok(T.includes("TUNED")); }, 120)); });
	await W.shut();
	for (const [id, v] of [["ambient", 2], ["shake", 0.5], ["camLead", 2], ["camSmooth", 0.4]]) await page.evaluate(([id, v]) => window.__ed.tuneSet(id, v), [id, v]);
	assert.equal(await tuned(), false, "a player's own light, shake and camera are no tuning");
	await page.evaluate(() => window.__ed.tuneSet("gravity", 2));
	assert.equal(await tuned(), true, "a rule of the game is");
	await page.evaluate(() => window.__ed.tuneReset());
});

await check("Copy, Paste and Reset everything: Settings' own, never a browser dialog (52in1's frame allows none)", async () => {
	const dialogs = [], sheet = page.locator("#ed-sheet");
	page.on("dialog", (d) => {
		dialogs.push(d.type());
		d.dismiss();
	});
	await W.open("tuning/combat");
	await page.evaluate(() => window.__ed.tuneSet("knockback", 2));
	// Copy where the clipboard refuses: the tuning on a sheet, chosen to copy by hand
	await page.evaluate(() => {
		navigator.clipboard.writeText = () => Promise.reject(new DOMException("refused", "NotAllowedError"));
	});
	await W.row("Copy");
	await sheet.waitFor();
	const copied = await sheet.inputValue();
	assert.equal(JSON.parse(copied).tune.knockback, 2, "the sheet holds the tuning");
	assert.ok(await sheet.evaluate((t) => document.activeElement === t && t.readOnly && t.selectionStart === 0 && t.selectionEnd === t.value.length), "the tuning is chosen");
	await W.press("DONE");
	assert.equal(await sheet.count(), 0, "Done takes the sheet away");
	assert.ok(await page.evaluate(() => window.__ed.UI.isOpen("settings")), "and Settings stays");
	// Reset everything waits for a second press, and forgets the first after four seconds
	await W.row("Reset everything");
	assert.equal(await page.evaluate(() => window.__ed.TUNE.knockback), 2, "one press asks");
	await W.row("Press again: reset everything");
	assert.equal(await page.evaluate(() => window.__ed.TUNE.knockback), 1, "the second resets it");
	// Paste: what is not tuning is refused at the window's foot; the copied tuning loads
	await W.row("Paste");
	await sheet.fill("not tuning");
	await W.press("LOAD IT");
	assert.match(await W.say(), /not tuning copied from Settings/);
	await W.row("Paste");
	await sheet.fill(copied);
	await W.press("LOAD IT");
	assert.equal(await page.evaluate(() => window.__ed.TUNE.knockback), 2, "the pasted tuning loads");
	assert.deepEqual(dialogs, [], "no browser dialog");
	await page.evaluate(() => window.__ed.tuneReset());
	await W.shut();
});

assert.deepEqual(errors, [], "page errors: " + errors.join(" | "));
console.log("All " + checks.length + " tuning scenarios passed.");
await browser.close();
