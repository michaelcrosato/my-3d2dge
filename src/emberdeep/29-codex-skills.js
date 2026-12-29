/* Codex's six written spells. They share damage, loot, ranks, runes and status rules with the game. Their words are lines
 * (29-codex-skills.lines.json: skill.cx_<spell>.*, and codex_skills.* for the manuscript's and Revision's own; DESIGN.md, Words) */
const CX = {
	mint: "#83f4df",
	paper: "#fff0c9",
	gold: "#ffd782",
	ink: "#625092",
	purple: "#bc9bea",
};
A.define("cx_write", [
	{
		wave: "noise",
		freq: 4200,
		to: 1500,
		dur: 0.07,
		vol: 0.12,
		filter: "highpass",
	},
	{ wave: "triangle", freq: 880, to: 1320, dur: 0.13, vol: 0.13 },
]);
A.define("cx_fold", [
	{
		wave: "noise",
		freq: 900,
		to: 3800,
		dur: 0.19,
		vol: 0.13,
		filter: "bandpass",
	},
	{ wave: "sine", freq: 440, to: 220, dur: 0.25, vol: 0.2 },
]);
A.define("cx_seal", [
	{
		wave: "triangle",
		freq: 660,
		arp: [0, 7, 12],
		step: 0.05,
		dur: 0.35,
		vol: 0.22,
	},
	{ wave: "sine", freq: 160, to: 80, dur: 0.25, vol: 0.23 },
]);

function cxGlyph(r, x, y, radius, color, turn = 0, alpha = 1) {
	r.groundRing(x, y, radius, color, alpha);
	const points = Array.from({ length: 6 }, (_, i) => {
		const a = turn + (i * TAU) / 6;
		return [x + Math.cos(a) * radius * 0.8, y + Math.sin(a) * radius * 0.8];
	});
	const g = r.tgt;
	px.blend(g, alpha, "normal", () => {
		for (let i = 0; i < 6; i++)
			px.line(
				g,
				...r.w(...points[i], 0.3),
				...r.w(...points[(i + 2) % 6], 0.3),
				color,
			);
	});
}
function cxBurst(x, y, radius, color = CX.mint, dur = 0.6) {
	FX.visual(dur, (r, u) =>
		r.decal(
			() =>
				cxGlyph(
					r,
					x,
					y,
					radius * (0.7 + 0.3 * u),
					color,
					u * 0.5,
					(1 - u) * 0.8,
				),
			{ emissive: true },
		),
	);
}
function cxTarget(h, ctx, reach = 125) {
	const dx = ctx.tx - h.x,
		dy = ctx.ty - h.y,
		d = Math.hypot(dx, dy),
		a = d > 1 ? Math.atan2(dy, dx) : h.aim;
	let x = h.x,
		y = h.y;
	for (let n = 4; n <= Math.min(reach, Math.max(8, d)); n += 4) {
		const nx = h.x + Math.cos(a) * n,
			ny = h.y + Math.sin(a) * n;
		if (ED.L.map.heightAt(nx, ny) > 8) break;
		x = nx;
		y = ny;
	}
	return [x, y];
}
function cxCast(h, ctx, pose, wind, recovery, fire) {
	return {
		name: ctx.id,
		moveK: 0.65,
		face: ctx.aim,
		cancel: true,
		speed: h.castMul,
		rig: { codexPose: pose, codexStroke: 0 },
		update(dt) {
			this.t += dt;
			this.rig.codexStroke =
				this.t < wind
					? (-this.t / wind) * 0.5
					: Math.max(0, 1 - (this.t - wind) / recovery);
			if (!this.fired && this.t >= wind) {
				this.fired = true;
				const empowered = ctx.id !== "cx_quill" && h.manuscript >= 3;
				if (empowered) {
					h.manuscript = 0;
					cxBurst(h.x, h.y, 22, CX.gold);
				}
				fire(empowered ? 1.5 : 1, empowered);
				sfx(pose === "quill" ? "cx_write" : "cx_seal", { vol: 0.6 });
			}
			this.free = this.fired && this.t > wind + recovery * 0.55;
			return this.t < wind + recovery;
		},
	};
}
function cxQuill(h, ctx, a, scale = 1, options = {}) {
	const p = h.rig.hand("R");
	// Aim from the detached hand, rather than firing a parallel ray from beside the target line.
	const angle = Math.atan2(ctx.ty - p[1], ctx.tx - p[0]) + a - ctx.aim;
	return FX.bolt({
		team: "hero",
		src: h,
		x: p[0],
		y: p[1],
		z: 12,
		ang: angle,
		speed: 330,
		life: 0.65,
		r: 3,
		el: "storm",
		pierce: ctx.pierce,
		chain: ctx.chains,
		hit: ctx.hit(scale, { kb: 25, extra: { statusChance: 0.12 } }),
		...options,
		look: {
			trail: false,
			draw(g, x, y, bolt, r) {
				const a0 = r.w(
						bolt.x - Math.cos(bolt.ang) * 10,
						bolt.y - Math.sin(bolt.ang) * 10,
						bolt.z,
					),
					dx = x - a0[0],
					dy = y - a0[1],
					d = Math.hypot(dx, dy) || 1,
					nx = (-dy / d) * 2,
					ny = (dx / d) * 2;
				px.poly(
					g,
					[
						[x, y],
						[x - dx * 0.6 + nx, y - dy * 0.6 + ny],
						a0,
						[x - dx * 0.6 - nx, y - dy * 0.6 - ny],
					],
					CX.paper,
				);
				px.line(g, ...a0, x, y, CX.mint);
			},
		},
	});
}
function cxIcon(kind) {
	return (g, x, y, s) => {
		const p = (a, b) => [x + a * s, y + b * s];
		if (kind === "quill") {
			px.poly(g, [p(3, 13), p(6, 4), p(12, 2), p(11, 9)], CX.paper);
			px.line(g, ...p(3, 13), ...p(11, 4), CX.mint);
		} else if (kind === "seal") {
			ICON.ring(g, x, y, s, CX.mint);
			px.line(g, ...p(4, 11), ...p(8, 4), CX.paper);
			px.line(g, ...p(8, 4), ...p(12, 11), CX.paper);
		} else if (kind === "folio") {
			for (let i = 0; i < 3; i++)
				px.poly(
					g,
					[p(3 + i * 3, 4 - i), p(7 + i * 3, 5), p(9 - i, 13), p(3 - i, 11)],
					i === 1 ? CX.mint : CX.paper,
				);
		} else if (kind === "revision") {
			ICON.arc(g, x, y, s, CX.purple);
			px.line(g, ...p(5, 8), ...p(11, 8), CX.paper, s);
			px.line(g, ...p(8, 5), ...p(8, 11), CX.paper, s);
		} else if (kind === "orbit") {
			ICON.ring(g, x, y, s, CX.gold);
			for (let i = 0; i < 3; i++)
				px.rect(
					g,
					x + (3 + i * 4) * s,
					y + (i === 1 ? 3 : 9) * s,
					3 * s,
					4 * s,
					CX.paper,
				);
		} else {
			px.poly(
				g,
				[p(2, 3), p(8, 5), p(14, 3), p(13, 12), p(8, 14), p(3, 12)],
				CX.paper,
			);
			px.line(g, ...p(8, 5), ...p(8, 14), CX.gold);
			ICON.star(g, x, y - 3 * s, s * 0.7, CX.mint);
		}
	};
}
/** a percentage that may have a half in it (Revision's illuminated heal: 28.5%), in the player's language */
const cxPct = (v) => E.lang.num(v / 100, { style: "percent", maximumFractionDigits: 1, useGrouping: false });
function cxSkill(id, spec) {
	return def("skills", "cx_" + id, {
		character: "codex",
		unlock: 1,
		el: "storm",
		color: "#254f54",
		icon: cxIcon(id),
		...spec,
	});
}

/** the third quill in a row with the stick held (24b-step-and-blade.js; its pose: 24c-step-bodies.js). Toward the foe ("on")
 *  three fly abreast, close together, through whatever stands in the line; away from it ("off") the folio claps open in its
 *  face, a burst of pages, and is blown back out of reach */
function cxThird(h, ctx, way) {
	const on = way === "on",
		[, face, out] = h.STB_how,
		a = Number.isFinite(face) ? face : ctx.aim,
		atk = new E.Attack(on ? STB_LANCE : STB_PARTCUT);
	atk.start();
	h.facing = a;
	return {
		name: "cx_quill",
		atk,
		moveK: 0.15,
		face: a,
		cancel: true,
		speed: h.castMul,
		STB_away: on ? undefined : Number.isFinite(out) ? out : a + Math.PI,
		rig: { attack: atk.state, [on ? "thirdOn" : "thirdOff"]: 0.001 },
		update(dt) {
			const began = atk.update(dt),
				st = atk.state;
			this.t += dt;
			this.rig = { attack: st, [on ? "thirdOn" : "thirdOff"]: on ? STB_u(st, 0.28, 0.58) : STB_u(st, 0.28, 0.6) };
			STB_hop(h, this, dt, 46);
			if (began === "active") {
				const c = Math.cos(a),
					s = Math.sin(a);
				if (on) {
					for (const k of [-3.2, 0, 3.2])
						cxQuill(h, Object.assign({}, ctx, { tx: h.x + c * 160 - s * k, ty: h.y + s * 160 + c * k, aim: a }), a, 0.62, {
							x: h.x + c * (k ? 13 : 18) - s * k,
							y: h.y + s * (k ? 13 : 18) + c * k,
							ang: a,
							speed: 430,
							life: 0.42,
							pierce: 99,
						});
					SKM_streak(h.x, h.y, 14, a, 5, CX.mint);
					sfx("cx_write", { vol: 0.9, pitch: 0.8 });
				} else {
					hitCone("hero", h.x, h.y, a, 42 * ctx.area, 1.2, (u) => {
						const ang = angTo(h, u);
						SKM_impact(u, ang, 1.4, ctx.el, null);
						return ctx.hit(1.6, { kb: 230, extra: { ang, stun: 0.3 } });
					});
					cxBurst(h.x + c * 16, h.y + s * 16, 22, CX.mint, 0.4);
					for (let i = 0; i < 12; i++) {
						const b = a + (Math.random() - 0.5) * 2.2,
							v = 90 + Math.random() * 120;
						P.add({ kind: "bit", x: h.x + c * 8, y: h.y + s * 8, z: 14 + Math.random() * 8, vx: Math.cos(b) * v, vy: Math.sin(b) * v, vz: 20 + Math.random() * 50, g: 120, drag: 3, max: 0.7, size: 1.6, color: i % 3 ? CX.paper : CX.gold });
					}
					game.freeze(0.03);
					shake(2);
					sfx("cx_fold", { vol: 0.9, pitch: 1.2 });
				}
			}
			this.free = !STB_hopping(this) && (!st || (st.phase === "recover" && st.u > 0.3));
			return atk.busy;
		},
	};
}
cxSkill("quill", {
	name: TX("skill.cx_quill.name"),
	kind: "basic",
	third: true,
	tags: ["spell", "proj"],
	cost: 0,
	gen: 9,
	genOnHit: true,
	range: 145,
	desc: () => TX("skill.cx_quill.desc"),
	runes: [
		{
			id: "fork",
			name: TX("skill.cx_quill.rune.fork.name"),
			desc: TX("skill.cx_quill.rune.fork.desc"),
		},
		{
			id: "seek",
			name: TX("skill.cx_quill.rune.seek.name"),
			desc: TX("skill.cx_quill.rune.seek.desc"),
		},
	],
	cast(h, ctx) {
		const own = STB_basic(h, ctx), way = own ? "" : STB_count(h, "cx_quill"); // (at one who lies open to it, out of a sprint, or the third in a row with the stick held: 24b-step-and-blade.js)
		if (own || way) return own || cxThird(h, ctx, way);
		return cxCast(h, ctx, "quill", 0.08, 0.27, () => {
			const n = 1 + ctx.proj + (ctx.rune === "fork" ? 1 : 0);
			for (let i = 0; i < n; i++)
				cxQuill(
					h,
					ctx,
					ctx.aim + (i - (n - 1) / 2) * 0.13,
					ctx.rune === "fork" ? 0.77 : 1.1,
					{
						home: ctx.rune === "seek" ? 3 : 0,
						pierce: ctx.pierce + (ctx.rune === "seek" ? 1 : 0),
					},
				);
		});
	},
});
cxSkill("seal", {
	name: TX("skill.cx_seal.name"),
	kind: "core",
	tags: ["spell", "aoe"],
	el: "frost",
	cost: 18,
	cd: 2.8,
	desc: () => TX("skill.cx_seal.desc"),
	runes: [
		{
			id: "bind",
			name: TX("skill.cx_seal.rune.bind.name"),
			desc: TX("skill.cx_seal.rune.bind.desc"),
		},
		{
			id: "echo",
			name: TX("skill.cx_seal.rune.echo.name"),
			desc: TX("skill.cx_seal.rune.echo.desc"),
		},
	],
	cast(h, ctx) {
		return cxCast(h, ctx, "seal", 0.24, 0.28, (power, lit) => {
			const [x, y] = cxTarget(h, ctx),
				radius = 29 * ctx.area * (lit ? 1.2 : 1),
				col = lit ? CX.gold : CX.mint;
			ctx.commitHit?.();
			const burst = (scale) => {
				FX.nova({
					team: "hero",
					src: h,
					x,
					y,
					r0: 2,
					r1: radius,
					dur: 0.22,
					color: col,
					el: "frost",
					hit: ctx.hit(2.1 * power * scale, {
						kb: 55,
						extra: {
							el: "frost",
							status: "chill",
							statusChance: 1,
							statusPower: 2,
							stun: ctx.rune === "bind" ? 0.6 : 0,
						},
					}),
				});
				cxBurst(x, y, radius, col);
			};
			let fired = false,
				echo = false;
			FX.visual(
				0.9,
				(r, u) =>
					r.decal(
						() => cxGlyph(r, x, y, radius, col, -u, u < 0.4 ? 0.6 : 0.15),
						{ emissive: true },
					),
				(f) => {
					if (!fired && f.t >= 0.28) {
						fired = true;
						burst(1);
					}
					if (!echo && ctx.rune === "echo" && f.t >= 0.65) {
						echo = true;
						burst(0.5);
					}
				},
			);
		});
	},
});
cxSkill("folio", {
	name: TX("skill.cx_folio.name"),
	kind: "core",
	tags: ["spell", "proj"],
	cost: 22,
	cd: 4,
	range: 120,
	el: "phys",
	desc: () => TX("skill.cx_folio.desc"),
	runes: [
		{
			id: "wide",
			name: TX("skill.cx_folio.rune.wide.name"),
			desc: TX("skill.cx_folio.rune.wide.desc"),
		},
		{
			id: "rend",
			name: TX("skill.cx_folio.rune.rend.name"),
			desc: TX("skill.cx_folio.rune.rend.desc"),
		},
	],
	cast(h, ctx) {
		return cxCast(h, ctx, "folio", 0.18, 0.36, (power) => {
			const n = (ctx.rune === "wide" ? 7 : 5) + ctx.proj;
			for (let i = 0; i < n; i++) {
				const a = ctx.aim + (i - (n - 1) / 2) * 0.16;
				const bolt = cxQuill(h, ctx, a, 0.7 * power, {
					pierce: 20 + ctx.pierce,
					life: 1.25,
					speed: 170,
					el: "phys",
					hit: ctx.hit(0.7 * power, {
						kb: 15,
						extra: {
							el: "phys",
							status: ctx.rune === "rend" ? "bleed" : undefined,
							statusChance: ctx.rune === "rend" ? 1 : 0,
						},
					}),
				});
				const update = bolt.update;
				bolt.look.draw = (g, x, y, p, r) => {
					const z = r.view.zoom || 1,
						a = p.t * 9,
						c = Math.cos(a),
						s = Math.sin(a),
						pt = (u, v) => [x + (u * c - v * s) * z, y + (u * s + v * c) * z];
					px.poly(g, [pt(-2, -4), pt(2, -4), pt(2, 4), pt(-2, 4)], CX.paper);
					px.line(g, ...pt(-1, -2), ...pt(1, -2), CX.ink);
					px.line(g, ...pt(-1, 0), ...pt(1, 0), CX.ink);
				};
				bolt.update = (dt) => {
					if (bolt.t > 0.4) {
						if (!bolt.returning) {
							bolt.returning = true;
							bolt.hitSet.clear();
							bolt.hit = { ...bolt.hit, fells: true }; // (coming home they take the legs from under whom they meet: 30-foe-falls.js)
						}
						const a = Math.atan2(h.y - bolt.y, h.x - bolt.x);
						bolt.vx = Math.cos(a) * 220;
						bolt.vy = Math.sin(a) * 220;
						if (Math.hypot(h.x - bolt.x, h.y - bolt.y) < 8) return false;
					}
					return h.alive && update(dt);
				};
			}
		});
	},
});
cxSkill("revision", {
	name: TX("skill.cx_revision.name"),
	kind: "core",
	tags: ["spell"],
	cost: 24,
	cd: 10,
	noAuto: true,
	bot: { heal: 0.65 }, // the autopilot casts it to heal, below 65% life
	desc: (rank = 1) => {
		const heal = 18 + Math.min(5, Math.max(0, rank - 1));
		return TX("skill.cx_revision.desc", { heal: pct(heal), illuminated: cxPct(heal * 1.5) });
	},
	runes: [
		{
			id: "ward",
			name: TX("skill.cx_revision.rune.ward.name"),
			desc: TX("skill.cx_revision.rune.ward.desc"),
		},
		{
			id: "flow",
			name: TX("skill.cx_revision.rune.flow.name"),
			desc: TX("skill.cx_revision.rune.flow.desc"),
		},
	],
	cast(h, ctx) {
		return cxCast(h, ctx, "revision", 0.26, 0.35, (power) => {
			h.hp = Math.min(
				h.maxHp,
				h.hp + h.maxHp * (0.18 + 0.01 * Math.min(5, ctx.rank - 1)) * power,
			);
			for (const id of ["burn", "poison", "bleed", "curse"]) delete h.st[id];
			h.dodges = Math.min(h.maxDodge, h.dodges + 1);
			h.buffs = h.buffs.filter((b) => b.id !== "cx_revision");
			h.buffs.push({
				id: "cx_revision",
				name: TX("codex_skills.buff.revised"),
				t: 4,
				color: CX.mint,
				stats:
					ctx.rune === "ward"
						? { armorPct: 50 }
						: ctx.rune === "flow"
							? { moveSpeed: 20 }
							: {},
			});
			computeStats(h);
			cxBurst(h.x, h.y, 30, CX.mint, 1);
			P.glints(h.x, h.y, 20, 8, CX.paper, 15);
			sfx("heal", { vol: 0.45 });
		});
	},
});
cxSkill("orbit", {
	name: TX("skill.cx_orbit.name"),
	kind: "core",
	tags: ["spell", "aoe"],
	cost: 28,
	cd: 10,
	range: 58,
	desc: () => TX("skill.cx_orbit.desc"),
	runes: [
		{
			id: "reach",
			name: TX("skill.cx_orbit.rune.reach.name"),
			desc: TX("skill.cx_orbit.rune.reach.desc"),
		},
		{
			id: "guard",
			name: TX("skill.cx_orbit.rune.guard.name"),
			desc: TX("skill.cx_orbit.rune.guard.desc"),
		},
	],
	cast(h, ctx) {
		return cxCast(h, ctx, "orbit", 0.3, 0.35, (power) => {
			const dur = ctx.rune === "reach" ? 5 : 4,
				R = (ctx.rune === "reach" ? 44 : 30) * ctx.area;
			if (ctx.rune === "guard") {
				h.buffs = h.buffs.filter((b) => b.id !== "cx_index");
				h.buffs.push({
					id: "cx_index",
					name: TX("skill.cx_orbit.rune.guard.name"), // (the rune's own name)
					color: CX.gold,
					t: dur,
					stats: { resAll: 20 },
				});
				computeStats(h);
			}
			const f = addFx({
				kind: "cx_index",
				t: 0,
				nt: 0,
				update(dt) {
					this.t += dt;
					this.nt -= dt;
					if (this.nt <= 0) {
						this.nt = 0.28;
						for (let i = 0; i < 3; i++) {
							const a = this.t * 3.4 + (i * TAU) / 3;
							hitCircle(
								"hero",
								h.x + Math.cos(a) * R,
								h.y + Math.sin(a) * R,
								10,
								() => ctx.hit(0.65 * power, { kb: 10 }),
							);
						}
					}
					return h.alive && this.t < dur;
				},
				draw(r) {
					for (let i = 0; i < 3; i++) {
						const a = this.t * 3.4 + (i * TAU) / 3,
							x = h.x + Math.cos(a) * R,
							y = h.y + Math.sin(a) * R;
						r.queue(
							x,
							y,
							12,
							(g) => {
								const p = r.w(x, y, 12),
									z = r.view.zoom || 1;
								px.poly(
									g,
									[
										[p[0], p[1] - 5 * z],
										[p[0] + 3 * z, p[1]],
										[p[0], p[1] + 5 * z],
										[p[0] - 3 * z, p[1]],
									],
									CX.paper,
								);
								px.line(g, p[0], p[1] - 3 * z, p[0], p[1] + 3 * z, CX.mint);
							},
							{ emissive: true },
						);
					}
				},
			});
			f.owner = h;
		});
	},
});
cxSkill("finale", {
	name: TX("skill.cx_finale.name"),
	kind: "ultimate",
	tags: ["spell", "aoe"],
	cost: 45,
	cd: 18,
	el: "void",
	desc: () => TX("skill.cx_finale.desc"),
	runes: [
		{
			id: "silence",
			name: TX("skill.cx_finale.rune.silence.name"),
			desc: TX("skill.cx_finale.rune.silence.desc"),
		},
		{
			id: "after",
			name: TX("skill.cx_finale.rune.after.name"),
			desc: TX("skill.cx_finale.rune.after.desc"),
		},
	],
	cast(h, ctx) {
		return cxCast(h, ctx, "finale", 0.55, 0.5, (power, lit) => {
			const [x, y] = cxTarget(h, ctx),
				R = 48 * ctx.area * (lit ? 1.2 : 1);
			ctx.commitHit?.();
			FX.pull({ team: "hero", src: h, x, y, r: R, force: 270, dur: 0.8 });
			let fired = false;
			FX.visual(
				1.35,
				(r, u) => {
					r.decal(
						() =>
							cxGlyph(
								r,
								x,
								y,
								R * (u < 0.6 ? 1 - u * 0.3 : 1),
								u < 0.6 ? CX.purple : CX.gold,
								-u * 2,
								1 - u,
							),
						{ emissive: true },
					);
					r.queue(
						x,
						y,
						22,
						(g) => {
							const [sx, sy] = r.w(x, y, 22 + Math.sin(u * Math.PI) * 10),
								z = (r.view.zoom || 1) * Math.sin(u * Math.PI),
								w = 13 * z;
							px.poly(
								g,
								[
									[sx - w, sy - 7 * z],
									[sx, sy - 3 * z],
									[sx + w, sy - 7 * z],
									[sx + w, sy + 7 * z],
									[sx, sy + 10 * z],
									[sx - w, sy + 7 * z],
								],
								CX.paper,
							);
							px.line(g, sx, sy - 3 * z, sx, sy + 10 * z, CX.gold, 2);
						},
						{ emissive: true },
					);
				},
				(f) => {
					if (!fired && f.t > 0.8) {
						fired = true;
						FX.nova({
							team: "hero",
							src: h,
							x,
							y,
							r0: 2,
							r1: R,
							dur: 0.32,
							el: "void",
							color: CX.gold,
							hit: ctx.hit(5 * power, {
								kb: 130,
								extra: { stun: ctx.rune === "silence" ? 1 : 0, fells: 1.5 }, // (the archive claps shut, and nobody in it stands: 30-foe-falls.js)
							}),
						});
						if (ctx.rune === "after")
							FX.area({
								team: "hero",
								src: h,
								x,
								y,
								r: R * 0.65,
								dur: 2,
								tick: 0.5,
								el: "void",
								hit: ctx.hit(0.55 * power),
							});
						sfx("cx_seal", { pitch: 0.65, vol: 0.9 });
						shake(4);
						game.freeze(0.045);
					}
				},
			);
		});
	},
});
BUS.on("hit", (e) => {
	const h = e.src;
	if (
		!h ||
		!isHero(h) ||
		h.character !== "codex" ||
		e.hit.skill !== "cx_quill" ||
		e.hit.proc ||
		(e.tgt.team !== "foe" && !PTY.vs) // (in versus a rival fills a page as a monster does)
	)
		return;
	cxPage(h);
});
/** h's manuscript gains a page (Quillshot's hits, the folio's finisher: 23a-finishers.js) */
function cxPage(h) {
	const was = h.manuscript || 0;
	h.manuscript = Math.min(3, was + 1);
	if (was < 3 && h.manuscript === 3) {
		sfx("chime", { pitch: 1.4, vol: 0.35 });
		P.text(h.x, h.y, 39, CAPS(TX("codex_skills.illuminated")), CX.gold);
	}
}
BUS.on("dodge", ({ h }) => {
	if (h.character === "codex") {
		sfx("cx_fold", { vol: 0.7 });
		cxBurst(h.x, h.y, 15, CX.purple, 0.4);
	}
});
BUS.on("heroDie", ({ h }) => {
	if (h.character === "codex") h.manuscript = 0;
});
BUS.on("draw", ({ r }) => {
	for (const h of HUD_heroes(r)) cxPagesHud(h, r);
});
function cxPagesHud(h, r) {
	if (!h || h.character !== "codex" || UI.hideHud || ED.mode === "gallery")
		return;
	HUD_pass(r, h, (g, f) => {
		const half = HUD_tight(r), // (half a screen: over the ember orb, where the points' line doesn't reach)
			x = f.W - (half ? 35 : 89),
			y = f.H - (half ? 54 : 45) - UI_up(UI_tf()); // (higher by its word's taller row)
		for (let i = 0; i < 3; i++) {
			const c = i < h.manuscript ? CX.gold : "#40384d";
			px.poly(
				g,
				[
					[x + i * 9, y],
					[x + 4 + i * 9, y - 4],
					[x + 8 + i * 9, y],
					[x + 4 + i * 9, y + 4],
				],
				c,
			);
		}
		const sf = UI_tf({ align: "center" }); // (the normal font on a TV)
		UI_say(g, CAPS(TX("codex_skills.hud.script")), x + 13, y + (sf.font ? 7 : 6), CX.paper, sf);
	});
}
