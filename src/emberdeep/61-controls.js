/* Saved bindings, the Controls page of Settings, and multi-touch controls. Every key or button a player reads comes from
   the engine's input.label (keyLabel, keyText below), on the device used last: PlayStation glyphs for a controller by
   default (Settings, Controls, Controller: Button symbols shows Xbox's), keys and mouse buttons for the keyboard.
   Its words are lines (61-controls.lines.json; DESIGN.md, Words): an action's name is action.<action> (the engine reads
   those too), the rest controls.* */
const CONTROL_ACTIONS = [
	["up", TX("action.up")],
	["down", TX("action.down")],
	["left", TX("action.left")],
	["right", TX("action.right")],
	...SLOT_ACTS.map((a) => [a, TX("action." + a)]),
	["dodge", TX("action.dodge")],
	["potion", TX("action.potion")],
	["interact", TX("action.interact")],
	["portal", TX("action.portal")],
	["walk", TX("action.walk")],
	["bag", TX("action.bag")],
	["skills", TX("action.skills")],
	["tree", TX("action.tree")],
	["map", TX("action.map")],
	["labels", TX("action.labels")],
];
const CONTROL_DEFAULT = {
	deadzone: 0.18,
	invertAimY: false,
	aimAssist: true,
	touch: "auto",
	handed: "right",
	size: 54,
	opacity: 0.8,
};
const CONTROL = { bindings: {}, ...CONTROL_DEFAULT };
const storedControls = E.store.get("ed:controls", {});
// (Pad17 is a DualSense's touchpad click: bindable, always beside another button. Pad16, PS, is the 52in1 hub's: never)
const bindingCode = (c) =>
	typeof c === "string" &&
	/^(Key[A-Z]|Digit[0-9]|Arrow(Up|Down|Left|Right)|Space|Shift(Left|Right)|Control(Left|Right)|Alt(Left|Right)|Tab|Enter|NumpadEnter|Backspace|Mouse[0-4]|Pad([0-9]|1[0-5]|17))$/.test(
		c,
	);
const RESERVED_KEYS = new Set(["KeyV", "KeyM", "KeyH", "Digit0", "Pad9"]);
const MOVE_ACTS = ["up", "down", "left", "right"];
if (storedControls && typeof storedControls === "object") {
	for (const key of ["deadzone", "size", "opacity"])
		if (Number.isFinite(storedControls[key]))
			CONTROL[key] = storedControls[key];
	for (const key of ["invertAimY", "aimAssist"])
		if (typeof storedControls[key] === "boolean")
			CONTROL[key] = storedControls[key];
	if (["auto", "on", "off"].includes(storedControls.touch))
		CONTROL.touch = storedControls.touch;
	if (["left", "right"].includes(storedControls.handed))
		CONTROL.handed = storedControls.handed;
	for (const [a] of CONTROL_ACTIONS) {
		let codes = storedControls.bindings && storedControls.bindings[a];
		// the d-pad left the moves for the map, the labels, the portal and the use (the left stick moves): a binding
		// saved before keeps its keys, not the old d-pad
		if (Array.isArray(codes) && MOVE_ACTS.includes(a))
			codes = codes.filter((c) => !/^Pad1[2-5]$/.test(c));
		if (
			Array.isArray(codes) &&
			codes.length <= 12 &&
			codes.every((c) => bindingCode(c) && !RESERVED_KEYS.has(c))
		)
			CONTROL.bindings[a] = [...new Set(codes)];
	}
	// a save from before the controls standard (no v): the d-pad and the touchpad's new roles (the map ↑ and the touchpad,
	// the labels ←, the portal ↓, the use →) go to their actions, rebound or not, unless the player gave that button to
	// another action (one of them moved Potion onto the d-pad: it stays Potion's alone); the touchpad is never an
	// action's only pad button
	if (!(storedControls.v >= 2))
		for (const [a, add] of [["interact", ["Pad15"]], ["portal", ["Pad13"]], ["map", ["Pad12", "Pad17"]], ["labels", ["Pad14"]]]) {
			const taken = (c) => Object.entries(CONTROL.bindings).some(([b, cs]) => b !== a && cs.includes(c));
			const own = CONTROL.bindings[a] ? CONTROL.bindings[a].slice() : (INPUT[a] || []).filter((c) => !add.includes(c));
			for (const c of add) if (!taken(c) && !own.includes(c) && own.length < 12) own.push(c);
			if (!own.some((c) => /^Pad/.test(c) && c !== "Pad17") && own.includes("Pad17")) own.splice(own.indexOf("Pad17"), 1);
			if (CONTROL.bindings[a] || own.join() !== (INPUT[a] || []).join()) CONTROL.bindings[a] = own;
		}
	// an action younger than the save: a key he had already given to something else stays that one's
	for (const a of ["walk"])
		if (!CONTROL.bindings[a] && INPUT[a].some((c) => Object.values(CONTROL.bindings).some((cs) => cs.includes(c)))) CONTROL.bindings[a] = [];
}
CONTROL.v = 2;   // (the saves from here on are the standard's)
CONTROL.deadzone = clamp(CONTROL.deadzone, 0.05, 0.5);
CONTROL.size = clamp(CONTROL.size, 44, 72);
CONTROL.opacity = clamp(CONTROL.opacity, 0.3, 1);
/* ---------- what a prompt shows: the engine's labels ----------
 * keyLabel(a): action a's key or button on the device used last (input.label: ✕ ○ □ △ L1 R1 L2 R2 Create Options
 * Touchpad, or A B X Y LB RB with Button symbols: Xbox). Emberdeep aims with the mouse, so on the keyboard a mouse button
 * comes first (LMB, not J). '' where that device has none (a controller has no Skills key: a line says where else to
 * go), and on touch the touch button's own name (DODGE, USE, the skill in that slot) or ''. short: a badge's form
 * ('LMB', '□', 'Spc', '↑'). keyText(s): a line's {key:action} tags filled at draw time (the device may change while it
 * shows), each label isolated in a right-to-left language (ISO). A tag in brackets, ({key:a}) or full-width （{key:a}）,
 * leaves with its brackets where there is nothing to show (on touch, or unbound); a segment of a notice ('  •  ' between
 * them) whose bare tag has nothing leaves whole; one that starts {mouse}, {pad} or {touch} shows on that device only (a
 * hover hint is the mouse's). I: whose keys they name (a hero's player's input: heroKeys); by default the owner's of the
 * open panel (UI_in, 60-ui-core.js), player 1's with none open or his own */
const ctlDevice = (I = UI_in()) => {
	const d = I.lastDevice;
	return d === "keyboard" ? "mouse" : d;
};
/** a touch button's name in capitals, as a line names it ({key:dodge} on a touch screen) */
const TOUCH_NAMES = { dodge: CAPS(TX("controls.button.dodge")), potion: CAPS(TX("controls.button.potion")), interact: CAPS(TX("controls.button.use")), portal: CAPS(TX("controls.button.portal")),
	bag: CAPS(TX("controls.button.bag")), map: CAPS(TX("controls.button.map")), pause: CAPS(TX("controls.button.menu")) };
function touchName(a) {
	const i = SLOT_ACTS.indexOf(a);
	if (i < 0) return TOUCH_NAMES[a] || "";
	const id = ED.hero && ED.hero.slots[i],
		S = id && REG.skills[id];
	return S ? CAPS(S.name) : "";
}
function keyLabel(a, short = false, dev, I = UI_in()) {
	if (dev === undefined) dev = ctlDevice(I);
	if (!I.map || !I.map[a]) return "";
	if (dev === "touch") return touchName(a);
	const pad = dev === "gamepad";
	if (!I.bound(a, pad ? "gamepad" : "keyboard")) return "";
	return I.label(a, pad ? "gamepad" : "mouse", short ? { short: true } : undefined);
}
/** a skill slot's badge: its key or button (LMB, □, 1), or its number where there is none */
const slotKey = (i, short = true, I) => (ctlDevice(I) !== "touch" && keyLabel(SLOT_ACTS[i], short, undefined, I)) || String(i + 1);   // (on touch its number: the buttons name the skills. I: whose keys, as keyLabel's)
function keyText(s, I) {
	s = String(s);
	if (s.indexOf("{") < 0) return s;
	const dev = ctlDevice(I),
		on = dev === "gamepad" ? "pad" : dev === "touch" ? "touch" : "mouse";
	const out = [];
	for (let q of s.split("  •  ")) {
		const only = /^\{(mouse|pad|touch)\}/.exec(q);
		if (only) {
			if (only[1] !== on) continue;
			q = q.slice(only[0].length);
		}
		let gone = false;
		q = q
			.replace(/(\s*)([(（])\{key:(\w+)\}([)）])/g, (t, sp, o, a, c) => {   // (in brackets, ASCII or full-width as Chinese and Japanese write them: left out with them where the device has none)
				const k = dev === "touch" ? "" : keyLabel(a, false, dev, I);
				return k ? sp + o + ISO(k) + c : "";
			})
			.replace(/\{key:(\w+)\}/g, (t, a) => {
				const k = keyLabel(a, false, dev, I);
				if (!k) gone = true;
				return k && ISO(k);
			});
		if (!gone) out.push(ISO_RUN(q));   // (keys side by side, WASD, one run: right to left each alone would read DSAW)
	}
	return out.join("  •  ");
}
/** an interaction prompt, as '{key:interact} Talk to Bram': the key in brackets ('[E] Talk to Bram', '[L3] ...'); on
 *  touch none (the Use button says the verb) */
function promptText(s, I) {
	const touch = ctlDevice(I) === "touch";
	return keyText(
		String(s).replace(/^\{key:(\w+)\}\s*/, (t, a) => {
			const k = touch ? "" : keyLabel(a, false, undefined, I);
			return k ? "[" + k + "] " : "";
		}),
		I,
	);
}
function actionCodes(a) {
	return CONTROL.bindings[a] || INPUT[a] || [];
}
/** the label tools and tests read (window.__ed.actionLabel): the engine's, '—' for none */
function actionLabel(a) {
	return keyLabel(a) || "—";
}
const codeLabel = (code) => game.input.codeLabel(code);
function applyControls(save = true) {
	const map = { ...INPUT };
	for (const [a] of CONTROL_ACTIONS) map[a] = actionCodes(a);
	map.halves = PTY_halves(map);   // (what each of two players at one keyboard has of it: 19-heroes.js)
	game.input.use(PTY.half ? E.Input.halfKeys(map, "left") : map);
	for (const q of playerKeys()) {   // (the sticks' settings are everyone's; each took them as he joined)
		q.deadzone = CONTROL.deadzone;
		q.invertAimY = CONTROL.invertAimY;
	}
	game.input.stickSide = CONTROL.handed === "right" ? "left" : "right";
	game.input.stickRadius = CONTROL.size * 0.82;
	if (save) E.store.set("ed:controls", CONTROL);
	syncTouchControls(true);
}

/* ---------- choosing a new key ----------
   A row of the Controls page waits for a key, a mouse button or a controller's button (FORM.capture: { a: the action, kind:
   'key' or 'pad', q: the player beside player 1 whose it is }), and the window lets everything else go by meanwhile */
const FORM = { capture: null };
/** what builds the touch buttons: an element of the page, with its words and attributes */
function formElement(tag, text, parent, attrs = {}) {
	const el = document.createElement(tag);
	if (text) el.textContent = text;
	for (const [k, v] of Object.entries(attrs)) el.setAttribute(k, v);
	if (parent) parent.appendChild(el);
	return el;
}
function cancelBinding() {
	FORM.capture = null;
	menuSay(TX("controls.bind.cancelled"));
	game.input.clear();
}
/** wait for action a's new key or button. q: the player beside player 1 whose it is (JOIN_controls, 85-join.js) */
function beginBinding(a, kind, q) {
	FORM.capture = { a, kind, q, prev: (q || game.input).padPrev.slice() };
	const action = CONTROL_ACTIONS.find((x) => x[0] === a)[1];
	menuSay((kind === "pad" ? TX("controls.bind.press_pad", { action }) : TX("controls.bind.press_key", { action })) + " " + TX("controls.bind.cancel", { keys: cancelKeys() }));
}
/** what cancels a binding being chosen: Esc, and the menu button on a pad (Options) */
const cancelKeys = () => E.lang.list([game.input.codeLabel("Escape"), keyLabel("pause", false, "gamepad")].filter(Boolean), { type: "disjunction" });
function setBinding(code) {
	const c = FORM.capture;
	if (!c) return;
	if (c.q) return JOIN_bind(c, code);
	if (!bindingCode(code) || RESERVED_KEYS.has(code)) {
		menuSay(TX("controls.bind.reserved", { keys: cancelKeys() }));
		return;
	}
	const conflict = CONTROL_ACTIONS.find(
		([a]) => a !== c.a && actionCodes(a).includes(code),
	);
	if (conflict) {
		menuSay(TX("controls.bind.conflict", { input: codeLabel(code), action: conflict[1] }));
		return;
	}
	// the touchpad is never an action's only button (a controller without one plays the whole game): it joins the pad
	// buttons the action has
	const pads = actionCodes(c.a).filter((k) => k.startsWith("Pad") && k !== "Pad17");
	if (code === "Pad17" && !pads.length) {
		menuSay(TX("controls.bind.touchpad", { action: CONTROL_ACTIONS.find((x) => x[0] === c.a)[1] }));
		return;
	}
	CONTROL.bindings[c.a] = code === "Pad17"
		? actionCodes(c.a).filter((k) => k !== "Pad17").concat(code)
		: actionCodes(c.a)
			.filter((k) => k.startsWith("Pad") !== (c.kind === "pad"))
			.concat(code);
	FORM.capture = null;
	applyControls();
	game.input.clear();   // (the key just chosen is no press of the window's)
	menuRender();
	menuSay(TX("controls.bind.saved", { input: codeLabel(code) }));
}
addEventListener(
	"keydown",
	(e) => {
		if (!FORM.capture) return;
		e.preventDefault();
		e.stopImmediatePropagation();
		if (e.code === "Escape") cancelBinding();
		else if (FORM.capture.kind === "key" && !e.repeat) setBinding(e.code);
	},
	true,
);
addEventListener(
	"pointerdown",
	(e) => {
		if (
			!FORM.capture ||
			FORM.capture.kind !== "key" ||
			e.pointerType !== "mouse"
		)
			return;
		e.preventDefault();
		e.stopImmediatePropagation();
		setBinding("Mouse" + e.button);
	},
	true,
);
/** a step while a key is being chosen: the controller's buttons are looked at as they are (Options cancels; PS is the
 *  hub's), and a pad whose player is waiting for a keyboard's key backs out with ○. Nothing else of the window moves */
function captureStep() {
	const c = FORM.capture, pad = (c.q || game.input).padPrev,
		i = pad.findIndex((v, i) => v && !c.prev[i] && i !== 16);
	c.prev = pad.slice();
	if (i === 9 || (i === 1 && c.kind === "key")) cancelBinding();
	else if (i >= 0 && c.kind === "pad") setBinding("Pad" + i);
}
/** Settings > Controls, a tab for each way to play, the one in use first as it opens: Keyboard & mouse (each action's
 *  keys), Controller (each action's buttons, Button symbols, the sticks, vibration, the aim assist, the DualSense's
 *  extras) and Touch (the buttons, their side and size, Touch assists). A binding is changed by choosing it and pressing
 *  the new key or button; changes save at once. While others play beside player 1 each has a tab of his own (JOIN_pages),
 *  and while one of them has the keyboard's right half the first tab shows player 1's left one, to read */
const CTL_PAGES = [
	["keys", TX("controls.page.keys")],
	["pad", TX("controls.page.pad")],
	["touch", TX("controls.page.touch")],
];
/** an action's row: its keys (or buttons) as they stand, a press to choose another, the second action to leave it without */
const controlRow = (a, label, kind, codes, name, go, clear, off, q) => ({ kind: "bind", id: "bind:" + a + ":" + kind, key: a, label, help: TX(kind === "pad" ? "controls.bind.help_pad" : "controls.bind.help_key"), caps: () => codes().map(name), waits: () => !!FORM.capture && FORM.capture.a === a && FORM.capture.q === q, go, clear, off });
function controlsRows(tab) {
	const I = game.input, other = JOIN_pages().find((p) => p[0] === tab);
	if (other) return JOIN_controlsRows(other[2]);
	const pad = tab === "pad", shared = tab === "keys" && !!PTY.half,
		L = (a) => keyLabel(a, false, pad ? "gamepad" : "mouse") || "—",
		about = (id, text) => ({ kind: "note", id, text }), head = (id, label) => ({ kind: "head", id, label });
	const again = { kind: "go", id: "controls:reset", label: TX("controls.reset"), help: TX("controls.reset.about"), go: () => {
		Object.assign(CONTROL, CONTROL_DEFAULT, { bindings: {} });
		applyControls();
		menuSay(TX("controls.reset.done"));
	} };
	const own = (key, kind, label, o) => Object.assign({ kind, id: "control:" + key, label, def: CONTROL_DEFAULT[key], at: () => CONTROL[key], set: (v) => { CONTROL[key] = v; applyControls(); } }, o);
	if (tab === "touch") return [
		own("touch", "pick", TX("controls.touch"), { help: TX("controls.touch.which"), options: [["auto", TX("controls.touch.auto")], ["on", TX("controls.touch.on")], ["off", TX("controls.touch.off")]] }),
		own("handed", "pick", TX("controls.side"), { help: TX("controls.side.about"), options: [["left", TX("controls.side.left")], ["right", TX("controls.side.right")]] }),
		own("size", "slide", TX("controls.size"), { help: TX("controls.size.about"), min: 44, max: 72, step: 2 }),
		own("opacity", "slide", TX("controls.opacity"), { help: TX("controls.opacity.about"), min: 0.3, max: 1, step: 0.05, say: menuPct }),
		menuEngine("assists", { help: TX("controls.touch.about", { assists: settingText("assists", "label") }) }),   // (the engine's setting, by its own name: its line)
		again,
	];
	const keys = { confirm: L("confirm"), cancel: L("cancel"), alt: L("alt"), page_prev: L("pagePrev"), page_next: L("pageNext"), panel_prev: L("panelPrev"), panel_next: L("panelNext"), pause: L("pause"), shift: codeLabel("ShiftLeft") };   // (the keys of this tab's device, whichever is in use)
	const kind = pad ? "pad" : "key", out = [head("actions", TX("controls.actions"))];
	if (shared) out.push(about("shared", TX("join.controls.shared")));
	for (const [a, label] of CONTROL_ACTIONS) {
		if (pad && MOVE_ACTS.includes(a) && !actionCodes(a).some((c) => c.startsWith("Pad"))) continue;   // (the stick moves: no rows of nothing)
		out.push(controlRow(a, label, kind, () => (shared ? I.map[a].filter((c) => !c.startsWith("Act:")) : actionCodes(a)).filter((c) => c.startsWith("Pad") === pad), codeLabel, () => beginBinding(a, kind), () => {
			CONTROL.bindings[a] = actionCodes(a).filter((c) => c.startsWith("Pad") !== pad);
			applyControls();
		}, shared ? () => TX("join.controls.shared") : undefined));
	}
	if (pad) {
		out.push(about("sticks", TX("controls.pad.about")), head("pad", TX("controls.page.pad")),
			{ kind: "info", id: "meter", label: TX("controls.pad.now"), text: () => I.padId ? TX("controls.pad.meter", { sticks: I.padAxes.slice(0, 4).map((v) => UI_dec(v, 1)).join(" "), buttons: I.padPrev.map((v, i) => (v ? codeLabel("Pad" + i) : null)).filter(Boolean).join(" ") || "—" }) : TX("controls.pad.none") },
			menuEngine("glyphs"),
			own("deadzone", "slide", TX("controls.deadzone"), { help: TX("controls.deadzone.about"), min: 0.05, max: 0.5, step: 0.01, say: menuPct }),
			own("invertAimY", "flip", TX("controls.invert_y"), { help: TX("controls.invert_y.about") }),
			menuEngine("invertMoveX"), menuEngine("invertMoveY"),
			menuEngine("rumble", { label: TX("controls.vibration"), help: TX("controls.vibration.about") }),
			own("aimAssist", "flip", TX("controls.aim_assist"), { help: TX("controls.aim_assist.about") }));
		const ds = ["padLight", "padTriggers", "gyro", "padSpeaker"].map((k) => menuEngine(k)).filter(Boolean);
		if (ds.length) out.push(head("dualsense", TX("controls.dualsense_title")), about("dualsense:about", TX("controls.dualsense")), ...ds);
	}
	out.push(head("menus", TX("controls.in_menus")), about("menus:about", pad ? TX("controls.intro.pad", keys) + " " + TX("controls.intro.pad_menu", keys) : TX("controls.intro.mouse") + " " + TX("controls.intro.keys", keys)), again);
	return out;
}
/** an engine setting's words in the player's language, as the engine's own Settings sheet shows them: its label (part
 *  'label'), its help ('help') or an option's (the option's value), the engine's line engine.setting.<key>[.<part>]
 *  (a key in camelCase in its snake form: padLight is pad_light), else the spec's own text */
function settingText(key, part, en) {
	const sp = game.settings.spec(key) || {},
		snake = (s) => String(s).replace(/([a-z0-9])([A-Z])/g, "$1_$2").toLowerCase().replace(/[^a-z0-9_]+/g, "_"),
		id = "engine.setting." + snake(key) + (part === "label" ? "" : "." + snake(part));
	if (en === undefined) en = part === "label" ? sp.label : part === "help" ? sp.help : "";
	return E.lang.has(id) ? E.t(id) : en || "";
}
/* Touch taps hit the same canvas widgets as a mouse. Only open world space starts a stick. */
game.input.touchFilter = (e) => {
	const sc = game.screen,
		pt = sc.clientToScreen(e.clientX, e.clientY),
		m = { x: pt[0] - sc.ix, y: pt[1] - sc.iy };
	return (
		!UI.modal &&
		ED.mode !== "title" &&
		ED.mode !== "gallery" &&
		!UI.hot.some((h) => (h.click || h.drag) && inRect(m, h))
	);
};
UI.fingers = new Set(); // the fingers on the canvas (not the stick's): two or more are a pinch, never a drag
// a finger that presses (60-ui-core took it as UI.mouse: no other finger was pressing) presses the touch's click until
// it lifts (UI_lift lets it go); one landing while another presses is only counted, for a pinch
canvas.addEventListener("pointerdown", (e) => {
	if (
		e.pointerType === "mouse" ||
		(game.input.stickId === e.pointerId && game.input.stickOn)
	)
		return;
	UI.fingers.add(e.pointerId);
	if (UI.mouse.down && UI.mouse.id === e.pointerId) {
		UI.mouse.active = true;
		game.input.press("Act:click");
	}
	canvas.setPointerCapture(e.pointerId);
});
const endTouch = (e) => UI.fingers.delete(e.pointerId);
addEventListener("pointerup", endTouch);
addEventListener("pointercancel", endTouch);
function pauseOnFocusLoss() {
	if (UI.mouse.down && UI.mouse.finger) UI.mouse.lift = true;   // (a finger down as the focus went lets go of its hover too, as at its lift: its own lift, no longer the press's, would leave a tooltip behind, UI_lift)
	UI.mouse.down = false;
	UI.mouse.far = Infinity;   // (a finger down as the focus went: its lift is no tap)
	UI.drag = null;
	if (!UI.modal && ["town", "level", "proving"].includes(ED.mode) && !ED.demo)
		UI.open("pause");
}
addEventListener("blur", pauseOnFocusLoss);
document.addEventListener("visibilitychange", () => {
	if (document.hidden) pauseOnFocusLoss();
});
/* Full screen: the game fills the phone without the browser's bars. On a touch screen, a tap on the title menu asks for
   it (a browser only goes full screen from a tap or a click); Full screen in Settings (Graphics) and in the pause menu turns
   it on and off, and leaving it there is remembered. An iPhone has no full screen for a web page:
   there, Add to Home Screen opens Emberdeep as an app, with no browser bars (the page's web-app tags). */
const FS = {   // the engine's game.fullscreen (new E.Game({ fullscreen: 'button' }): the title's tap decides here, not the engine)
	can: () => game.fullscreen.supported,
	on: () => game.fullscreen.on,
	enter: () => game.fullscreen.enter(),
	exit: () => game.fullscreen.exit(),
	toggle() {
		OPT.fullscreen = !FS.on();
		saveOpts();
		if (OPT.fullscreen) FS.enter();
		else FS.exit();
	},
	/** from a tap on the title menu: a phone or a tablet (a finger is its main pointer) goes full screen unless the
	 *  player left it */
	auto() {
		if (OPT.fullscreen !== false && FS.can() && matchMedia("(pointer: coarse)").matches) FS.enter();
	},
};
for (const ev of ["fullscreenchange", "webkitfullscreenchange"])
	document.addEventListener(ev, () => syncTouchControls(true));
const TOUCH = { el: null, key: "", feel: NaN, verb: null };   // (feel: when the bar's Emote was pressed, until a step has taken it: touchFeels. verb: the Use button as last drawn, worldOver)
let TOUCH_any = null;
/** has the bar's Emote just been pressed: the wheel of feelings is that button's alone (89-feelings.js FLS_step asks, each
 *  step). It has a press of its own, not the use button's, which would go to whatever there is to use as well; and it is
 *  no action of the input's: each of those has a key in either half of a keyboard (19-heroes.js), and this is a finger's
 *  only. One that no step of the world took at once (he was in a talk) is over */
function touchFeels() {
	const on = game.time - TOUCH.feel < 0.1;
	TOUCH.feel = NaN;
	return on;
}
function syncTouchControls(force = false) {
	const show =
		!UI_bare() &&   // (?noui in a scene: only the picture)
		!hubCardHeld() &&   // (a 52in1 round's own card, and its hold before it: its buttons are on the canvas, 98-hub-card.js)
				(CONTROL.touch === "on" ||
			(CONTROL.touch === "auto" &&
				(TOUCH_any || (TOUCH_any = matchMedia("(any-pointer: coarse)"))).matches));   // (the query kept: this is asked every step)
	const panel = UI.modal || ED.mode === "title" || ED.mode === "gallery";
	const pg = ED.mode === "playground" ? PG.touch() : null;   // (the playground's: its version's buttons, or the game's own, and its bar: 93-playground.js)
	const key = [
		show,
		panel,
		pg ? pg.key : "",
		UI_bare(),   // (bareness comes and goes with the scenes during the page's life)
		ED.mode,
		CONTROL.size,
		CONTROL.handed,
		CONTROL.opacity,
		FS.on(),
	].join(":");
	if (!force && key === TOUCH.key) {
		touchLook();
		return;
	}
	TOUCH.key = key;
	TOUCH.feel = NaN;
	if (TOUCH.el) {
		for (const b of TOUCH.el.querySelectorAll("[data-act]"))
			game.input.release("Act:" + b.dataset.act);
		TOUCH.el.remove();
	}
	game.input.touchEnabled = show && !panel;
	if (!show) {
		TOUCH.el = null;
		HUD_layout();
		return;
	}
	const root = formElement("div", "", document.getElementById("stage"), {
		class: "ed-touch " + (CONTROL.handed === "left" ? "ed-left" : ""),
	});
	TOUCH.el = root;
	root.style.setProperty("--touch-size", CONTROL.size + "px");
	root.style.setProperty("--touch-opacity", CONTROL.opacity);
	if (!panel) {
		const actions = formElement("div", "", root, { class: "ed-touch-actions" });
		for (const [a, label] of pg && pg.acts ? pg.acts : [
			...SLOT_ACTS.map((a) => [a, TX("action." + a)]),   // (a skill's button names its skill once the slot has one: touchLook)
			["dodge", TX("controls.button.dodge")],
			["potion", TX("controls.button.potion")],
			["interact", TX("controls.button.use")],
		])
			formElement("button", label, actions, { type: "button", "data-act": a, dir: E.lang.dir });   // (its words in the language's direction; the buttons keep their places)
		TOUCH.look = {};
	}
	const bar = formElement("div", "", root, { class: "ed-touch-bar" });
	if (!(ED.mode === "title" && !UI.modal))   // (the title's menu needs no buttons)
		for (const [a, label] of ED.mode === "gallery" && !UI.modal
		? [
				["menuLeft", TX("controls.button.previous")],
				["menuRight", TX("controls.button.next")],
				["menuDown", TX("controls.button.reel")],
				["confirm", TX("controls.button.replay")],
				["labels", TX("controls.button.slow")],
				["pause", TX("controls.button.back")],
			]
		: pg && !UI.modal
			? pg.bar
			: panel
			? [["pause", TX("controls.button.back")]]
			: [
					["pause", TX("controls.button.menu")],
					["bag", TX("controls.button.bag")],
					["map", TX("controls.button.map")],
					["portal", TX("controls.button.portal")],
					["feel", TX("controls.button.feel")],   // (the wheel of feelings: touchFeels)
				].filter(([a]) => !HUB.active || (a !== "pause" && a !== "portal"))) {   // (a 52in1 round has no menu and no way home: 98-hub.js)
			const b = formElement("button", label, bar, { type: "button", "data-act": a, dir: E.lang.dir });
			if (a === "feel") b.addEventListener("pointerdown", () => (TOUCH.feel = game.time));
		}
	game.input.bindButtons(root);
	TOUCH.look = {};
	touchLook();
	HUD_layout();
}
/** the letters of a touch button as large as its longest word can stand in one piece: 10 CSS px, down to 7 (Lightning on a
 *  44 px button); a longer word still breaks (the template's overflow-wrap) */
let TOUCH_g = null;
function touchFit(b) {
	TOUCH_g = TOUCH_g || document.createElement("canvas").getContext("2d");
	TOUCH_g.font = "600 10px system-ui,sans-serif";
	const w = Math.max(1, ...b.textContent.split(/[\s-]+/).map((t) => TOUCH_g.measureText(t).width)), room = (b.offsetWidth || 48) - 7;   // (its border and its padding, 6 together whether it glows or not, and a pixel)
	b.style.fontSize = w > room ? Math.max(7, Math.floor((20 * room) / w) / 2) + "px" : "";
}
/** the touch buttons as the moment changes (each step; a button is touched only when what it shows changes): a skill
 *  button names the skill in its slot (an empty slot's stays hidden, holding its place), dims while it cools or Ember is
 *  short; Use pops up only where there is something to use, saying what (TRADE, TALK, TRAVEL, EXECUTE, PICK UP: UI.promptVerb);
 *  Potion counts what is left; Portal shows only where one can open (a depth, the Proving Grounds); Emote where somebody
 *  sees him, the town and in company, while nothing asks for the use button but what it is offered whenever nothing else
 *  does (his hound at his heel, to be stroked: feelLow) */
function touchLook() {
	const root = TOUCH.el,
		h = ED.hero,
		was = TOUCH.look || (TOUCH.look = {});
	if (!root || !h) return;
	TOUCH.verb = UI.promptVerb;
	for (const b of root.querySelectorAll("[data-act]")) {
		const a = b.dataset.act,
			i = SLOT_ACTS.indexOf(a);
		let text = null, hide = false, gone = false, dim = false, lit = false, fresh = false;   // (fresh: it glows: an art he has just read is in it, and he has not used it yet: 28a-arts.js; or what the opening shows him: 59-opening.js. lit: somebody waits for an answer: 89-feelings.js)
		if (i >= 0) {
			const id = h.slots[i], S = id && REG.skills[id];
			hide = !S;
			text = S ? S.name : "";
			dim = !!S && (h.cds[id] > 0 || h.ember < skillCost(h, S));
			fresh = !!S && !!h.ART_new && h.ART_new.slot === i;
		} else if (a === "feel") {
			gone = MOV.off || !(ED.mode === "town" || ED.heroes.length > 1 || !!ED.net || HUB.active);
			hide = UI.modal || (!!UI.prompt && !feelLow(h)); lit = feelCalls(h);   // (lit: it is there to be answered with: 89-feelings.js)
		} else if (a === "interact") {
			hide = !UI.promptVerb || UI.modal;
			text = UI.promptVerb || TX("controls.button.use");
			fresh = !hide && OPN_uses(h);
		} else if (a === "potion") {
			text = TX("controls.button.potions", { n: NUM(h.potions) });
			dim = h.potions <= 0;
			fresh = OPN_wants(h) === "potion";
		} else if (a === "dodge") fresh = OPN_wants(h) === "dodge";   // (59-opening.js, 3)
		else if (a === "portal" && b.parentElement.classList.contains("ed-touch-bar")) gone = (ED.mode !== "level" && ED.mode !== "proving") || !!PTY.vs; // (versus: no way home)
		const k = [text, hide, gone, dim, lit, fresh].join("|");
		if (was[a] === k) continue;
		was[a] = k;
		if (text !== null && b.textContent !== text) {
			b.textContent = text;
			if (b.parentElement.classList.contains("ed-touch-actions")) touchFit(b);
		}
		b.style.visibility = hide ? "hidden" : "";
		b.style.display = gone ? "none" : "";
		b.classList.toggle("dim", dim); b.classList.toggle("lit", lit);
		b.classList.toggle("fresh", fresh);
		if ((hide || gone) && b.classList.contains("on")) {   // (gone from under a finger: let go)
			b.classList.remove("on");
			game.input.release("Act:" + a);
		}
	}
}
/* The HUD's frame (UI.frame, in screen pixels) on a phone. The safe areas first: the picture fills the whole screen,
   under the notch, the status bar and the home bar, and the HUD keeps out of them. Then the touch buttons: held
   upright, the action buttons take the bottom of the screen and the HUD bar (orbs, skills, xp) rides just above them;
   on a wide screen they stand in the ember orb's corner, above the HUD bar. The buttons at the top push the minimap,
   the boss bar and the notices down (barB). Runs when the buttons change and when the screen does. */
const SAFE = formElement("div", "", document.body, { "aria-hidden": "true" });
SAFE.style.cssText =
	"position:fixed;inset:0;visibility:hidden;pointer-events:none;padding:env(safe-area-inset-top,0px) env(safe-area-inset-right,0px) env(safe-area-inset-bottom,0px) env(safe-area-inset-left,0px)";
function HUD_layout() {
	const sc = game.screen,
		F = UI.frame,
		rc = canvas.getBoundingClientRect(),
		cs = getComputedStyle(SAFE),
		pad = (v) => parseFloat(v) || 0;
	if (!(rc.width > 0 && rc.height > 0)) return;
	// page (CSS) pixels to screen pixels and back
	const sx = (x) => ((x - rc.left) * sc.dpr - sc.OX) / sc.S,
		sy = (y) => ((y - rc.top) * sc.dpr - sc.OY) / sc.S,
		py = (y) => rc.top + (y * sc.S + sc.OY) / sc.dpr;
	F.l = Math.max(0, Math.ceil(sx(rc.left + pad(cs.paddingLeft))));
	F.r = Math.max(0, Math.ceil(sc.W - sx(rc.right - pad(cs.paddingRight))));
	F.t = Math.max(0, Math.ceil(sy(rc.top + pad(cs.paddingTop))));
	F.b = Math.max(0, Math.ceil(sc.H - sy(rc.bottom - pad(cs.paddingBottom))));
	const acts = TOUCH.el && TOUCH.el.querySelector(".ed-touch-actions"),
		bar = TOUCH.el && TOUCH.el.querySelector(".ed-touch-bar"),
		tall = rc.height > rc.width;
	// 52in1's scores over a race's top right corner (its top left in a right-to-left language) take the taps there: the
	// buttons at the top stand beside them, or under them on a screen held upright (hubPanel, 98-hub.js)
	const P = hubPanel(), left = P && E.lang.dir === "rtl", W = sc.W - F.l - F.r;
	if (bar) {
		bar.style.right = P && !left && !tall ? P.w + 8 + "px" : "";
		bar.style.top = P && !left && tall ? P.h + 8 + "px" : "";
	}
	F.pan = P ? { l: left ? 0 : Math.floor(sx(rc.right - P.w)) - F.l, r: left ? Math.ceil(sx(rc.left + P.w)) - F.l : W, b: Math.ceil(sy(rc.top + P.h)) - F.t } : null;
	F.midB = P && tall && bar && bar.childElementCount ? F.pan.b : 0;
	F.barT = F.midB ? Math.floor(sy(bar.getBoundingClientRect().top)) : 0;
	F.barB = bar && bar.childElementCount ? Math.max(0, Math.ceil(sy(bar.getBoundingClientRect().bottom))) : 0;
	F.barL = bar && bar.childElementCount ? Math.floor(sx(bar.getBoundingClientRect().left)) : 0;   // (where they begin: a full-screen panel's top row ends before it)
	F.actL = F.actR = F.actT = 0;   // (measured below: until then the small map stands in its corner, HUD_map)
	if (acts) {
		acts.style.removeProperty("--touch-size");
		if (tall) {
			acts.style.bottom = "max(10px, env(safe-area-inset-bottom, 0px))";
			F.b = Math.max(F.b, Math.ceil(sc.H - sy(acts.getBoundingClientRect().top) + 3));
		} else {
			acts.style.bottom =
				Math.max(8, Math.ceil(rc.bottom - py(sc.H - F.b - 42))) + "px";   // the orbs reach 39 px up
			// a short wide screen (a phone on its side, a notch and a home bar taking their share): smaller buttons, so
			// the grid fits between the minimap and the HUD bar (the menu buttons and the minimap stay on the right for
			// either hand; a left hand's grid has the left side to itself)
			const a = acts.getBoundingClientRect(),
				map = HUD_map(W),
				mapB = py(F.t + map[1] + map[3]) + 4;
			if (CONTROL.handed !== "left" && a.top < mapB)
				acts.style.setProperty("--touch-size", Math.max(44, Math.floor((a.bottom - mapB - 10) / 3)) + "px");
		}
	}
	if (acts) for (const b of acts.children) touchFit(b);   // (the buttons have their size now)
	// (on its side, where the grid of skill buttons stands: the notices' column keeps clear of it, drawNoticeFeed)
	const ag = acts && !tall && acts.childElementCount ? acts.getBoundingClientRect() : null;
	F.actL = ag ? Math.floor(sx(ag.left)) : 0;
	F.actR = ag ? Math.ceil(sx(ag.right)) : 0;
	F.actT = ag ? Math.floor(sy(ag.top)) : 0;
	// in play the hero sits in the middle of the open ground between them (kept while a panel is up, so the view holds
	// still); the title and the gallery frame their own scenes
	if (!["town", "level", "proving"].includes(ED.mode)) game.cam.offset = null;
	else if (acts || !TOUCH.el) game.cam.offset = [Math.round((F.l - F.r) / 2), Math.round((Math.max(F.t, acts && tall ? F.barB : 0) - F.b) / 2)];
}
game.screen.listeners.push(HUD_layout);
applyControls(false);
