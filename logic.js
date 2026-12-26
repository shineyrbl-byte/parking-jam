// Cars in a lane, bumper to bumper. Each one only drives forwards and backwards. Get the red auto out on the right.
import { LEVELS } from './levels.js';
export const N = 6, EXIT = 2;
// A level is 36 letters, one for each square. A is the auto, dots are free, x is a wall.
export function parse(s) { const cars = new Map(); [...s].forEach((c, i) => { if (c === '.' || c === 'x') return; const x = i % N, y = Math.floor(i / N), q = cars.get(c); if (!q) cars.set(c, { k: c, x, y, len: 1, side: true }); else { q.len++; q.side = y === q.y; } }); return { cars: [...cars.values()].sort((a, b) => (a.k < b.k ? -1 : 1)), walls: [...s].flatMap((c, i) => (c === 'x' ? [i] : [])) }; }
export const grid = (b) => { const g = Array(N * N).fill(null); for (const i of b.walls) g[i] = 'x'; b.cars.forEach((c, k) => { for (let i = 0; i < c.len; i++) g[(c.y + (c.side ? 0 : i)) * N + c.x + (c.side ? i : 0)] = k; }); return g; };
// How far can a car roll each way?
export function room(b, k) { const g = grid(b), c = b.cars[k], free = (d) => { const x = c.x + (c.side ? d : 0), y = c.y + (c.side ? 0 : d); return x >= 0 && y >= 0 && x < N && y < N && g[y * N + x] === null; }; let lo = 0, hi = 0; while (free(lo - 1)) lo--; while (free(c.len + hi)) hi++; return [lo, hi]; }
export function roll(b, k, d) { const [lo, hi] = room(b, k); if (!d || d < lo || d > hi) return null; return { walls: b.walls, cars: b.cars.map((c, i) => (i === k ? { ...c, x: c.x + (c.side ? d : 0), y: c.y + (c.side ? 0 : d) } : c)) }; }
export const out = (b) => { const a = b.cars[0]; return a.x + a.len === N; };
const id = (b) => b.cars.map((c) => (c.side ? c.x : c.y)).join('');
// The fewest moves, by trying them all in order. One move is one car going any distance.
export function solve(b, most = 60000) { const seen = new Set([id(b)]), q = [{ b, p: -1, m: null }]; for (let i = 0; i < q.length && i < most; i++) { const n = q[i]; if (out(n.b)) { const o = []; for (let k = i; q[k].m; k = q[k].p) o.unshift(q[k].m); return o; } for (let k = 0; k < n.b.cars.length; k++) { const [lo, hi] = room(n.b, k); for (let d = lo; d <= hi; d++) if (d) { const t = roll(n.b, k, d), s = id(t); if (!seen.has(s)) { seen.add(s); q.push({ b: t, p: i, m: [k, d] }); } } } } return null; }
export const seeded = (s) => () => { s |= 0; s = (s + 0x6d2b79f5) | 0; let t = Math.imul(s ^ (s >>> 15), 1 | s); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; };
// Drop cars at random and keep the arrangement if it is a good puzzle.
export function random(r, want = 10) { const g = Array(36).fill('.'), pick = (n) => Math.floor(r() * n), x0 = pick(3); g[EXIT * N + x0] = g[EXIT * N + x0 + 1] = 'A'; let k = 1; for (let i = 0; i < 60 && k <= want; i++) { const len = r() < 0.72 ? 2 : 3, side = r() < 0.45, x = pick(side ? N - len + 1 : N), y = pick(side ? N : N - len + 1); if (side && y === EXIT) continue; const c = Array.from({ length: len }, (_, j) => (y + (side ? 0 : j)) * N + x + (side ? j : 0)); if (c.some((q) => g[q] !== '.')) continue; const n = String.fromCharCode(65 + k++); for (const q of c) g[q] = n; } return g.join(''); }
export { LEVELS };
export const stars = (moves, best) => (moves <= best ? 3 : moves <= best * 1.4 + 1 ? 2 : 1);
