// What each kit's bot must reach: a slice's bot() plays to the end through the game's own rules, as a player would, from a
// seed, and returns how it went; ok(r) says whether that is the end it must reach, say what that end is in words.
// Read by tools/kits-test.mjs (every kit in a browser) and tools/kits-node-test.mjs (the 2D kits in a stand-in page, with
// no browser): one list, so the two suites hold a kit to the same end. The 2D kits' are tuned to a window of 960 x 640
// (both suites open that: an HD screen, 960 wide).
// what each slice's bot() must reach (docs/KITS.md, What every new kit has: a bot or a scripted route that plays to the end)
export const BOTS = {
  shooter: { say: 'flies the horizontal stage to its core battleship', ok: r => r.boss },
};
// what each 3D slice's bot() must reach
export const BOTS3D = {
};
