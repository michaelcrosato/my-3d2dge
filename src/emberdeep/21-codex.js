/* Codex is a separate procedural rig, not a Humanoid skin. Local coordinates: forward, right, up.
 * A floating folio, detached gauntlets, porcelain mask, brass astrolabe and three loose leaves.
 * It implements the small rig interface shared skills need, without borrowing the swordsman's gait.
 *
 * How it moves: update() decides where every part wants to be (a pose: the hands, the covers, the folio's lean,
 * the mask, the halo, the leaves) and carries each there on a damped spring of its own, so nothing snaps and
 * every part settles a little late: the mask leads a turn and the hands trail it, the covers overshoot when the
 * folio snaps open. The bookmarks are two chains dragged through the world. draw() paints what update() posed. */
const codexMix = (a, b, k) => [
	a[0] + (b[0] - a[0]) * k,
	a[1] + (b[1] - a[1]) * k,
	a[2] + (b[2] - a[2]) * k,
];
/* a point turned as a part is: leaned to its right (roll), tipped forward (pitch), turned to its right (yaw) */
const codexTurn = (p, yaw, pitch, roll) => {
	let [f, r, z] = p;
	if (roll) {
		const c = Math.cos(roll),
			s = Math.sin(roll);
		[r, z] = [r * c + z * s, z * c - r * s];
	}
	if (pitch) {
		const c = Math.cos(pitch),
			s = Math.sin(pitch);
		[f, z] = [f * c + z * s, z * c - f * s];
	}
	if (yaw) {
		const c = Math.cos(yaw),
			s = Math.sin(yaw);
		[f, r] = [f * c - r * s, f * s + r * c];
	}
	return [f, r, z];
};
/* what a row's pose may say of it (18-characters.js, one row a move): the names, and where each number goes in update()'s targets */
const CODEX_NUM = {
	tilt: ["pitch", "roll"], turn: "yaw", shut: "shut", wide: "flare", nod: "nod", look: "look", cock: "tilt", gripL: "gripL", gripR: "gripR",
	halo: ["halo", "haloSpin", "haloTilt"], leaves: ["leaf", "leafSpin", "leafZ"], palm: "palm", mask: "mask",
};
const CODEX_NAMES = new Set([...Object.keys(CODEX_NUM), "hands", "L", "R", "quill", "z", "at", "over", "shake", "shed", "dark", "quick", "bound"]);
class CodexRig {
	constructor(hero) {
		this.hero = hero;
		this.names = CODEX_NAMES; // (checkRig holds every row's pose to them)
		this.o = { size: 1, weapon: "staff", bladeLen: 13, hunch: 0, lean: 0 };
		this.C = {
			metal: "#eee2b9",
			metalDk: "#bdae88",
			hilt: "#d2a353",
			cloth: "#30263f",
			skin: "#fff5da",
		};
		this.t = 0;
		this.phase = 0;
		this.facing = 0;
		this.x = this.y = this.z = this.spin = 0;
		this.fold = this.fall = this.flare = this.bank = this.recoil = 0;
		this.run = this.glide = this.push = this.turn = this.vf = 0;
		this.stroke = this.dt = 0;
		this.haloA = this.leafA = 0; // how far the halo and the leaves have turned
		this.side = 1; // which way the next quill stroke goes (every other one comes from below)
		this.gripZ = 34; // how high over its feet its gauntlets hold a rope (24-moves.js; the BODY CONTRACT)
		this.reel = 1; // which way the next blow tips the mask
		this.pageT = 2; // the idle page turn's clock; flip: how far through a turn it is (-1: none)
		this.flip = -1;
		this.S = {}; // the springs: key -> [value, speed]
		this.rib = [null, null]; // the bookmarks: two chains of world points
		this.J = {};
		this.state = {};
		this.trail = [];
		this.quake = null; // [ahead, right]: how far ice that gives has all of it that is no joint off its place (rowStill: 18-characters.js)
		this.update(0, {});
	}
	kick(v) {
		this.recoil = clamp(this.recoil + v * 0.15, -2, 2);
		if (this.S.pitch) this.S.pitch[1] -= v * 0.5; // a jolt rocks the folio as well as dropping it
	}
	/** the way the whole of it is turned: where it faces, and what it has spun on its own axis (spin: a row's step says so, 24b-feelings.js's whirl; it runs out by itself) */
	get way() {
		return this.facing + this.spin;
	}
	worldOffset(p) {
		const c = Math.cos(this.way),
			s = Math.sin(this.way),
			k = this.o.size;
		return [(p[0] * c - p[1] * s) * k, (p[0] * s + p[1] * c) * k, p[2] * k];
	}
	hand(side = "R") {
		const p = this.worldOffset(this.J["hand" + side]);
		return [this.x + p[0], this.y + p[1], this.z + p[2]];
	}
	head() {
		const p = this.worldOffset(this.J.head);
		return [this.x + p[0], this.y + p[1], this.z + p[2]];
	}
	tip() {
		const p = this.worldOffset(E.V3.add(this.J.handR, E.V3.mul(this.J.bladeDir, 13)));
		return [this.x + p[0], this.y + p[1], this.z + p[2]];
	}
	/* carry one value toward `to` on a damped spring (w: how quick, in rad/s; d: damping, under 1 it overshoots) */
	spring(key, to, w = 14, d = 0.8) {
		const a = this.S[key],
			dt = this.dt;
		if (!a || dt > 0.25) return (this.S[key] = [to, 0])[0];
		for (let n = Math.max(1, Math.ceil(dt * w * 2.5)), step = dt / n, i = 0; i < n; i++) {
			a[1] += (w * w * (to - a[0]) - 2 * d * w * a[1]) * step;
			a[0] += a[1] * step;
		}
		return a[0];
	}
	spring3(key, to, w, d) {
		return [
			this.spring(key + "f", to[0], w, d),
			this.spring(key + "r", to[1], w, d),
			this.spring(key + "z", to[2], w, d),
		];
	}
	/* a point of the folio (its own frame, about its centre) -> the rig's frame */
	_book(p) {
		const B = this.B,
			a = codexTurn(p, B.yaw, B.pitch, B.roll);
		return this._quaked([a[0] + (B.f || 0), a[1] + (B.r || 0), a[2] + B.z]);
	}
	/* a point that is no joint, as the ice that gives has it tremble (quake) */
	_quaked(p) {
		const q = this.quake;
		return q ? [p[0] + q[0], p[1] + q[1], p[2]] : p;
	}
	/* a row's pose laid on the targets P by how much of it shows (m: rowStep's): what it says is where they go, what stands in add is added */
	_lay(P, m) {
		const w = m.w, to = m.P, add = to.add || {};
		for (const k in CODEX_NUM) {
			const at = CODEX_NUM[k], v = to[k], a = add[k];
			if (v === undefined && a === undefined) continue;
			if (Array.isArray(at)) at.forEach((n, i) => { if (v) P[n] = lerp(P[n], v[i], w); if (a) P[n] += a[i] * w; });
			else if (Array.isArray(P[at])) { if (v) P[at] = codexMix(P[at], v, w); if (a) P[at] = E.V3.add(P[at], E.V3.mul(a, w)); }
			else { if (v !== undefined) P[at] = lerp(P[at], v, w); if (a !== undefined) P[at] += a * w; }
		}
	}
	/* the foldstep packs every part into a small bundle; nothing goes under the floor (low: how far under its feet that is, for a hand on what it goes over) */
	_place(p, low = 0) {
		const k = this.fold;
		let [f, r, z] = p;
		if (k > 0) {
			f *= 1 - k * 0.35;
			r *= 1 - k * 0.65;
			z = lerp(z, 12 + (z - 18) * 0.24, k);
		}
		return [f, r, Math.max(0.6 - low, z)];
	}
	update(dt, s = {}) {
		if (rowStill(this, s, dt, this.rib)) return; // (frozen: held as it was caught)
		const t = (this.t += dt),
			was = this.facing,
			told = s;
		this.phase = t;
		this.state = s;
		this.spin = E.approachAng(this.spin, 0, dt * 18);
		// the moves (one row each: 18-characters.js) it shows now, and the state it is posed by: what they take out of it is gone
		const own = rowStep(this, "codex", s, dt, !!(s.attack || s.codexPose || s.codexStroke), this.hero.potionT > 0 ? "L" : "");
		s = own.s;
		this.dt = dt / Math.sqrt(s.mass || 1); // (its springs: the heavier, the later every part settles; the engine's section 11m)
		this.x = s.x || 0;
		this.y = s.y || 0;
		this.z = s.z || 0;
		this.facing = s.facing || 0;
		const h = this.hero,
			cf = Math.cos(this.facing),
			sf = Math.sin(this.facing),
			vf = ((s.vx || 0) * cf + (s.vy || 0) * sf) / 90,
			vr = (-(s.vx || 0) * sf + (s.vy || 0) * cf) / 90,
			speed = Math.hypot(vf, vr),
			soft = Math.min(1, dt * 10);
		this.run = approach(this.run || 0, s.run || Math.min(1, speed), dt * 4);
		this.bank = approach(this.bank, (vr * 90) / 110, dt * 4);
		// the glide along its own facing (1 = full speed), how hard it is speeding up, how fast it turns
		this.glide = approach(
			this.glide,
			speed > 0.05 ? clamp(vf, -1.2, 1.2) : s.run || 0,
			dt * 4,
		);
		if (dt > 0) {
			this.push += (clamp((vf - this.vf) / dt, -8, 8) - this.push) * soft;
			this.turn +=
				(clamp(E.angDiff(was, this.facing) / dt, -9, 9) - this.turn) * soft;
		}
		this.vf = vf;
		this.fold = approach(
			this.fold,
			s.dash ? 1 : s.pose === "crouch" || s.pose === "kneel" ? 0.35 : 0,
			dt * (s.dash ? 15 : 9),
		);
		// knocked flat it drops at once and gets up with the action's beats; dying it comes down slowly
		const dead = s.pose === "die",
			lying = dead ? 1 : clamp((s.down || 0) * 1.6, 0, 1);
		this.fall = approach(this.fall, lying, dt * (dead || !lying ? 2.4 : 5));
		const fallen = this.fall * this.fall * (3 - 2 * this.fall);
		const st = s.attack,
			cast =
				s.codexPose || (st ? "quill" : s.pose === "cast" ? "seal" : s.pose);
		this.cast = cast;
		const stroke = st
			? st.phase === "wind"
				? -0.45 * st.u
				: st.phase === "active"
					? Math.sin(st.u * Math.PI)
					: 0.3 * (1 - st.u)
			: s.codexStroke || 0;
		if (stroke < 0 && this.stroke >= 0) this.side = -this.side;
		this.stroke = stroke;
		// a spell's stroke runs 0 to -0.5 through the wind-up, jumps to 1 as it is cast and fades to 0
		const wind = stroke < 0 ? Math.min(1, -stroke * 2) : 0,
			out = stroke > 0 ? Math.min(1, stroke) : 0,
			held = !!s.codexPose && !st && !stroke; // a pose with no stroke is held open (its arrival, the menu)
		this.recoil *= Math.exp(-dt * 10);
		// the hero's moves its rows' names cannot tell (24-moves.js; the BODY CONTRACT): each a weight eased in and out, its pose
		// laid over the rest; an action, a roll or a blow empties them at once (a skill leaves from the hands: D174)
		const lv = this.lv || (this.lv = { sit: 0, doze: 0, swim: 0, hang: 0, swing: 0, reach: 0 }),
			busy = !!(st || s.codexPose || s.codexStroke || s.dash || s.hurt || s.down || s.pose === "cast");
		for (const [k, on, rate] of [
			["sit", s.sit ? 1 : 0, 2.2],
			["doze", s.sit && s.doze ? 1 : 0, 1.2],
			["swim", s.swim ? 1 : 0, 5],
			["hang", s.hang ? 1 : 0, 12],
			["swing", s.swing !== undefined && s.swing !== null ? 1 : 0, 14],
			["reach", s.reach ? 1 : 0, 12],
		])
			lv[k] = approach(lv[k], on, dt * (busy && on < lv[k] ? 30 : rate));
		this.swimPh = (this.swimPh || 0) + dt * (2.4 + 6 * clamp(+s.stroke || 0, 0, 1)); // (the paddling's clock)
		const hover0 = (4 + Math.sin(t * 2.8) * 0.7 + this.run * 1.2 + this.recoil) * (1 - this.fall); // (the hands float on it: without the moves)
		this.hover = hover0 * (1 - 0.85 * lv.sit);

		/* ---- the pose: where each part wants to be ---- */
		const P = {
			L: [4 + Math.sin(t * 1.7), -9, 17 + Math.sin(t * 1.3 + 1) * 0.5], // the hands (without the hover)
			R: [4, 9, 17 + Math.sin(t * 1.5) * 0.5],
			q: [0.7, 0.2, 0.6], // the quill's direction
			palm: [0.9, 0, -0.45], // the left hand's fingers
			gripL: 0.2, // 0 an open hand, 1 closed
			gripR: 1,
			shut: Math.sin(t * 1.4) * 0.03, // the covers: 0 lying open, 1 closed, under 0 bent back
			flare: 0, // wider covers, a wider ring of leaves, a wider halo
			pitch: 0, // the folio tipped forward, turned to its right, leaned to its right
			yaw: 0,
			roll: 0,
			lift: 0,
			mask: [0, 0, 0], // the mask off its place over the folio, and nodding, looking right, tilting
			nod: 0,
			look: 0,
			tilt: 0,
			halo: 0, // the halo's radius, its turning (rad/s) and how far it tips back
			haloSpin: 0.22,
			haloTilt: 0,
			leaf: 0, // the leaves' ring: its radius, its turning (rad/s), its height
			leafSpin: 0.9,
			leafZ: 0,
			quick: 14, // how quickly the hands follow
		};
		if (cast === "quill") {
			// a written stroke: the quill draws back and flicks out along the aim; every other stroke comes from below
			const up = this.side;
			P.R = [
				4 - 6 * wind + 10 * out,
				9 + 2.5 * wind - 5 * out,
				17 + (4.5 * wind - 3 * out) * up + 1.5 * out,
			];
			P.q = [
				0.6 - 0.5 * wind + 0.6 * out,
				0.2 - 0.3 * out,
				0.6 + (0.6 * wind - 0.8 * out) * up,
			];
			P.L = [4 + 3.5 * wind - 3 * out, -9 + 1.5 * wind - 2 * out, 17 - wind + out];
			P.yaw = 0.32 * wind - 0.34 * out;
			P.pitch = -0.08 * wind + 0.17 * out;
			P.nod = 0.14 * out;
			P.look = -0.2 * out;
			P.quick = 30;
		} else if (cast === "seal") {
			// the quill writes a ring in the air ahead, then stabs its centre; the other hand holds the page still
			const a = !st && !stroke ? t * 5 : wind * TAU;
			P.R = codexMix(
				[9, 3.5 + Math.sin(a) * 3.2, 21.5 + Math.cos(a) * 3.2],
				[13, 3, 20.5],
				out,
			);
			P.q = [1, -0.08, 0.12 - 0.3 * out];
			P.L = [7 + 2.5 * out, -7.5, 21.5];
			P.palm = [0.6, 0, 0.8];
			P.gripL = 0;
			P.lift = 0.8 * wind - 0.7 * out;
			P.pitch = -0.06 * wind + 0.12 * out;
			P.nod = 0.1 + 0.12 * out;
			P.look = 0.2;
			P.halo = 1.6 * out;
			P.haloSpin = 0.22 + 2 * wind + 3 * out;
			P.quick = 28;
		} else if (cast === "folio") {
			// the folio closes between the hands, then snaps open past flat and throws its pages
			const open = held ? 0.7 : out;
			P.L = codexMix(codexMix(P.L, [7.5, -3, 18.5], wind), [4, -15, 21], open);
			P.R = codexMix(codexMix(P.R, [7.5, 3, 18.5], wind), [4, 15, 21], open);
			P.q = [0.3, 0.5 * open, 0.9];
			P.palm = [0.5, -0.5 * open, 0.7];
			P.gripL = wind;
			P.shut = 0.92 * wind - 0.3 * open;
			P.flare = 0.55 * open;
			P.pitch = -0.14 * wind + 0.18 * open;
			P.lift = -1 * wind + open;
			P.nod = 0.15 * wind - 0.25 * open;
			P.leaf = -3 * wind + 4 * open;
			P.leafSpin = 0.9 + 5 * open;
			P.quick = 30;
		} else if (cast === "revision") {
			// the hands gather at its heart and the folio half closes on them, then it rises and opens again
			const bloom = held ? 0.6 : out;
			P.L = codexMix(codexMix(P.L, [6.5, -2.6, 18], wind), [3, -9.5, 24], bloom);
			P.R = codexMix(codexMix(P.R, [6.5, 2.6, 18], wind), [3, 9.5, 24], bloom);
			P.q = [0.15, 0.1, 1];
			P.palm = [0.4, 0, 0.9];
			P.gripL = 0.5 * wind;
			P.shut = 0.5 * wind - 0.18 * bloom;
			P.flare = 0.3 * bloom;
			P.lift = -0.6 * wind + 2.6 * bloom;
			P.nod = 0.3 * wind - 0.22 * bloom;
			P.leaf = -4.5 * wind + 3 * bloom;
			P.leafSpin = 0.9 + 6 * wind + 2 * bloom;
			P.halo = -1 * wind + 2 * bloom;
			P.haloSpin = 0.22 + 4 * wind + 2 * bloom;
			P.quick = 20;
		} else if (cast === "orbit") {
			// the hands meet overhead and the leaves wind in tight, then both sweep out and the leaves are flung wide
			const fling = held ? 0.7 : out;
			P.L = codexMix(codexMix(P.L, [2.5, -3.5, 28], wind), [1.5, -13.5, 23.5], fling);
			P.R = codexMix(codexMix(P.R, [2.5, 3.5, 28], wind), [1.5, 13.5, 23.5], fling);
			P.q = [0.15, 0.2 + 0.7 * fling, 1 - 0.6 * fling];
			P.palm = [0.2, -0.6 * fling, 1 - 0.5 * fling];
			P.gripL = 0;
			P.nod = -0.28 * wind - 0.1 * fling;
			P.lift = 0.5 * wind + 1.4 * fling;
			P.flare = 0.3 * fling;
			P.leaf = -5 * wind + 7 * fling;
			P.leafSpin = 0.9 + 7 * wind + 5 * fling;
			P.leafZ = 3 * wind;
			P.quick = 24;
		} else if (cast === "finale") {
			if (held) {
				P.L = [2, -12, 27];
				P.R = [2, 12, 27];
				P.q = [0.15, 0.3, 1];
				P.palm = [0.2, -0.3, 1];
				P.gripL = 0;
				P.flare = 1;
				P.lift = 1.5;
				P.nod = -0.15;
				P.leafSpin = 2.5;
				P.haloSpin = 1.5;
			} else {
				// open hands draw everything in while it rises and opens wide, then they clap the archive shut on it
				const slam = clamp(out * 2.2, 0, 1),
					pull = wind * wind * (3 - 2 * wind);
				P.L = wind
					? codexMix([10, -13.5, 19.5], [3.5, -9.5, 27], pull)
					: codexMix(P.L, [8.5, -1.7, 19], slam);
				P.R = wind
					? codexMix([10, 13.5, 19.5], [3.5, 9.5, 27], pull)
					: codexMix(P.R, [8.5, 1.7, 19], slam);
				P.q = wind ? [0.3, 0.3, 0.9] : [0.25, -0.1, 1];
				P.palm = wind ? [0.5, -0.2, 0.8] : [0.6, 0.5, 0.6];
				P.gripL = slam;
				P.shut = wind ? -0.3 * wind : slam;
				P.flare = wind;
				P.lift = 3.2 * wind - 2.2 * slam;
				P.pitch = -0.1 * wind + 0.22 * slam;
				P.nod = 0.25 * wind + 0.3 * slam;
				P.leaf = wind ? 6 - 9 * wind : -6 * slam;
				P.leafSpin = 0.9 + 9 * wind + 2 * slam;
				P.leafZ = 2 * wind;
				P.halo = 3 * wind - 2.5 * slam;
				P.haloSpin = 0.22 + 6 * wind;
				P.quick = wind ? 16 : 34;
			}
		} else if (cast === "cheer") {
			const b = Math.sin(t * 9);
			P.L = [0, -11, 29 + b * 1.5];
			P.R = [0, 11, 29 - b * 1.5];
			P.q = [0.1, 0.3, 1];
			P.palm = [0.1, -0.3, 1];
			P.gripL = 0;
			P.flare = 1;
			P.lift = 1.5 + Math.abs(b) * 0.8;
			P.nod = -0.3;
			P.leafSpin = 3;
			P.leafZ = 3;
			P.haloSpin = 2;
		} else if (cast === "wave") {
			P.L = [2, -10 + Math.sin(t * 9) * 2.4, 28 + Math.abs(Math.cos(t * 9)) * 0.8];
			P.palm = [0.1, Math.sin(t * 9) * 0.5, 1];
			P.gripL = 0;
			P.tilt = -0.22;
			P.look = -0.3;
			P.roll = -0.06;
			P.quick = 26;
		} else if (cast === "block" || cast === "guard" || s.stance === "guard") {
			// a ward: the folio swings shut in front of it and the mask ducks behind
			P.L = [7, -3.6, 19];
			P.R = [7, 3.6, 19];
			P.q = [0.2, 0.1, 1];
			P.palm = [0.5, 0.6, 0.6];
			P.gripL = 1;
			P.shut = 0.9;
			P.pitch = -0.08;
			P.mask = [-0.5, 0, -2];
			P.nod = 0.15;
			P.leaf = -4;
		} else if (cast === "hips") {
			// waiting in town it reads itself: the mask bends to the pages, which turn more often
			P.nod = 0.42;
			P.mask = [1, 0, -0.5];
			P.R = [3, 9.5, 15.5];
			P.q = [0.15, 0.1, 1];
			P.L = [5.5, -6.5, 16 + Math.sin(t * 1.3) * 0.4];
			P.pitch = -0.06;
		}
		// the moves move the hands and the quill by an offset laid over where their springs carry them, never through the
		// springs: emptied (an action empties the weights at once), the hands are where they would be without the moves,
		// to the last bit, as a skill fired from them needs (D174). First the idle's (own.under), under its glide and its turns
		const base = { L: P.L, R: P.R, q: P.q, lift: P.lift };
		for (const m of own.under) {
			const o = m.P, A = o.add || {}, L = o.L || o.hands, R = o.R || o.hands, AL = A.L || A.hands, AR = A.R || A.hands;
			this._lay(P, m);
			if (A.z) P.lift += A.z * m.w;
			const ride = o.z === undefined ? 4 : this.hover + P.lift * 0.7; // (a row's heights are as it stands at rest, its hover's 4 in them; where it says how high the folio is, they are from its feet)
			if (L) P.L = codexMix(P.L, [L[0], -L[1], L[2] - ride], m.l);
			if (R) P.R = codexMix(P.R, [R[0], R[1], R[2] - ride], m.r);
			if (AL) P.L = E.V3.add(P.L, [AL[0] * m.l, -AL[1] * m.l, AL[2] * m.l]);
			if (AR) P.R = E.V3.add(P.R, E.V3.mul(AR, m.r));
			if (o.quill) P.q = codexMix(P.q, o.quill, m.r);
			if (A.quill) P.q = E.V3.add(P.q, E.V3.mul(A.quill, m.r));
		}
		const mv = { L: E.V3.sub(P.L, base.L), R: E.V3.sub(P.R, base.R), q: E.V3.sub(P.q, base.q), lift: P.lift - base.lift };
		P.L = base.L.slice();
		P.R = base.R.slice();
		P.q = base.q;
		P.lift = base.lift;
		// the glide: it leans into its travel (harder while it gathers speed, back as it brakes) and banks into a strafe
		const g = this.glide;
		P.pitch += clamp(g * 0.2 + this.push * 0.035, -0.35, 0.42);
		P.roll += this.bank * 0.2;
		P.nod += g * 0.12;
		P.mask[0] -= this.push * 0.2;
		if (!cast) {
			P.L[0] -= 3 * Math.max(0, g);
			P.R[0] -= 3 * Math.max(0, g);
			P.L[2] -= Math.abs(g);
			P.R[2] -= Math.abs(g);
			P.q = codexMix(P.q, [0.2, 0.3, 0.95], Math.min(1, Math.abs(g)));
			P.look += Math.sin(t * 0.45) * 0.28 * (1 - this.run); // standing, it looks about
		}
		// a turn: the mask looks into it first, the folio and the hands come round late
		const trail = clamp(this.turn * 0.045, -0.4, 0.4);
		P.yaw -= trail * 0.6;
		P.look += clamp(this.turn * 0.07, -0.55, 0.55);
		if (s.lookAt) {
			// a lookAt (24-moves.js): the mask turns there and tips to it; nothing else moves
			P.look = clamp(P.look * 0.4 + MOV_lookYaw(this, s), -1.3, 1.3);
			P.nod -= MOV_lookPitch(this, s) * 0.8;
		}
		if (s.hurt && !this.wasHurt) {
			this.reel = -this.reel;
			if (this.S.pitch) this.S.pitch[1] -= 4;
		}
		this.wasHurt = !!s.hurt;
		if (s.hurt) {
			// a blow: it reels back, the covers flinch shut, the mask is knocked askew and the leaves scatter
			P.pitch -= 0.3;
			P.shut += 0.3;
			P.mask = [-1.8, this.reel * 1.2, -2];
			P.tilt += 0.4 * this.reel;
			P.nod -= 0.2;
			P.L = [0.5, -11.5, 21.5];
			P.R = [0.5, 11.5, 21];
			P.gripL = 0.6;
			P.leaf += 5;
			P.haloTilt = 0.35;
			P.quick = 30;
		}
		if (s.air && !s.codexPose && !s.dash) {
			// off the ground the covers spread like wings
			P.flare += 0.3;
			P.L = [1, -13, 21.5];
			P.R = [1, 13, 21.5];
			P.pitch -= 0.12;
			P.nod -= 0.15;
			P.leafZ += 2;
		}
		if (h.potionT > 0) {
			// the flask: the left hand lifts it to the mask, which tips back to drink
			const u = clamp(1 - h.potionT / 0.8, 0, 1),
				a = clamp(u / 0.3, 0, 1) * clamp((1 - u) / 0.22, 0, 1),
				tip = a * a * (3 - 2 * a);
			P.L = codexMix([6.5, -4, 21], [5.4, -1.4, 27], tip);
			P.palm = [0.3, 0.3, 1];
			P.gripL = 1;
			P.nod -= 0.38 * tip;
			P.pitch -= 0.08 * tip;
		}
		// the foldstep: the folio claps shut on the hands and the leaves wind in fast
		const fold = this.fold;
		if (fold > 0) {
			P.L = codexMix(P.L, [2.5, -2.5, 15], fold);
			P.R = codexMix(P.R, [2.5, 2.5, 15], fold);
			P.shut = lerp(P.shut, 1, fold);
			P.leaf -= 4 * fold;
			P.leafSpin += 8 * fold;
			P.halo -= 3 * fold;
		}
		const float = hover0 + P.lift * 0.7,
			floatMv = this.hover + (P.lift + mv.lift) * 0.7 - float;
		P.L[2] += float;
		P.R[2] += float;
		mv.L[2] += floatMv;
		mv.R[2] += floatMv;
		if (lv.sit > 0) {
			// sitting: the folio settles open on the floor, tipped back, the gauntlets resting beside it, the leaves low;
			// dozing, the mask slumps and nods and the leaves and the halo all but stop
			const w = lv.sit,
				dz = lv.doze,
				sat = (k, to) => (mv[k] = E.V3.sub(codexMix(E.V3.add(P[k], mv[k]), to, w), P[k]));
			sat("L", [6.5, -10.5, 2.6]);
			sat("R", [6, 10.5, 2.6]);
			sat("q", [0.9, 0.4, 0.05]);
			P.palm = codexMix(P.palm, [0.95, -0.2, -0.05], w);
			P.gripL = lerp(P.gripL, 0.3, w);
			P.pitch -= 0.3 * w;
			P.shut = lerp(P.shut, -0.06, w);
			P.leafZ -= 2 * w;
			P.leafSpin *= 1 - 0.5 * w - 0.45 * dz;
			P.haloSpin *= 1 - 0.85 * dz;
			P.mask = [P.mask[0] + 1.6 * dz, P.mask[1], P.mask[2] - 0.5 * w - 2.4 * dz];
			P.nod += (0.1 + (0.42 + 0.06 * Math.sin(t * 1.3)) * dz) * w;
		}
		if (lv.swim > 0) {
			// deep water (24-moves.js): it skims low over it, nose down, the covers half shut on the pages to keep them dry,
			// the mask held up to see ahead; the gauntlets paddle in turn (reaching out ahead over the water, then drawn back
			// through its surface) and the leaves are drawn out behind
			const w = lv.swim,
				a = this.swimPh,
				reach = (p) => [5 + 6.5 * Math.cos(p), 3.2 + 3.6 * Math.sin(p)],
				[fl, zl] = reach(a),
				[fr, zr] = reach(a + Math.PI),
				sunk = (k, to) => (mv[k] = E.V3.sub(codexMix(E.V3.add(P[k], mv[k]), to, w), P[k]));
			sunk("L", [fl, -9.5, zl]);
			sunk("R", [fr, 9.5, zr]);
			sunk("q", [0.95, 0.25, 0.15]);
			P.palm = codexMix(P.palm, [0.8, 0, -0.6], w);
			P.gripL = lerp(P.gripL, 0.15, w);
			P.pitch = lerp(P.pitch, 0.66 + 0.04 * Math.sin(t * 2.6), w);
			P.roll += 0.08 * Math.sin(a) * w;
			P.shut = lerp(P.shut, 0.42, w);
			P.nod = lerp(P.nod, -0.35, w);
			P.leaf -= 3.5 * w;
			P.leafZ -= 1 * w;
			P.haloTilt = lerp(P.haloTilt, 0.25, w);
		}
		// a keg (24-moves.js: hold, then toss): the gauntlets raised under it, the covers lying flat; low, they hold its
		// sides and the folio dips to it; the heave flings both forward and down (the hands it is drawn at). The grip is laid
		// over where the springs carry the hands (keg: blended in after them, so a flinch never shakes it loose), the quill
		// as the other moves' (an offset), and both weights emptied at once by an action, a roll or a blow once the keg is
		// gone: the springs never see it, and a skill pressed during the heave leaves from where it would without it (D174)
		const keg = { L: null, R: null, w: 0, tL: null, tR: null, tw: 0 };
		if (s.hold && s.hold.length) this.kh = s.hold;
		if (s.toss > 0) this.tossP = +s.toss;
		const kegGo = busy && !(s.hold && s.hold.length);
		this.kegW = approach(this.kegW || 0, s.hold && s.hold.length ? 1 : 0, dt * (s.hold ? 14 : kegGo ? 30 : 9));
		this.tossW = approach(this.tossW || 0, s.toss > 0 ? 1 : 0, dt * (s.toss > 0 ? 20 : kegGo ? 30 : 7));
		if (this.kegW > 0 && this.kh) {
			const w = this.kegW * (1 - fallen),
				kh = this.kh,
				over = clamp((kh[1] / (((h && h.head) || 32) + 4) - 0.55) / 0.2, 0, 1), // (as 24-moves.js MOV_kegAt: over its head from .75 of the lift)
				fx = kh[0],
				uz = kh[1],
				kw = kh[2] + 1;
			keg.L = codexMix([fx, -kw, uz + kh[3] * 0.45], [fx + 0.5, -kw - 0.5, uz + 0.6], over); // (over its head, gripping its foot at each side: seen, not hidden under it)
			keg.R = codexMix([fx, kw, uz + kh[3] * 0.45], [fx + 0.5, kw + 0.5, uz + 0.6], over);
			keg.w = w;
			mv.q = E.V3.sub(codexMix(E.V3.add(P.q, mv.q), [0.2, 0.2, 1], w), P.q);
			P.palm = codexMix(P.palm, [0.1, 0.6, 0.8], w);
			P.gripL = lerp(P.gripL, 0.6, w);
			P.shut = lerp(P.shut, -0.06, w);
			P.flare = lerp(P.flare, 0.1, w);
			P.pitch += (0.35 * (1 - over) - 0.1 * over) * w;
			P.nod -= 0.2 * over * w;
		}
		if (this.tossW > 0) {
			const w = this.tossW * (1 - fallen),
				e = 1 - (1 - (this.tossP || 0)) * (1 - (this.tossP || 0)),
				a = lerp(1.6, -0.45, e),
				top = (((h && h.head) || 32) + 4) - 11;
			keg.tL = [1 + Math.cos(a) * 11, -3.2, top + Math.sin(a) * 11];
			keg.tR = [1 + Math.cos(a) * 11, 3.2, top + Math.sin(a) * 11];
			keg.tw = w;
			P.pitch += 0.38 * Math.sin(Math.min(1, e * 1.15) * Math.PI * 0.5) * w;
		}
		// over the void (24-moves.js: hang, swing, reach): the gauntlets hold the lip, or the rope over its halo, and the folio
		// hangs from them (by a rope, swung under them by its angle), half shut, the mask tipped up to them; laid over the
		// springs as a keg's grip is
		const over = Math.max(lv.hang, lv.swing),
			ropeA = (this.ropeA = s.swing !== undefined && s.swing !== null ? +s.swing : this.ropeA || 0),
			lipZ = (this.lipZ = s.hang ? +s.hangZ || 0 : this.lipZ || 26),
			grab = { L: null, R: null, w: Math.max(over, lv.reach) * (1 - fallen) };
		if (grab.w > 0) {
			const k = over > 0 ? lv.hang / (lv.hang + lv.swing) : 0,
				wide = lerp(3.4, 1.7, Math.min(1, lv.swing)),
				at = (sd) => codexMix([0.4, sd * wide, this.gripZ], [4.4, sd * 6.2, Math.max(12, lipZ + 0.8)], k);
			grab.L = at(-1);
			grab.R = at(1);
			mv.q = E.V3.sub(codexMix(E.V3.add(P.q, mv.q), k > 0.5 ? [0.9, 0.3, 0.3] : [0.15, 0.5, 0.85], grab.w), P.q);
			P.palm = codexMix(P.palm, [0.5, 0, 0.8], grab.w);
			P.gripL = lerp(P.gripL, 0.9, grab.w);
			P.shut = lerp(P.shut, 0.3 + 0.05 * Math.sin(t * 5), over);
			P.flare = lerp(P.flare, 0, over);
			P.nod -= (0.35 + 0.15 * k) * over;
			P.pitch = lerp(P.pitch, lerp(-ropeA, -0.12 + 0.05 * Math.sin(t * 2.1), k), over);
			P.leaf -= 3 * over;
			P.leafZ -= 4 * over;
		}
		if (fallen > 0) {
			// unbound: the folio drops open on its back, the hands and the quill fall beside it, its light stops turning
			P.pitch = lerp(P.pitch, -1.5, fallen);
			P.roll = lerp(P.roll, 0.06 * this.reel, fallen);
			P.yaw = lerp(P.yaw, 0, fallen);
			P.shut = lerp(P.shut, -0.1, fallen);
			P.flare = lerp(P.flare, 0.12, fallen);
			P.L = codexMix(P.L, [7.5, -10.5, 1.3], fallen);
			P.R = codexMix(P.R, [1.5, 12, 1.3], fallen);
			P.q = codexMix(P.q, [0.9, 0.42, 0.02], fallen);
			P.palm = codexMix(P.palm, [0.95, -0.2, -0.05], fallen);
			P.gripL = lerp(P.gripL, 0.35, fallen);
			P.gripR = lerp(P.gripR, 0.35, fallen);
			P.nod = lerp(P.nod, -1.2, fallen);
			P.look = lerp(P.look, 0.8 * this.reel, fallen);
			P.tilt = lerp(P.tilt, 0.5 * this.reel, fallen);
			P.halo = lerp(P.halo, 0.5, fallen);
			P.haloTilt = lerp(P.haloTilt, -1.5, fallen);
			P.haloSpin *= 1 - fallen;
			P.leafSpin *= 1 - fallen;
		}

		const ground = 4.2; // the folio's centre when it lies on its back
		let rest = 16 + this.hover + (P.lift + mv.lift);
		for (const m of own.under) if (m.P.z !== undefined) rest = lerp(rest, m.P.z, m.w); // (an idle's row that says how high)
		let high = lerp(lerp(lerp(lerp(lerp(rest, 8.6, lv.sit), 9.6 + 0.6 * Math.sin(t * 2.2), lv.swim), 14 + 0.4 * Math.sin(t * 2.1), lv.hang), this.gripZ - 18 * Math.cos(ropeA), lv.swing), ground, fallen),
			ahead = (18 * Math.sin(ropeA) * lv.swing + 0.6 * lv.hang) * (1 - fallen), // (swung under its hands)
			aside = 0,
			heels = 0,
			shake = 0,
			shakeL = 0, // (its hands tremble as far as the row has them: a blow's do not)
			shakeR = 0,
			quick = 1,
			bound = 0; // (how fast the mask is to the folio: it does not trail behind a blow that both come down in)
		this.shed = fallen > 0.6 ? 1 : 0;
		this.dark = 0;
		// the rest of its moves' rows (own.over), over all it does: the folio, the mask, the halo and the leaves are sprung to
		// where a row has them, its hands and its quill are laid over their springs (below). Of the idle's, what is not laid above
		for (const m of own.under.concat(own.over)) {
			const over = m.M.rank > 0, o = m.P, w = over ? m.w : m.w * (1 - fallen), A = o.add || {}, k = (v, n) => (o[n] === undefined ? v : lerp(v, o[n], w)) + (A[n] || 0) * w;
			if (over) {
				this._lay(P, m);
				high = k(high, "z");
			}
			if (o.at) { ahead = lerp(ahead, o.at[0], w); aside = lerp(aside, o.at[1], w); }
			if (A.at) { ahead += A.at[0] * w; aside += A.at[1] * w; }
			this.shed = k(this.shed, "shed");
			this.dark = k(this.dark, "dark");
			bound = k(bound, "bound");
			heels += E.angDiff(0, (o.over || 0) + (A.over || 0)) * w; // (the short way to where a whole number of turns has it: a tumble that ends upright does not unwind)
			shake = k(shake, "shake");
			shakeL = lerp(shakeL, shake, m.l);
			shakeR = lerp(shakeR, shake, m.r);
			quick = Math.max(quick, 1 + ((o.quick || 1) - 1 + (A.quick || 0)) * w);
		}

		// At the end of a complete turn about the last bar the angle on the way out says the same pitch a whole turn less.
		// Keep the spring's speed through the join, without sending the folio round again while the hands let go.
		if (s.wayBar && this.S.pitch) this.S.pitch[0] = P.pitch + E.angDiff(P.pitch, this.S.pitch[0]);
		/* ---- carry every part toward its pose ---- */
		const down = fallen > 0.02,
			snap = out > 0 ? 0.6 : 0.85; // a release overshoots a little; the rest settles without a wobble
		const B = (this.B = {
			pitch: this.spring("pitch", P.pitch, 11 * quick, 0.55),
			roll: this.spring("roll", P.roll, 11 * quick, 0.6),
			yaw: this.spring("yaw", P.yaw, 13 * quick, 0.6),
			shut: this.spring("shut", P.shut, 24, 0.5),
			f: this.spring("bf", ahead, 20, 0.8),
			r: this.spring("br", aside, 20, 0.8),
			z: 0,
		});
		this.flare = Math.max(-0.2, this.spring("flare", P.flare, 16, 0.6));
		B.z = this.spring("z", high, 14 * quick, down ? 0.4 : 0.75);
		if (B.z < ground) {
			// it lands with a bounce
			this.S.z[0] = B.z = ground;
			this.S.z[1] = Math.abs(this.S.z[1]) * 0.45;
		}
		let handL = E.V3.add(this.spring3("L", codexTurn(P.L, -trail, 0, 0), down ? 10 : P.quick, snap), codexTurn(mv.L, -trail, 0, 0)),
			handR = E.V3.add(this.spring3("R", codexTurn(P.R, -trail, 0, 0), down ? 10 : P.quick, snap), codexTurn(mv.R, -trail, 0, 0));
		if (keg.w > 0) { handL = codexMix(handL, codexTurn(keg.L, -trail, 0, 0), keg.w); handR = codexMix(handR, codexTurn(keg.R, -trail, 0, 0), keg.w); }   // (a keg's grip, then its heave: over the springs)
		if (keg.tw > 0) { handL = codexMix(handL, codexTurn(keg.tL, -trail, 0, 0), keg.tw); handR = codexMix(handR, codexTurn(keg.tR, -trail, 0, 0), keg.tw); }
		if (grab.w > 0) { handL = codexMix(handL, codexTurn(grab.L, -trail, 0, 0), grab.w); handR = codexMix(handR, codexTurn(grab.R, -trail, 0, 0), grab.w); }   // (the lip, or the rope)
		let lowL = 0, lowR = 0; // (how far under its feet a row's hand may go: onto the wall it goes over)
		for (const m of own.over) {   // (a row's: where it says, riding on the hover as the folio does, but where it says how high that is)
			const o = m.P, A = o.add || {}, ride = o.z === undefined ? this.hover - 4 : 0, to = (h, sd) => codexTurn([h[0], sd * h[1], h[2] + ride], -trail, 0, 0), more = (h, sd, w) => [h[0] * w, sd * h[1] * w, h[2] * w];
			if (o.L || o.hands) { handL = codexMix(handL, to(o.L || o.hands, -1), m.l); lowL = lerp(lowL, Math.max(0, this.z), m.l); }
			if (o.R || o.hands) { handR = codexMix(handR, to(o.R || o.hands, 1), m.r); lowR = lerp(lowR, Math.max(0, this.z), m.r); }
			if (A.L || A.hands) handL = E.V3.add(handL, more(A.L || A.hands, -1, m.l));
			if (A.R || A.hands) handR = E.V3.add(handR, more(A.R || A.hands, 1, m.r));
		}
		this.palm = E.V3.norm(this.spring3("palm", P.palm, 14, 0.8));
		this.gripL = this.spring("gripL", P.gripL, 18, 0.8);
		this.gripR = this.spring("gripR", P.gripR, 18, 0.8);
		// the mask floats over the folio's top edge; fallen, it comes to rest on the floor behind it
		const seat = this._book([1 + P.mask[0], P.mask[1], 13 + P.mask[2]]),
			trails = this.spring3(
				"mask",
				codexMix(seat, [-13, 3.5 * this.reel, 2.7], fallen),
				down ? 9 : 20,
				down ? 0.5 : 0.7,
			),
			mask = bound > 0 ? codexMix(trails, seat, bound * (1 - fallen)) : trails;
		this.maskAt = mask;
		this.M = {
			look: this.spring("look", P.look + B.yaw * 0.5, 12, 0.7),
			nod: this.spring("nod", P.nod + B.pitch * (1 - fallen) * 0.45, 14, 0.6),
			tilt: this.spring("tilt", P.tilt + B.roll * 0.6, 12, 0.5),
		};
		this.headYaw = this.M.look; // (where the mask is turned now: the BODY CONTRACT's headYaw)
		this.haloR = this.spring("halo", 8 + this.flare * 2 + P.halo, 14, 0.5);
		this.haloTilt = this.spring("haloTilt", P.haloTilt, 9, 0.55);
		this.haloA += this.spring("haloSpin", P.haloSpin, 8, 1) * dt;
		this.leafR = this.spring("leaf", 12 + this.flare * 6 + P.leaf, 9, 0.55);
		this.leafA += this.spring("leafSpin", P.leafSpin, 7, 1) * dt;
		this.leafZ = this.spring("leafZ", P.leafZ, 8, 0.7);
		this.leafBack = this.spring("leafBack", g * 3 + 7 * lv.swim, 5, 0.8);
		this.leafDown = this.spring("leafDown", this.shed, 3.2, 1); // the leaves flutter down last
		let quill = E.V3.norm(E.V3.add(this.spring3("q", P.q, down ? 10 : P.quick, 0.7), mv.q));
		for (const m of own.over) {
			const to = m.P.quill, A = m.P.add && m.P.add.quill;
			if (to) quill = E.V3.norm(codexMix(quill, E.V3.norm(to), m.r));
			if (A) quill = E.V3.norm(E.V3.add(quill, E.V3.mul(A, m.r)));
		}
		this.over = heels;
		if (heels || shake > 0) {
			// head over heels, all of it about the folio's middle; and the tremble, each part a little behind the last
			const c = [B.f, B.r, B.z], turn = (p) => E.V3.add(c, codexTurn(E.V3.sub(p, c), 0, heels, 0)), sh = (a) => shake * Math.sin(t * 74 + a);
			handL = turn(handL); handR = turn(handR); this.maskAt = codexMix(turn(mask), mask, fallen); // (come off its seat, it falls to its place on the floor)
			B.pitch += heels; this.M.nod += heels;
			this.palm = codexTurn(this.palm, 0, heels, 0); quill = codexTurn(quill, 0, heels, 0);
			handL[1] += shakeL * Math.sin(t * 74 + 1); handR[1] += shakeR * Math.sin(t * 74 + 2); this.maskAt[1] += sh(0.6); B.r += sh(0);
		}
		this.J = {
			hipC: this._place(this._book([0, 0, -7])),
			shC: this._place(this._book([0, 0, 4])),
			head: this._place(this.maskAt),
			handL: this._place(handL, lowL),
			handR: this._place(handR, lowR),
			bladeDir: quill,
		};
		// standing quiet, a page turns itself now and then
		const quiet = (!cast || cast === "hips") && !s.hurt && !down && fold < 0.1 && !own.over.length;
		this.pageT += dt;
		if (quiet && this.flip < 0 && this.pageT > (cast === "hips" ? 2.6 : 6.4)) {
			this.flip = 0;
			this.pageT = 0;
		}
		if (this.flip >= 0) {
			this.flip += dt / 0.75;
			if (this.flip >= 1 || !quiet) this.flip = -1;
		}
		this._bookmarks(dt, speed);
		this.events = E.eventsOf(this, dt, told); // (what it did in this step: engine section 11l)
	}
	/* the two bookmarks: each link is dragged after the one above it and sinks, so they stream behind a glide,
	 * swing out of a turn and hang still at rest */
	_bookmarks(dt, speed) {
		const link = 2.7,
			cf = Math.cos(this.way),
			sf = Math.sin(this.way);
		for (const i of [0, 1]) {
			const side = i ? 1 : -1,
				w = this.worldOffset(this._place(this._book([-2.6, side * 2, -5.2]))),
				root = [this.x + w[0], this.y + w[1], this.z + w[2]];
			let c = this.rib[i];
			if (
				!c ||
				Math.hypot(root[0] - c[0][0], root[1] - c[0][1], root[2] - c[0][2]) > 40
			)
				c = this.rib[i] = [0, 1, 2, 3, 4].map((n) => [
					root[0],
					root[1],
					root[2] - n * link,
				]);
			c[0] = root;
			for (let n = 1; n < c.length; n++) {
				const p = c[n],
					a = c[n - 1],
					step = Math.min(1, dt * 60),
					sway =
						Math.sin(this.t * (4 + speed * 5) - n * 0.9 + i * 2) *
						(0.2 + Math.min(1, speed) * 0.2) *
						step;
				p[0] -= sf * sway + cf * 0.12 * step; // a slow wave down the silk, and it hangs a little behind
				p[1] += cf * sway - sf * 0.12 * step;
				p[2] -= 34 * dt;
				const dx = p[0] - a[0],
					dy = p[1] - a[1],
					dz = p[2] - a[2],
					k = link / (Math.hypot(dx, dy, dz) || 1);
				p[0] = a[0] + dx * k;
				p[1] = a[1] + dy * k;
				p[2] = Math.max(this.z + 0.6, a[2] + dz * k);
			}
		}
	}
	draw(g, ox, oy, sourceView) {
		// Keep the face readable from a high camera, as the engine does for its other characters.
		const view = E.charView ? E.charView(sourceView) : sourceView;
		this.lastView = view;
		const q = [],
			h = this.hero,
			t = this.t,
			fold = this.fold,
			fall = this.fall,
			B = this.B,
			M = this.M,
			V = E.V3;
		const C = {
			ink: "#181629",
			shade: "#353048",
			paper: "#eee2b9",
			page: "#bdae88",
			text: "#706453",
			light: "#fff5da",
			gold: "#d2a353",
			darkGold: "#765235",
			mint: "#83f4df",
			purple: "#bc9bea",
		};
		const pages = h.manuscript || 0,
			glow = pages >= 3 ? "#ffe08b" : C.mint,
			live = fall > 0.7 || this.dark > 0.6 ? C.darkGold : glow; // its light goes out when it falls
		const weapon = h.gear && h.gear.weapon,
			accent =
				weapon && weapon.el && weapon.el !== "phys"
					? EL(weapon.el).light
					: glow;
		const armor = h.gear && h.gear.chest,
			edging = armor && armor.rarity >= 2 ? "#f2cd79" : C.gold;
		const project = (p) => {
			const w = this.worldOffset(p),
				a = view.p(...w);
			return [ox + a[0], oy + a[1]];
		};
		const depth = (p) => view.depth(...this.worldOffset(p));
		// a flat piece. on(ps, turn) then draws what is printed on it: ps are its corners on screen, turn says
		// which of its sides the camera sees (the sign of its winding there)
		const face = (pts, color, edge = C.ink, on = null) => {
			const d = pts.reduce((n, p) => n + depth(p), 0) / pts.length;
			q.push({
				d,
				draw() {
					const ps = pts.map(project);
					px.poly(g, ps, color);
					if (edge)
						for (let i = 0; i < ps.length; i++)
							px.line(g, ...ps[i], ...ps[(i + 1) % ps.length], edge);
					if (on) {
						let turn = 0;
						for (let i = 0; i < ps.length; i++) {
							const a = ps[i],
								b = ps[(i + 1) % ps.length];
							turn += a[0] * b[1] - b[0] * a[1];
						}
						on(ps, Math.sign(turn));
					}
				},
			});
		};
		const line = (a, b, color, width = 1, bias = 0.05) =>
			q.push({
				d: (depth(a) + depth(b)) / 2 + bias,
				draw() {
					px.line(g, ...project(a), ...project(b), color, width);
				},
			});
		const gem = (at, radius, color, tall = radius, put = (p) => p) => {
			const [f, r, z] = at,
				top = put([f, r, z + tall]),
				bottom = put([f, r, z - tall]);
			const ring = [
				[f + radius, r, z],
				[f, r + radius, z],
				[f - radius, r, z],
				[f, r - radius, z],
			].map(put);
			ring.forEach((p, i) => {
				face([top, p, ring[(i + 1) % 4]], i % 2 ? color : E.shade(color, 0.2));
				face([bottom, ring[(i + 1) % 4], p], E.shade(color, -0.25));
			});
		};
		// a point on a four-cornered piece already on screen: u along its first edge, v down from it
		const spot = (ps, u, v) => {
			const ax = ps[0][0] + (ps[1][0] - ps[0][0]) * u,
				ay = ps[0][1] + (ps[1][1] - ps[0][1]) * u,
				bx = ps[3][0] + (ps[2][0] - ps[3][0]) * u,
				by = ps[3][1] + (ps[2][1] - ps[3][1]) * u;
			return [ax + (bx - ax) * v, ay + (by - ay) * v];
		};
		const mark = (ps, u0, v0, u1, v1, color) =>
			px.line(g, ...spot(ps, u0, v0), ...spot(ps, u1, v1), color);
		const book = (f, r, z) => this._place(this._book([f, r, z]));

		// Two ribbons of bookmark silk, each a chain dragged behind the folio, forked at the end with a brass bead.
		const cf = Math.cos(this.way),
			sf = Math.sin(this.way),
			size = this.o.size;
		this.rib.forEach((chain, i) => {
			const pts = chain.map((p) => {
				const dx = p[0] - this.x,
					dy = p[1] - this.y;
				return this._place(this._quaked([
					(dx * cf + dy * sf) / size,
					(-dx * sf + dy * cf) / size,
					(p[2] - this.z) / size,
				]));
			});
			const silk = i ? C.mint : C.purple,
				hem = E.shade(silk, -0.4); // (a ribbon seen edge-on is all hem: it keeps its color)
			let wide = null;
			for (let n = 0; n < pts.length - 1; n++) {
				const a = pts[n],
					b = pts[n + 1],
					d = V.norm(V.sub(b, a)),
					up = d[2] * d[2],
					// across the ribbon: square to its run, and to forward where it hangs, to up where it streams
					across = V.norm([
						d[1] * (1 - up),
						d[2] * up - d[0] * (1 - up),
						-d[1] * up,
					]);
				if (!wide || V.dot(wide, across) < 0) across.forEach((v, k) => (across[k] = wide ? -v : v));
				wide = across;
				const wa = 1 - n * 0.1,
					wb = 0.9 - n * 0.1,
					aL = V.add(a, V.mul(across, -wa)),
					aR = V.add(a, V.mul(across, wa)),
					bL = V.add(b, V.mul(across, -wb)),
					bR = V.add(b, V.mul(across, wb));
				if (n < pts.length - 2) face([aL, aR, bR, bL], silk, hem);
				else {
					const notch = codexMix(a, b, 0.4);
					face([aL, a, notch, bL], silk, hem);
					face([a, aR, bR, notch], silk, hem);
					line(bL, V.add(bL, [0, 0, -0.9]), edging);
					line(bR, V.add(bR, [0, 0, -0.9]), edging);
				}
			}
		});

		// The book is the body: a faceted spine bound in brass, two hinged covers, visible stacks of paper.
		const inBook = (p) => book(...p);
		gem([-1, 0, 0], 4.5, C.shade, 8, inBook);
		for (const side of [-1, 1]) {
			line(book(-5.5, 0, 0), book(-1, side * 4.5, 0), edging);
			for (const zz of [-4.5, 4.5])
				line(book(-2.97, 0, zz), book(-1, side * 1.97, zz), C.darkGold);
		}
		line(book(-1, 0, 8), book(-5.5, 0, 0), C.darkGold);
		line(book(-5.5, 0, 0), book(-1, 0, -8), C.darkGold);
		const hinge = B.shut * 1.5, // the covers' angle: 0 lying open, a quarter turn shut
			width = 6.5 + this.flare * 4,
			lit = pages >= 3 && fall < 0.7;
		for (const side of [-1, 1]) {
			const flutter = Math.sin(t * 3 + side) * (0.6 + this.run * 0.5),
				// a point of this side's leaves: d out from the hinge, zz up, off toward the reader
				leafAt = (d, zz, off = 0, a = hinge) =>
					book(
						-2.5 + Math.sin(a) * d + Math.cos(a) * off,
						side * (1 + Math.cos(a) * d - Math.sin(a) * off),
						zz,
					);
			face(
				[
					leafAt(0, 8, 0.5),
					leafAt(width, 6 + flutter, -0.5),
					leafAt(width + 1, -6, -0.5),
					leafAt(1, -7, 1.5),
				],
				C.ink,
				edging,
				(ps, turn) => {
					if (turn * side < 0) return;
					// the outside of a cover: brass corners and a tooled diamond
					mark(ps, 0.78, 0.04, 0.98, 0.2, edging);
					mark(ps, 0.8, 0.98, 0.98, 0.8, edging);
					mark(ps, 0.55, 0.32, 0.72, 0.5, C.gold);
					mark(ps, 0.72, 0.5, 0.55, 0.68, C.gold);
					mark(ps, 0.55, 0.68, 0.38, 0.5, C.darkGold);
					mark(ps, 0.38, 0.5, 0.55, 0.32, C.darkGold);
					px.rect(g, ...spot(ps, 0.55, 0.5), 1, 1, lit ? glow : C.mint);
				},
			);
			for (let leaf = 0; leaf < 3; leaf++) {
				const o = leaf * 0.35,
					a = hinge * (1 - 0.05 * (2 - leaf)),
					far = width - 0.9 + o;
				face(
					[
						leafAt(0.7, 7, 2.8 + o, a),
						leafAt(far, 5.7 + flutter, 1.5 + o, a),
						leafAt(far, -5 + leaf * 0.5, 1.5 + o, a),
						leafAt(0.7, -5.5, 2.8 + o, a),
					],
					leaf === 2 ? C.paper : C.page,
					null,
					leaf === 2 && hinge < 1
						? (ps, turn) => {
								if (turn * side > 0) return;
								// the written side: five lines, an illuminated initial on the left page, a seal on the right
								const ink = lit ? "#b98a3c" : C.text;
								for (let row = 0; row < 5; row++) {
									const v = 0.26 + row * 0.13;
									mark(ps, row || side > 0 ? 0.12 : 0.32, v, 0.86 - (row % 2) * 0.14, v, ink);
								}
								if (side < 0) px.rect(g, ...spot(ps, 0.2, 0.25), 2, 2, C.purple);
								else px.rect(g, ...spot(ps, 0.74, 0.9), 2, 1, lit ? glow : C.mint);
								mark(ps, 1, 0.02, 1, 0.98, edging); // the gilded fore-edge
							}
						: null,
				);
			}
		}
		if (this.flip >= 0 && B.shut < 0.35 && fold < 0.3) {
			// the page that turns itself: from the right-hand stack over to the left
			const u = this.flip * this.flip * (3 - 2 * this.flip),
				a = lerp(hinge, Math.PI - hinge, u),
				far = width - 0.4,
				at = (d, zz) =>
					book(0.7 + Math.sin(a) * d, 1 + Math.cos(a) * d, zz);
			face([at(0.7, 7), at(far, 5.7), at(far, -4.5), at(0.7, -5.5)], C.light, C.page);
		}
		const heart = 1 - 0.55 * clamp(B.shut, 0, 1);
		gem([3.3, 0, 2], 2.3 * heart, live, 3.4 * heart, inBook);
		for (const side of [-1, 1])
			line(book(3.3, side * 2.3 * heart, 2), book(1.4, side * 3.3 * heart, 2), edging);

		// A mechanical halo behind the detached mask: twelve arcs with gaps that show its turning, a tick at
		// each quarter and one bead riding the rim.
		const head = this._quaked(this.maskAt),
			turned = (p, k) => codexTurn(p, M.look * k, M.nod * k, M.tilt * k),
			masked = (f, r, z) => this._place(V.add(head, turned([f, r, z], 1))),
			rim = (a, R) =>
				this._place(
					V.add(
						head,
						V.add(
							turned([-3, 0, 0], 1),
							codexTurn(
								[0, Math.cos(a) * R, Math.sin(a) * R],
								M.look * 0.6,
								this.haloTilt + (M.nod - this.over) * 0.3 + this.over,
								M.tilt * 0.6,
							),
						),
					),
				);
		for (let i = 0; i < 12; i++) {
			const a = (i / 12) * TAU + this.haloA,
				R = this.haloR;
			line(rim(a, R), rim(a + 0.32, R), i % 3 ? C.gold : live);
			if (i % 3 === 0) line(rim(a + 0.16, R), rim(a + 0.16, R + 1.7), C.gold);
		}
		const bead = rim(-this.haloA * 2.3 + 1, this.haloR);
		line(bead, V.add(bead, [0, 0, 0.9]), live, 2, 0.2);
		// Porcelain face, split into asymmetrical folds. Eye slits are geometry on its forward plane.
		face([masked(2, -4, 4), masked(4.5, 0, 5), masked(5, 0, -5), masked(2.5, -3, -2)], C.light);
		face([masked(4.5, 0, 5), masked(2, 4, 3), masked(2.5, 3, -2), masked(5, 0, -5)], "#c7bd9b");
		face([masked(-1, -3.5, 3), masked(2, -4, 4), masked(2.5, -3, -2), masked(0, 0, -4)], C.shade);
		face([masked(2, 4, 3), masked(-1, 3.5, 3), masked(0, 0, -4), masked(2.5, 3, -2)], C.ink);
		const gaze = this.way + M.look;
		if (fall > 0.5 || Math.cos(gaze) * view.fx + Math.sin(gaze) * view.fy > 0) {
			const wide = Math.max(1, Math.round(view.scale * 0.4));
			for (const side of [-1, 1]) {
				const a = masked(3.8, side * 3, 0.8),
					b = masked(5.2, side * 0.7, 0);
				line(a, b, C.ink, wide + 2, 2);
				if (fall < 0.7 && !(this.lv && this.lv.doze > 0.6) && !(this.dark > 0.6)) line(a, b, glow, wide, 2.1); // (dozing, its eyes go dark)
			}
			line(masked(5.1, 0, -1.3), masked(5.1, 0, -3.3), C.darkGold, 1, 2);
			// a seam mended in gold over the left eye, a lilac mark under the right
			line(masked(4.4, -0.4, 4.4), masked(3, -3.1, 2.6), C.gold, 1, 2);
			line(masked(4.3, 2, -0.9), masked(4.1, 2.5, -2.5), C.purple, 1, 2);
		}
		gem([3.6, 0, 6.3], 0.9, edging, 1.5, (p) => masked(...p));
		for (const side of [-1, 1])
			// the ties of the mask trail behind it
			line(
				masked(-0.6, side * 0.9, 0.5),
				masked(
					-2.8 - this.run * 2,
					side * (1.7 + Math.sin(t * 3.3 + side) * 0.4) - this.turn * 0.25,
					-3.6,
				),
				side < 0 ? C.purple : C.mint,
			);

		// Detached gauntlets articulate independently; no elbows or human arm swing. A brass cuff, three
		// fingers and a thumb that close with the grip.
		for (const side of ["L", "R"]) {
			const p = this.J["hand" + side],
				sgn = side === "L" ? -1 : 1,
				grip = clamp(side === "L" ? this.gripL : this.gripR, 0, 1),
				along = side === "L" ? this.palm : V.norm(V.add(this.J.bladeDir, [0.4, 0, -0.3])),
				flat = V.norm([-along[1], along[0], 0.001]), // across the knuckles
				curl = V.norm([along[0] * along[2], along[1] * along[2], -(1 - along[2] * along[2]) - 0.001]),
				reach = 3.6 - 1.5 * grip;
			gem(p, 1.6, C.light, 2.6);
			for (let finger = -1; finger <= 1; finger++)
				line(
					V.add(p, V.add(V.mul(along, 1), V.mul(flat, finger * 0.75))),
					V.add(
						p,
						V.add(
							V.add(V.mul(along, reach), V.mul(flat, finger * (1 - 0.4 * grip))),
							V.mul(curl, 0.6 + 1.6 * grip),
						),
					),
					C.gold,
				);
			line(
				V.add(p, V.mul(flat, -sgn * 1.1)),
				V.add(p, V.add(V.mul(along, 1.8 - grip), V.mul(flat, -sgn * (2.1 - grip)))),
				C.gold,
			);
			const wrist = V.add(p, V.mul(along, -1.9));
			line(V.add(wrist, V.mul(flat, -1.2)), V.add(wrist, V.mul(flat, 1.2)), edging, 2, 0.1);
		}
		if (this.o.weapon && !(h.act && h.act.TRN) && !(this.state.fallen || this.state.raiseFriend || this.state.takeHand || this.state.palmHigh)) {
			// The quill: a brass shaft lit along its length, a split feather behind the hand, a dark nib.
			const a = this.J.handR,
				dir = this.J.bladeDir,
				on = (n) => V.add(a, V.mul(dir, n)),
				b = on(13),
				back = on(-6),
				lean = V.norm([-dir[0] * dir[2] - 0.2, 0.75 - dir[1] * dir[2], 1 - dir[2] * dir[2] + 0.2]),
				vane = (n, out) => V.add(on(n), V.mul(lean, out));
			line(back, b, C.gold, 2);
			line(a, b, accent);
			line(on(10.8), b, C.darkGold, 2, 0.08);
			face([on(-1.2), vane(-3, 3.6), vane(-7.6, 2.8), back], C.light, C.darkGold);
			face([on(-1.6), vane(-3.2, -1.6), vane(-7, -1.3), back], C.page, C.darkGold);
			line(on(-4.4), vane(-5.2, 3), C.darkGold, 1, 0.12);
			gem(b, 0.9, accent, 1.6);
		}
		// Three manuscript leaves orbit the silhouette, turning as they go, and fill with ink as the passive
		// charges. Unbound, they flutter down and lie where they land.
		for (let i = 0; i < 3; i++) {
			const a = this.leafA + (i * TAU) / 3,
				R = this.leafR,
				down = this.leafDown,
				sway = Math.sin(t * 5 + i * 2) * down * (1 - down) * 5,
				at = this._place(this._quaked([
					Math.cos(a) * R - this.leafBack + sway,
					Math.sin(a) * R * (1 - Math.abs(this.leafBack) * 0.04),
					lerp(B.z + 1 + this.leafZ + Math.sin(a * 1.5 + i) * 3, 0.9 + i * 0.15, down),
				])),
				roll = Math.sin(t * 2.3 + i * 2.1) * 0.7 * (1 - down) + (Math.PI / 2) * down,
				// each leaf lies along the ring's radius, so it shows its face where it passes beside the folio
				wide = [Math.cos(a) * 1.8, Math.sin(a) * 1.8, 0],
				tall = [
					-Math.sin(a) * Math.sin(roll) * 2.4,
					Math.cos(a) * Math.sin(roll) * 2.4,
					Math.cos(roll) * 2.4,
				],
				inked = i < pages,
				corner = (u, v) =>
					this._place(V.add(at, V.add(V.mul(wide, u), V.mul(tall, v))));
			face(
				[corner(-1, 1), corner(1, 1), corner(1, -1), corner(-1, -1)],
				inked ? "#ffe5a0" : C.paper,
				C.darkGold,
				(ps) => {
					const ink = inked ? "#a06535" : C.shade;
					mark(ps, 0.22, 0.3, 0.8, 0.3, ink);
					mark(ps, 0.22, 0.58, 0.62, 0.58, ink);
				},
			);
		}
		if (h.potionT > 0) {
			const p = V.add(this.J.handL, V.mul(this.palm, 2.2));
			gem(p, 2, "#f5779d", 3);
			line(V.add(p, [0, 0, 3]), V.add(p, [0, 0, 4.2]), C.gold, 2);
		}
		q.sort((a, b) => a.d - b.d);
		for (const part of q) part.draw();
		if (fold > 0.2) {
			// the foldstep's sigil: two rings of dashes turning against each other round the bundle
			const center = project([0, 0, 12]),
				radius = (5 + fold * 5) * (view.zoom || 1);
			for (let i = 0; i < 6; i++)
				for (const ring of [1, -0.6]) {
					const a = t * 9 * ring + (i * TAU) / 6,
						b = a + 0.7,
						R = radius * Math.abs(ring);
					px.line(
						g,
						center[0] + Math.cos(a) * R,
						center[1] + Math.sin(a) * R * 0.45,
						center[0] + Math.cos(b) * R,
						center[1] + Math.sin(b) * R * 0.45,
						ring > 0 ? glow : C.purple,
					);
				}
		}
	}
	drawSmear(r) {
		const s = this.state;
		if (!s.codexPose && !(s.attack && s.attack.phase === "active")) {
			this.trail.length = 0;
			return;
		}
		if (viewOnce(r, this)) { // (a point a frame, not one a split's view)
			const p = this.tip();
			if (
				this.trail.length &&
				Math.hypot(p[0] - this.trail[0][0], p[1] - this.trail[0][1]) > 40
			)
				this.trail.length = 0;
			this.trail.unshift(p);
			// the seal's ring stays written in the air until the quill stabs it
			this.trail.length = Math.min(this.cast === "seal" ? 16 : 7, this.trail.length);
		}
		for (let i = 1; i < this.trail.length; i++) {
			const a = this.trail[i - 1],
				b = this.trail[i];
			r.queue(
				a[0],
				a[1],
				a[2],
				(g) => {
					px.line(
						g,
						...r.w(...a),
						...r.w(...b),
						i < 3 ? "#f9f1c9" : "#83d7cf",
						i < 2 ? 2 : 1,
					);
				},
				{ emissive: true },
			);
		}
	}
	drawPortrait(g, x, y, size = 40) {
		const v = new E.View("portrait", "Codex" /* not words */, 0, 15, size / 27);
		this.draw(g, x + size / 2, y + size * 1.2, v);
	}
}

/* Codex as a playable character (18-characters.js): everything the game does differently for it is here. Its words
 * are lines (21-codex.lines.json: character.codex.*, codex.*; its spells' are 29-codex-skills.lines.json's) */
def("characters", "codex", {
	name: TX("character.codex.name"),
	title: TX("character.codex.title"),
	color: "#9cebdd",
	desc: TX("character.codex.desc"),
	style: TX("character.codex.style"),
	skills: ["cx_quill", "cx_seal", "cx_folio", "cx_revision", "cx_orbit", "cx_finale"],
	speed: 90,
	acceleration: 620,
	mass: 2, // (what its acceleration and its dodge say beside the Wanderer's: 2.6 and 1.4)
	moves: ["ledge", "climbUp", "hopDown", "vault", "roll", "getUp", "takedown", "grab", "setDown", "swim", "swimUnder", "rails", "swing", "glide", "bonk", "guard", "kneel"], // (what it has a pose or a stand-in for)
	dodgeTime: 0.32,
	dodgeSpeed: 245,
	head: 32,
	finishes: 95, // (a foe felled at the usual reach of the quill is close enough to gather into its pages)
	aloft: 43, // (over its mask, under the top of its halo)
	r: 5,
	stats(h, add) {
		add("ember", 25);
		add("emberRegen", 2);
		add("castSpeed", 10);
	},
	init(h) {
		h.manuscript = 0; // Quillshot's pages (29-codex-skills.js); three illuminate the next signature spell
	},
	kit(h) {   // its starting gear's names are lines, kept by id (nameId: the save keeps the id, the name shows in the language of the moment)
		h.gear.weapon = makeItem({ base: "staff", rarity: 0, ilvl: 1, R: RNG("codex-quill") });
		h.gear.weapon.nameId = "character.codex.kit.weapon";
		h.gear.weapon.el = "storm";
		h.gear.chest.nameId = "character.codex.kit.chest";
		h.gear.chest.look.colors.cloth = "#30263f";
		h.gear.cloak.nameId = "character.codex.kit.cloak";
		h.gear.cloak.look.colors = { cape: "#eee2b9", capeIn: "#83d7cf" };
	},
	rig: (h) => new CodexRig(h),
	ghostFields: ["manuscript"], // its pages glow on its ghost in a 52in1 ghost race too (98-hub.js)
	ownLayers: true, // the rig folds for the dodge, lifts the flask and sags when wounded on its own
	dropIn(h, from) {
		// it glides down folded and opens into its orbit with a burst of pages
		return startAction(h, {
			name: "dropin",
			cancel: false,
			moveK: 0,
			rig: { dash: true },
			update(dt) {
				this.t += dt;
				const u = Math.min(1, this.t / 0.9);
				this.z = from * Math.pow(1 - u, 3);
				this.rig = { dash: u < 0.55, codexPose: u > 0.55 ? "orbit" : null };
				if (u === 1 && !this.landed) {
					this.landed = true;
					cxBurst(h.x, h.y, 24, "#83f4df", 0.6);
					sfx("cx_fold", { pitch: 1.4, vol: 0.45 });
				}
				return this.t < 1.15;
			},
		});
	},
	titlePose(t) {
		// two seals written and stamped, a foldstep, a glide, then one slow Last Word: its strokes as a cast runs them
		const ct = t % 12,
			cast = (u, wind) =>
				u < wind ? (-u / wind) * 0.5 : Math.max(0, 1 - (u - wind) / (1 - wind));
		return {
			codexPose: ct > 3 && ct < 5 ? "seal" : ct > 9 ? "finale" : null,
			codexStroke: ct > 9 ? cast((ct - 9) / 3, 0.6) : cast((ct - 3) % 1, 0.6),
			dash: ct > 6 && ct < 6.35,
			run: ct > 7 && ct < 9 ? 0.6 : 0,
		};
	},
	preview(h, part) {
		h.manuscript = part === 3 ? 3 : 0;
		return { codexPose: part === 3 ? "finale" : null };
	},
	titleZoom: [0.85, 1.4],
	dollHeight: 43,
	menuNotes() { const Q = REG.skills.cx_quill; return [TX("character.codex.menu_notes_1", { quillshot: Q ? Q.name : "" }), TX("character.codex.menu_notes_2")]; },
});
