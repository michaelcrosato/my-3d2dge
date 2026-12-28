# The critics' finds that are still open

Six critics played the hands' first wave on 2026-12-23 (a newcomer, a veteran, two players, by touch, by eye, from the engine room). Fifteen of the forty-two finds remain. One more close-up issue was recorded during #566. Line numbers and
places are of that day: search for the names. Take each with whatever touches the same part; a find that no longer holds is struck here with a word why.

Resolved in #565. The key for a new art now stays over the right icon on each guest's plate until its first use. The `arts-first` suite checks the keyboard and pad labels for two to four players.

## Depth 3's waystone is held by a rare wisp and eight more that hover over the void, where a sword hardly reaches them

*bodies, should*

- **Where:** src/emberdeep/30-monsters-core.js def('ai', 'orb'): it keeps 70 to 110 units off, whatever is under it; everybody's first depth 3 is the same level, in its new islands shape
- **Scenario:** Thareth the Hollow and eight wisps circle the stone's small island over the chasm. Whoever wants the gold name with a sword is shot at for a minute from where he cannot answer; two of the critic's three mashers died there. Whoever runs onto the stone sees none of it. The last release had a rare husk there.
- **Fix:** No balance number and no other pack. A wisp that has hovered over a drop for some seconds while it knows of him drifts in over the floor for its next shot, and out again after it; over floor nothing changes. Done: a hero who has only his sword gets a blow at the rare every few seconds and can bring it down on that island; ed-print is written anew only for depths with a void, with the reason in the commit.
- **Evidence:** build/wave/weigh/wisps.mjs: a minute at their heels, reach 26, the wisps made unkillable: each is over the void for 22 to 40 s, the rare is in reach for 1.3 s in all, four of the nine never (one of the lesser for 18.5 s: the critic's 'never' is too strong). The critic's games: the rare awake 46 to 101 s, 22 to 80 % of its life left in all four.

## On bright floors the burnt dead are milk chocolate, not charred

*bodies, nit*

- **Where:** src/emberdeep/30-foe-falls.js FAL.dark.burnt ['#1c100c', .66]
- **Scenario:** In depths 3, 4 and 13 the light lifts the burnt colour to a mid brown with hardly any drawing left in it, and a fight's burnt dead lie about like logs. The Wanderer burns a good part of all he slays. In the dark depths it is right.
- **Fix:** Darker, colder and more opaque (try '#120e10' at .85), the body's shape still to be read. Done: looked at in depths 3, 4 and 13 and in a dark one, iso and top-down, at real size: charred in all of them.
- **Evidence:** build/wave/eye/pics/key/8-burnt-on-bright-floors.png, looked at; commonest colours at depth 4 #795947 and #8c6356, at depth 6 #423534.

## The key over a kneeling foe is a flicker: his own next blow takes the foe before the key can be read, so hammering E beats reading it

*hands, should*

- **Where:** 23-executions.js, the act 'reeling' (it takes every blow from its first step), EXE_reels; 59-opening.js spares only the first three
- **Scenario:** After the first fight the foe that has just gone to its knees dies of his own next swing, of a burn or of a bolt on its way while its E is showing. Half of all offers last under 0.4 s and about one press in four meets nothing. From depth 5 on most last under a quarter of a second, a full build has about one readable offer a minute, and tapping E four times a second gets more finishers than waiting for the sign. The choice between a tap and a hold is gone.
- **Fix:** Where a hand plays (HND_hand), no blow, burn or bolt reaches a foe in its first half second on its knees, and his aim passes it over (noHit, noTarget); the finisher, his own grab and a thrown body still do. The time is a new knob beside exeWindow (.5 s, 0 as now) with its row in TUNING.md; no old number is touched. The opening's own flags on whom it spares (OPN_t) stay. Done: the median offer lasts over .6 s and fewer than one press in ten meets nothing in depths 1 to 4; a full build has five readable offers a minute and more at depths 8 and 12; ed-print is the same without --write, for bots are not touched; try it with the attack held, clicked eight times a second and by touch.
- **Evidence:** Found by two chairs apart. Newcomer (ekey.py, misfire.py): 436 offers in seven games, median .3 to .5 s in every depth, 213 of 468 ended because the foe died, 47 of 195 presses met nothing. Veteran: full builds 1.0 to 1.5 readable offers a minute; tapping got 16.0, 9.4 and 15.6 finishers a minute against 9.3, 4.0 and 5.6 for reading. His trial of half a second (veteran/lab/grace.mjs, out/grace.txt and grace-b.txt): readable offers 12.0 to 16.0, 13.3 to 20.0, 8.4 to 10.7 a minute at depths 4, 9, 14; full build 2.7 to 5.3 and 2.7 to 17.3.

## Codex has almost no finisher and no throw: whoever kneels for him is out of reach

*hands, should*

- **Where:** 23-executions.js EXE.range.finish (40 for every hero) and exeTarget; the same number is asked in 20-hero.js (the touch assist leaves such a foe alone), 98-net.js netExecute, 23b-throw.js and 34a-holds.js (the host's check of another device's press)
- **Scenario:** Codex fights from 55 to 95 units off. Foes do go to their knees, but the key is given within 40 only, so he hardly ever sees it, and the folio that reads a foe onto its page, one of the best moves made for him, is all but never seen.
- **Fix:** The reach comes from the character's row (a field in 21-codex.js, about 95; left out: 40), documented in 18-characters.js, asked through one function at all five places. The grab glides him there already. The bosses' and the at-rest branches change the same lines of exeTarget: keep it one expression. Done: several readable offers a minute at depths 1 to 12 together with the finding before this one; the other two heroes as now; a press from 90 units off taken by the host in a shared world.
- **Evidence:** Run again by me (veteran/lab/reeldist.mjs codex, 45 s each): depth 4, 13 foes knelt, 6 never within reach, 1.3 of 5.2 s in reach; depth 8, 7 knelt, 5 never; none finished. The critic's trial with 95: out/tried.txt, and with a moment's grace 14.7, 2.7 and 7.1 readable offers a minute. build/wave/veteran/pics/x-codex-far-codex.png, the finisher from 85 units, looks right (looked at).

## Past the opening a Brute never takes hold of anybody and its back is never offered: it is dead before it gets there

*hands, should*

- **Where:** 31-monsters.js def('ai', 'brute') (hugCd 2.2 to 4.2 s before its first reach) and its archetype; 34a-holds.js HLD_open, HLD_dazed. The opening's own giant has the cure (59-opening.js OPN_half, OPN_reels), and that one alone
- **Scenario:** A player has just been taught in depth 2 to climb a giant. Wherever he meets the next, it lives 1.2 to 2.9 s after his first blow: it never reaches for him, never charges a wall, goes to its knees or dies, and the hug and the ride, the best-looking piece of the first wave, are not seen again.
- **Fix:** Every Brute gets the opening's rule: the blow that would take it under half its life stops there, once, and it reels on its feet (dazed) for about 3 s; as it comes to, it reaches for him first. Not the opening's giant (L.OPN_B), whose rule is in 59-opening.js, another area's file. One at a time, and not again in that level for HLD_K.rest seconds: at depth 12 seven come together. No old number changes. Where Brutes stand is not this finding's: see 'dropped'. Done: veteran/lab/brute1.mjs at depths 6, 9 and 12 has its back offered in more than half of the fights and the hug in some; of a pack of seven never two are dazed at once; hug, ride and hold-* pass.
- **Evidence:** Run again by me (brute1.mjs, Wanderer, depths 6 and 9, 12 fights): took hold 0, dazed 0, back offered 0, life after the first blow 1.6 and 2.3 s in the middle. The critic's 60 fights: 0, 0, 0. His trial (brute2.mjs, dazed 3 s at half life): offered in 5 and 9 of 10, ridden in 4 and 6; Dan 3, Codex 1 of 10.

## Standing over a fallen friend, the held use button picks up a husk instead of raising him

*hands, should*

- **Where:** 23-executions.js, the 'step' listener (EXE_step before useOffer) and 17-hands.js useOffer and HND_first: a foe to be had within 40 comes before PTY_fallen within 18
- **Scenario:** A friend lies fallen in a fight. He who runs to him holds E, as a raise asks for. If any foe kneels within 40 units, 'Raise P2' is not offered at all: he leaps away from his friend, heaves the husk over his head and stands there for as long as he holds.
- **Fix:** Within PTY_REACH of a fallen friend the raise comes first, unless he points at the foe (the stick or the cursor). Everything else about the order of the button stays, and so does the .4 s after a foe slips away; the header of 17-hands.js and DESIGN.md say the new line. Done: friend 12 off, a kneeling foe 20 and 38 off: 'Raise' is offered and a hold raises him; pointed at the foe it is the foe. In tools/hands/uses.mjs.
- **Evidence:** build/wave/weigh/fallen.mjs: offered 'Execute the Husk' at 20 and at 38, 3.5 s held did THR_grab and THR_carry, the friend still down; with the foe at 60 he raises him. The critic's 12 falls amid eight foes: 20 of 46 presses beside the friend took hold of a foe, 6 of 41 in v0.185.0.

## Two new tips tell a phone's player to press USE, and no button there says that

*hands, should*

- **Where:** 23b-throw.lines.json tip.hurl.hold (and 23b-throw.js where it is said), 34a-holds.lines.json tip.holds.ride (34a-holds.js, the use 'ride')
- **Scenario:** At depth 3 he reads 'HOLD USE ON A FOE ON ITS KNEES TO LIFT IT' while the button reads Execute, and after a hug 'A DAZED GIANT CAN BE CLIMBED: USE' while it reads Climb. The first is the one place in play where a phone is told in words that a hold lifts a foe. Older tips put the key in brackets, which touch leaves out.
- **Fix:** A sentence of its own for touch (.touch, as tip.lot_bag has) with the word the button wears: 'Hold Execute on a foe on its knees to lift it'; 'A dazed giant can be climbed' with nothing after it. Done: by touch neither says USE, by keys and pad they read as now, node tools/ed-words.mjs --ids passes.
- **Evidence:** build/wave/thumbs/side-4.png, lower row (natural play, looked at), and thumbs/s2/hug-side-stick.png, last row.

## One more press of E to be sure, half a second after the last, throws him off the giant he has just climbed

*hands, nit*

- **Where:** 34a-holds.js HLD_used, HLD_K.again (.45)
- **Scenario:** He hammers E to tear himself free, E climbs, and one more press .5 s later leaps off: the ride was over .9 s after it began. Presses closer together than .45 s are guarded. Nothing up there says that E now means leap off.
- **Fix:** For the first 1.2 s of a ride the use key does nothing; his roll still leaves at once. Done: presses .3, .5 and .8 s apart that go on past the climb leave him up there; one after 1.2 s leaps.
- **Evidence:** The newcomer chair's hand-played game: presses .4 and .5 s apart, ride from 145.0 to 145.9 s; three scripted games the same way. The .45 is in the code.

## Words that are not true: three chest knobs at their ends, and the manual on ?moves=off

*hands, nit*

- **Where:** 01-tune.js chestBarred, chestCursed, chestBites ('Share cursed', 'How many are cursed') and their rows in TUNING.md, against 54-treasure.js TRS_deal (at most one of a kind a depth); DESIGN.md line 756 ('the game exactly as before Part G')
- **Scenario:** He sets 'Share cursed' to 1 and still finds one cursed chest and one or two plain ones in each depth. Whoever uses ?moves=off to compare builds is misled: ten of the fifteen planned depths keep their new shapes, a launched foe flies past low things, a new game begins below.
- **Fix:** Name the three for what they are ('Depths with a cursed chest': the chance that a depth has one). In DESIGN.md say what the switch leaves out (every new move, everything placed) and what stays (the levels' new shapes, how a launched body flies, where a new game begins). No code and no number changes. Done: ed-tune passes.
- **Evidence:** TRS_deal read; thumbs/hl/knobs1.mjs: chestCursed 1 gives one cursed and two plain at depths 4, 7, 9 and 13. engine-room/same.mjs, both builds side by side with the moves off: depths 3, 4, 6 to 9 and 11 to 14 start as other levels.

## A guest's line over his head covers the signs that replaced it, and 'DEPTH 3 CLEARED' is written over every guest's head at once

*words, should*

- **Where:** 86-party.js, the 'draw' listener that writes a guest's prompt over him (promptOf); compare HUD_prompt in 60-ui-core.js, which is silent for h.exeCur and an action marked unsaid; L.cleared as each hero's prompt (90-scenes.js)
- **Scenario:** For whoever has a plate instead of a HUD of his own (player 2 at 1280 x 720, every guest of three or four): '[L3] Execute the Husk' stands beside the cap that says the same, 'Tear free: any button, or side to side' lies on the hold's bar, arrows and key, and the altar's offer is one row 1,166 of 1,280 pixels wide, under the minimap. At the end of every depth 'DEPTH 3 CLEARED ...' stands at the foot and again over each guest, two or three overprinted, across the leap into the stone.
- **Fix:** Ask HUD_prompt's question (no line for h.exeCur or an unsaid action); wrap what is left to about half the picture and keep it off the minimap; draw nothing over a guest while the depth's last line is his prompt: it is said once, at the foot. Done: together/s/guestline.mjs and stone.mjs filmed again show the signs free and one line at the foot; a check in the party's suite.
- **Evidence:** build/wave/together/pics/guestline-held.png and stone-4.png (both looked at), guestline-carry.png, use-3-TRS_altar-same-both.png. v0.185.0 had only 'DESCENDING...' there.

## The depth's card lies on the hero of a phone held on its side, and from depth 3 on it stands 4 to 8 s over whatever strikes him

*words, should*

- **Where:** 60-ui-core.js HUD_card and drawLevelCard (its y is HUD_under() + 72, the middle of a screen 234 pixels high), drawNoticeFeed (y0 = 28 + HUD_under()), UI.cardT
- **Scenario:** At 844 x 390 each new depth's title and rules lie on him for some 5.9 of the 6.6 s they stand, so his fall and landing are behind the letters; tips stand on the arrows of a hug, the pips of a ride and a third of the finishers' signs. On a desktop whoever runs into depth 4 has title and rules over his first fight for 3 to 4 s of it.
- **Fix:** On a touch screen lower than some 260 pixels the card and the notices use the free strip at the top between the place's name (it ends near x 118) and the Menu button (it begins near 384 of 507), or the room beside the small map. On every screen the card goes as soon as a foe that knows of him is within 100, or he is struck; whoever stands and reads keeps it. The opening's own card of 2.6 s stays. Done: at 844 x 390 neither the card nor a notice lies on the hero, a hug's arrows or the finisher's sign; at 640 x 360 every rule can still be read; upright and desktop as now while nobody is near.
- **Evidence:** build/wave/thumbs/way/way-side.png and side-4.png (both looked at), s2/hug-side-stick.png. Two seeds from depth 3 on its side: under the card 9.1 and 11.4 % of the time, under notices 22.6 and 14.9 %, the finisher's sign under words 34 and 37 % of the time one was offered; upright 0. Desktop: newcomer log R5, card 7.9 s, 3.1 s of it with foes on him.

## On its side a phone hides the end of an altar's price under the Dodge button

*words, should*

- **Where:** 60-ui-core.js HUD_prompt: the line is centred on the whole screen, and only a split view gives it a room (c.clear)
- **Scenario:** He stands at an altar and reads 'Kneel, for this depth: each one you slay heals you, your life drips' with the last word behind the Dodge button. The hidden part is mostly the price. Eight of the nine offers do it at 844 x 390, by 8 to 35 pixels; at 640 x 360 'stand still' cannot be read at all.
- **Fix:** By touch on a wide screen the line's room ends at the grid of buttons (UI.frame.actL; begins at actR for a left hand), as c.clear does in a split view, so a long line wraps there. Done: all nine offers whole at 844 x 390 and 640 x 360, for a right and a left hand.
- **Evidence:** Seen in natural play in build/wave/thumbs/side-4.png, upper right; every offer measured by thumbs/altar.mjs, pictures thumbs/altar/altars.png and thumbs/small/side.png.

## A blow aimed at a foe behind the skill bar opens the Skills window in the middle of the fight

*words, should*

- **Where:** 60-ui-core.js HUD_vitals, the slots' hot spots (click: UI_openFor(h, 'skills', { slot: i }))
- **Scenario:** The mouse aims, so he clicks where the foe is. When it stands under the bar at the bottom of the picture the click opens a window that stops the game. The riposte's lunge can bring that about. The orbs, the minimap and the points' line already let the swing through.
- **Fix:** While he is in a fight (inFight(h)) a slot takes no click and shows no tooltip, so the click is a swing; out of one it opens the window as now. Done: a foe that knows of him near, a click on a filled and on an empty slot swings and opens nothing; with nobody near it opens Skills at that slot.
- **Evidence:** build/wave/weigh/barclick.mjs: with a foe 42 units off, clicks on slot 4 and on slot 1 open the window. v0.185.0 does the same, so it is older than this wave. In play twice in 45 minutes: newcomer/M5/chip.png, R6/film.png.

## The death screen names the last scratch, not what killed him

*words, nit*

- **Where:** 60-ui-core.js, the death panel (RUN.killer, RUN.hits)
- **Scenario:** The giant's slam took 39 of 106 life; a thrown bone for 10 finished him. The panel says SLAIN BY Bonethrower, with the 39 in a row of nameless numbers. He does not learn that it was the giant.
- **Fix:** Where one of the last blows was at least twice the final one, the row of blows before names its owner ('39 from Zergrim the Rotten'); RUN.hits has the name already. Done: that death shows it and fits on every layout of the panel.
- **Evidence:** build/wave/newcomer/R5/dead-124.png; log R5 at 117 to 121 s: life 55 to 17 in the slam, then 10 and 10. Older than this wave; giants in depth 2 make it matter.

## Two placers make the step that enters a depth up to 18 ms longer (some 70 on a slow phone)

*touch, nit*

- **Where:** 54c-hound.js HOU_place, which weighs every floor cell it may use against every foe of the depth; 48a-hands-a.js, the placer 'sluices', which has the canals' crossings reckoned for the whole map
- **Scenario:** Each way down is one frame with the screen black; on a phone slowed four times it stands still up to a quarter of a second longer than in v0.185.0. Most of that is the new shapes' first picture; these two are the dearest part that can go without changing anything.
- **Fix:** Make the searches cheaper, not other: a coarse grid of the crowd, or the cheap tests first and the foes last. Done: each under 5 ms on this machine (engine-room/placers.mjs), and tools/hands/levels.txt the same to the letter for every depth and visit it prints. If the places move, leave it.
- **Evidence:** Run again by me, best of 3 (engine-room/placers.mjs): hound 14 ms at depth 2, 10 at 7, 18 at 12, 7 at 14; sluices 16 at depth 14; everything else 8 and less. The critic's phone runs: depth 3 478 to 739 ms, depth 12 517 to 698.

## At maximum zoom a tall boss and rider can exceed the space reserved for drawing them

*Eye and engine room, recorded 2026-12-28 while checking #566.*

- **Reproduce** with a fresh build and `node tools/move-film.mjs bosses --only ride_king --zoom 2.5 --view side,iso,topdown --hero wanderer,codex,dan`. Also watch the full 1280 × 720 game frame. Look as the rider comes up on the King's back. Compare the three views with the normal zoom.
- **Evidence** on the build before A9g and on the traversal branch. In profile the King's upper body and rider can vanish across a horizontal cut while the rider's projected head is still comfortably inside the screen.
  The actor's 256 × 256 drawing surface in engine section 9 clips a joined figure before the camera sees it. The camera tests for a visible head alone do not detect this.
- **Scope** for the final pass. Check ordinary rides and releases, including other bosses, and the hook into a spent giant. #566 recentres the bar turn and the Brute at close range. Look for ink cut off on the actor surface and on the actual game frame. Keep contact, draw order, outlines, x-ray, split views and ordinary frame cost.
