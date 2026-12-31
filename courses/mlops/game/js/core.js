// Shared helpers: textures, materials and a batcher that merges many small parts into one mesh per material.
import * as T from 'three';
import { mergeGeometries } from 'three/addons/utils/BufferGeometryUtils.js';
export const manager = new T.LoadingManager();
const TL = new T.TextureLoader(manager);
const cache = {};
export function tex(name, size = 1, srgb = true, ext = 'jpg') {
  const k = name + size + srgb; if (cache[k]) return cache[k];
  const t = TL.load('tex/' + name + '.' + ext); t.wrapS = t.wrapT = T.RepeatWrapping; t.repeat.set(1 / size, 1 / size); t.anisotropy = 8;
  if (srgb) t.colorSpace = T.SRGBColorSpace; return cache[k] = t;
}
export const bytes = s => { const b = atob(s), u = new Uint8Array(b.length); for (let i = 0; i < b.length; i++) u[i] = b.charCodeAt(i); return u.buffer; };
export const json = (url, fn) => new T.FileLoader(manager).setResponseType('json').load(url, fn);
export function rng(seed) { let a = seed >>> 0; return () => { a = a + 0x6D2B79F5 | 0; let t = Math.imul(a ^ a >>> 15, 1 | a); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; }; }
const S = (o) => new T.MeshStandardMaterial(o);
const scan = (n, size, o = {}, nn = n + '_n') => S({ map: tex(n, size), normalMap: tex(nn, size, false), roughness: .9, ...o });
export const M = {
  brick: scan('brick', 2.2), plaster: scan('plaster', 4, { color: 0xfff6dc, normalScale: new T.Vector2(.5, .5) }), dado: scan('plaster', 4, { color: 0xb06a50 }),
  white: scan('plaster', 4, { color: 0xffffff }), concrete: scan('plaster', 3, { color: 0xd5cfc2 }), sleeper: scan('plaster', 1.5, { color: 0xc9c1b3 }),
  roof: scan('sheet', 1.6, { color: 0xb5593c, side: T.DoubleSide }), zinc: scan('sheet', 1.6, { color: 0xd3d8d8, side: T.DoubleSide, metalness: .25, roughness: .6 }),
  paving: scan('paving', 3.2), stone: scan('stone', 3), tile: scan('tile', 1.6, { roughness: .45 }), planks: scan('planks', 1.4),
  ballast: scan('ballast', 1.9, { roughness: 1 }), rust: S({ map: tex('rock', 2), color: 0xa5654a, roughness: .9 }),
  rail: S({ color: 0x9a9590, metalness: .95, roughness: .28 }), steel: S({ color: 0x5d6466, metalness: .6, roughness: .5 }), galv: S({ color: 0xa9aeae, metalness: .7, roughness: .45 }),
  dark: S({ color: 0x1c1d1e, metalness: .3, roughness: .65 }), black: S({ color: 0x0c0c0d, roughness: .5 }),
  green: S({ color: 0x1f4a3b, roughness: .45, metalness: .2 }), maroon: S({ color: 0x7a241c, roughness: .4, metalness: .1 }), blue: S({ color: 0x1c4c86, roughness: .4, metalness: .1 }),
  yellow: S({ color: 0xf4bf00, roughness: .5 }), coping: S({ color: 0xe9e4d6, roughness: .8 }), oxide: S({ map: tex('rock', 5), color: 0xc98a72, metalness: .35, roughness: .6 }),
  glass: S({ color: 0x0e1a20, metalness: .1, roughness: .06, envMapIntensity: 1.5 }), lampOn: S({ color: 0xfff3d6, emissive: 0xffdf9e, emissiveIntensity: 1.6 }), wood: scan('planks', 1.2, { color: 0xb98a66 }),
};
export function uvBox(w, h, d) {
  const g = new T.BoxGeometry(w, h, d), u = g.attributes.uv, dims = [[d, h], [d, h], [w, d], [w, d], [w, h], [w, h]];
  for (let f = 0; f < 6; f++) for (let i = 0; i < 4; i++) { const k = f * 4 + i; u.setXY(k, u.getX(k) * dims[f][0], u.getY(k) * dims[f][1]); }
  return g;
}
export function uvCyl(r1, r2, h, n = 12, open = false) { const g = new T.CylinderGeometry(r1, r2, h, n, 1, open), u = g.attributes.uv; for (let i = 0; i < u.count; i++) u.setXY(i, u.getX(i) * 6.28 * r2, u.getY(i) * h); return g; }
const m4 = new T.Matrix4(), q = new T.Quaternion(), eu = new T.Euler(), one = new T.Vector3(1, 1, 1);
export class Batch {
  constructor() { this.parts = new Map(); }
  add(g, mat, x = 0, y = 0, z = 0, rx = 0, ry = 0, rz = 0) {
    if (g.index) g = g.toNonIndexed(); for (const k in g.attributes) if (!['position', 'normal', 'uv'].includes(k)) g.deleteAttribute(k);
    g.applyMatrix4(m4.compose(new T.Vector3(x, y, z), q.setFromEuler(eu.set(rx, ry, rz)), one));
    if (!this.parts.has(mat)) this.parts.set(mat, []); this.parts.get(mat).push(g); return this;
  }
  box(w, h, d, x, y, z, mat, rx, ry, rz) { return this.add(uvBox(w, h, d), mat, x, y, z, rx, ry, rz); }
  cyl(r1, r2, h, x, y, z, mat, rx, ry, rz, n) { return this.add(uvCyl(r1, r2, h, n), mat, x, y, z, rx, ry, rz); }
  bar(a, b, r, mat) { // round bar between two points
    const A = new T.Vector3(...a), B = new T.Vector3(...b), L = A.distanceTo(B), g = uvCyl(r, r, L, 6).toNonIndexed();
    g.applyQuaternion(new T.Quaternion().setFromUnitVectors(new T.Vector3(0, 1, 0), B.clone().sub(A).normalize())); const c = A.add(B).multiplyScalar(.5); return this.add(g, mat, c.x, c.y, c.z);
  }
  build(parent, cast = true, receive = true) {
    const out = []; for (const [mat, gs] of this.parts) { const m = new T.Mesh(mergeGeometries(gs), mat); m.castShadow = cast; m.receiveShadow = receive; parent.add(m); out.push(m); } return out;
  }
  geometries() { return [...this.parts].map(([mat, gs]) => [mat, mergeGeometries(gs)]); }
}
export function canvasTex(w, h, draw, srgb = true) { const c = document.createElement('canvas'); c.width = w; c.height = h; const x = c.getContext('2d'); draw(x, w, h); const t = new T.CanvasTexture(c); if (srgb) t.colorSpace = T.SRGBColorSpace; t.anisotropy = 8; t.redraw = d => { d(x, w, h); t.needsUpdate = true; }; return t; }
export function wrap(x, text, maxW) { const out = []; for (const para of text.split('\n')) { let l = ''; for (const w of para.split(' ')) { if (x.measureText(l + w).width > maxW && l) { out.push(l.trim()); l = ''; } l += w + ' '; } out.push(l.trim()); } return out; }
export const FONT = '"Anek Latin","Arial Narrow",Arial,sans-serif';
export function sign(w, h, draw, o = {}) { const px = o.px || 160; const t = canvasTex(Math.round(w * px), Math.round(h * px), draw); const m = new T.Mesh(new T.PlaneGeometry(w, h), S({ map: t, roughness: .55, ...(o.glow ? { emissiveMap: t, emissive: 0xffffff, emissiveIntensity: o.glow } : {}) })); m.receiveShadow = true; return m; }
export { T };
