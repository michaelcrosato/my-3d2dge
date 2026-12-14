/* Character choice is a native, scrollable dialog for mouse, keyboard, touch and gamepad. Its words are lines
   (63-character-menu.lines.json: chooser.*); a character's own (its name, title, story) are its spec's (18-characters) */
function selectCharacter(id) {
	CHAR.selected = characterId(id);
	E.store.set("ed:character", CHAR.selected);
	ED.hero = loadHeroOrNew(CHAR.selected);
	ED.savedLevel = null;
	TITLE.confirmNew = false;
	return true;
}
function renderCharacters(again = false) {
	const id = CHAR.preview || CHAR.selected,
		C = CHARACTERS[id],
		saved = characterSave(id);
	CHAR.preview = id;
	CHAR.previewHero = newHero(id);
	CHAR.previewTime = 0;
	openForm(TX("chooser.title"), (el) => {
		formElement(
			"p",
			TX("chooser.about", { hero: CHARACTERS.wanderer ? CHARACTERS.wanderer.name : "" }),
			el,
		);
		const choices = formElement("div", "", el, {
			class: "ed-character-choices",
		});
		for (const profile of Object.values(CHARACTERS)) {
			const b = formButton(choices, profile.name, () => {
				CHAR.preview = profile.id;
				renderCharacters(true);
			});
			b.setAttribute("aria-pressed", String(profile.id === id));
		}
		const cv = formElement("canvas", "", el, {
			width: 320,
			height: 210,
			class: "ed-character-preview",
			"aria-label": TX("chooser.preview", { name: C.name }),
		});
		CHAR.previewCanvas = cv;
		formElement("h3", TX("chooser.heading", { name: C.name, title: C.title }), el);
		formElement("p", C.desc, el);
		formElement("p", C.style, el);
		if (C.menuNotes) C.menuNotes(el, C); // a character's own lines (18-characters.js)
		formElement(
			"p",
			saved
				? TX("chooser.saved", { level: NUM(saved.level), depth: NUM(saved.maxDepth) })
				: TX("chooser.new", { level: NUM(1) }),
			el,
		);
		formButton(el, CAPS(TX("chooser.play", { name: C.name })), () => {
			if (!selectCharacter(id)) return;
			UI.closeAll();
			startGame(false);
		}).dataset.play = "";   // (the focus a controller starts on: below)
		formButton(el, CAPS(TX("chooser.gallery")), () => {
			if (!selectCharacter(id)) return;
			UI.closeAll();
			game.go("gallery");
		});
	});
	// the focus a pad or the keys go on from: the choice just made (the window was drawn again under it), or, opened from
	// a controller, PLAY AS (not Back)
	const f = FORM.el && (again ? FORM.el.querySelector(".ed-character-choices [aria-pressed=true]") : game.input.lastDevice === "gamepad" && FORM.el.querySelector("[data-play]"));
	if (f) f.focus({ preventScroll: again });
}
function updateCharacterPreview(dt) {
	updateForm();
	const cv = CHAR.previewCanvas,
		h = CHAR.previewHero;
	if (!cv || !cv.isConnected || !h) return;
	CHAR.previewTime += dt;
	const g = cv.getContext("2d"),
		t = CHAR.previewTime,
		part = Math.floor(t / 2.5) % 4;
	g.imageSmoothingEnabled = false;
	const s = {
		x: 0,
		y: 0,
		z: 0,
		facing: 0.8 + Math.sin(t * 0.45) * 0.55,
		run: part === 1 ? 1 : 0,
		vx: part === 1 ? 65 : 0,
		vy: 0,
		dash: part === 2 && t % 2.5 < 0.7,
		pose: part === 3 ? "cast" : null,
	};
	const C = characterOf(h);
	if (C.preview) Object.assign(s, C.preview(h, part, t)); // a character's own preview (Codex: its finale, its pages)
	if (!C.ownLayers && s.dash) s.flip = (t % 2.5) / 0.7; // the dodge: the rig's roll
	h.rig.update(dt, s);
	g.fillStyle = "#110e1e";
	g.fillRect(0, 0, cv.width, cv.height);
	px.ell(g, 160, 181, 56, 14, "#282338");
	const V = new E.View("character", "Preview" /* not words: a view's name, never shown */, 0, 20, 3.6);
	h.rig.draw(g, 160, 181, V);
	E.font.text(
		g,
		CAPS([TX("chooser.pose.idle"), TX("chooser.pose.run"), TX("chooser.pose.dodge"), TX("chooser.pose.cast")][part]),
		160,
		197,
		"#83f4df",
		UI_tf({ align: "center" }), // (the normal font on a TV)
	);
}
UI.def("characters", {
	dom: true,
	captureKeys: true,
	open() {
		CHAR.preview = CHAR.selected;
		renderCharacters();
	},
	close: closeForm,
	update: updateCharacterPreview,
});
