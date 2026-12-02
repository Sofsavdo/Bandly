// Rasm chizish asboblari: 96×96 maydon, yagona rang palitrasi va yumshoq tekis uslub (kartochka rasmlari).
export const C = {
  ink: '#3B3A4A', white: '#FFFFFF', red: '#EF5B5B', dred: '#C23B3B', orange: '#FF9F43', dorange: '#E07A1F', yellow: '#FFD25E', dyellow: '#E8B23A',
  green: '#5CC27B', dgreen: '#3A9A5C', lgreen: '#A8E0B5', blue: '#5B9CF5', dblue: '#3A72CC', lblue: '#BFD9FF', purple: '#9B7BEA', dpurple: '#7656CC',
  pink: '#FF8FB1', brown: '#A9714B', dbrown: '#7B4F33', skin: '#F6C8A0', dskin: '#E0A57A', gray: '#B8BCC8', dgray: '#8A8FA0', lgray: '#E3E6EE', cream: '#FFF3DC', sand: '#F3D9A4',
} as const;
export const BG = { rose: '#FFE9E4', mint: '#E4F5EA', sky: '#E4EEFF', sun: '#FFF4D6', lilac: '#F0E9FF', peach: '#FFEBD6', sea: '#DDF3F7', stone: '#EEF0F5' } as const;

type N = number;
const a = (o: Record<string, string | N | undefined>): string => Object.entries(o).filter(([, v]) => v !== undefined).map(([k, v]) => ` ${k}="${v}"`).join('');
export const circle = (cx: N, cy: N, r: N, fill: string, extra: Record<string, string | N> = {}): string => `<circle cx="${cx}" cy="${cy}" r="${r}" fill="${fill}"${a(extra)}/>`;
export const ellipse = (cx: N, cy: N, rx: N, ry: N, fill: string, extra: Record<string, string | N> = {}): string => `<ellipse cx="${cx}" cy="${cy}" rx="${rx}" ry="${ry}" fill="${fill}"${a(extra)}/>`;
export const rect = (x: N, y: N, w: N, h: N, fill: string, rx: N = 0, extra: Record<string, string | N> = {}): string => `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${rx}" fill="${fill}"${a(extra)}/>`;
export const path = (d: string, fill: string, extra: Record<string, string | N> = {}): string => `<path d="${d}" fill="${fill}"${a(extra)}/>`;
export const stroke = (d: string, color: string, w: N = 3, extra: Record<string, string | N> = {}): string => `<path d="${d}" fill="none" stroke="${color}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round"${a(extra)}/>`;
export const line = (x1: N, y1: N, x2: N, y2: N, color: string, w: N = 3): string => `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="${color}" stroke-width="${w}" stroke-linecap="round"/>`;
export const poly = (pts: string, fill: string, extra: Record<string, string | N> = {}): string => `<polygon points="${pts}" fill="${fill}"${a(extra)}/>`;
export const group = (inner: string, transform: string): string => `<g transform="${transform}">${inner}</g>`;
/** Yumshoq soya (obyekt ostida) */
export const shadow = (cx = 48, cy = 80, rx = 24): string => ellipse(cx, cy, rx, 4, 'rgba(59,58,74,.12)');

export interface Icon { slug: string; bg: string; svg: string }
export const icon = (slug: string, bg: string, ...parts: string[]): Icon => ({ slug, bg, svg: parts.join('') });

/** To'liq SVG: yumshoq rangli doira + obyekt */
/** Hajm effekti: yumshoq yorug'lik (diffuse lighting) + yupqa konturli soya — tekis shakllar «haqiqiyroq», hajmli ko'rinadi. Barcha rasmlarga bir xil qo'llanadi. */
const DEFS = `<defs><clipPath id="c"><circle cx="48" cy="48" r="47"/></clipPath>`
  + `<radialGradient id="g" cx="35%" cy="25%" r="85%"><stop offset="0" stop-color="#fff" stop-opacity=".75"/><stop offset="1" stop-color="#fff" stop-opacity="0"/></radialGradient>`
  + `<filter id="v" x="-10%" y="-10%" width="120%" height="125%" color-interpolation-filters="sRGB">`
  + `<feGaussianBlur in="SourceAlpha" stdDeviation="2.6" result="b"/>`
  + `<feDiffuseLighting in="b" surfaceScale="3.2" diffuseConstant="1.1" lighting-color="#ffffff" result="l"><feDistantLight azimuth="235" elevation="58"/></feDiffuseLighting>`
  + `<feComposite in="l" in2="SourceAlpha" operator="in" result="lm"/>`
  + `<feBlend in="SourceGraphic" in2="lm" mode="multiply" result="m"/>`
  + `<feColorMatrix in="m" type="matrix" values="1.05 0 0 0 0.02  0 1.05 0 0 0.02  0 0 1.05 0 0.02  0 0 0 1 0" result="bright"/>`
  + `<feDropShadow in="bright" dx="0" dy="2.2" stdDeviation="2" flood-color="#2a2540" flood-opacity=".28"/></filter></defs>`;
export const wrap = (i: Icon): string => `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 96 96" width="96" height="96" role="img">${DEFS}<circle cx="48" cy="48" r="47" fill="${i.bg}"/><circle cx="48" cy="48" r="47" fill="url(#g)"/><g clip-path="url(#c)"><g filter="url(#v)">${i.svg}</g></g></svg>\n`;

// ---- odamlar ----
export interface PersonOpts { x?: N; y?: N; s?: N; skin?: string; hair?: string; shirt?: string; style?: 'short' | 'long' | 'bun' | 'bald' | 'kid' | 'cap' | 'grey'; glasses?: boolean; mustache?: boolean; extra?: string; smile?: boolean }
/** Ko'krakkacha odam: bosh + soch + yelka. Markaz (x,y) — bosh markazi, s — masshtab. */
export function person(o: PersonOpts = {}): string {
  const { x = 48, y = 36, s = 1, skin = C.skin, hair = C.dbrown, shirt = C.blue, style = 'short', glasses = false, mustache = false, extra = '', smile = true } = o;
  const g: string[] = [];
  // yelka/tana
  g.push(path('M-24 40 Q-24 14 0 14 Q24 14 24 40 L24 46 L-24 46 Z', shirt));
  g.push(rect(-5, 8, 10, 10, skin === C.skin ? C.dskin : skin, 3)); // bo'yin
  // orqa soch (uzun)
  if (style === 'long') g.push(path('M-17 -4 Q-19 -26 0 -26 Q19 -26 17 -4 L19 22 Q0 26 -19 22 Z', hair));
  if (style === 'bun') g.push(circle(0, -27, 8, hair));
  // bosh
  g.push(ellipse(0, 0, 15, 17, skin));
  // soch
  if (style === 'short') g.push(path('M-16 -2 Q-18 -22 0 -21 Q18 -22 16 -2 Q10 -12 0 -12 Q-10 -12 -16 -2 Z', hair));
  if (style === 'grey') g.push(path('M-16 -2 Q-18 -22 0 -21 Q18 -22 16 -2 Q10 -12 0 -12 Q-10 -12 -16 -2 Z', '#C9CCD6'));
  if (style === 'long' || style === 'bun') g.push(path('M-16 0 Q-17 -22 0 -21 Q17 -22 16 0 Q12 -11 0 -11 Q-12 -11 -16 0 Z', hair));
  if (style === 'kid') { g.push(path('M-16 -2 Q-18 -21 0 -20 Q18 -21 16 -2 Q8 -9 0 -9 Q-8 -9 -16 -2 Z', hair)); g.push(circle(0, -21, 4, hair)); }
  if (style === 'cap') g.push(path('M-17 -4 Q-18 -24 0 -24 Q18 -24 17 -4 Z', C.red), rect(-6, -8, 30, 4, C.dred, 2));
  // yuz
  g.push(circle(-6, 1, 2, C.ink), circle(6, 1, 2, C.ink));
  g.push(smile ? stroke('M-5 9 Q0 13 5 9', C.ink, 2) : line(-4, 10, 4, 10, C.ink, 2));
  g.push(circle(-10, 7, 2.6, 'rgba(255,120,120,.35)'), circle(10, 7, 2.6, 'rgba(255,120,120,.35)'));
  if (glasses) g.push(circle(-6, 1, 5, 'none', { stroke: C.ink, 'stroke-width': 1.6 }), circle(6, 1, 5, 'none', { stroke: C.ink, 'stroke-width': 1.6 }), line(-1, 1, 1, 1, C.ink, 1.6));
  if (mustache) g.push(path('M-7 7 Q0 4 7 7 Q0 10 -7 7 Z', style === 'grey' ? '#8E92A0' : hair));
  g.push(extra);
  return group(g.join(''), `translate(${x} ${y}) scale(${s})`);
}
