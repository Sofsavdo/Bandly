import { BG, C, circle, ellipse, icon, line, path, person, rect, stroke, poly, shadow, type Icon } from './kit';

export const PEOPLE: Icon[] = [
  icon('child', BG.sun, person({ y: 44, s: 0.95, style: 'kid', hair: C.dbrown, shirt: C.orange })),
  icon('mother', BG.rose, person({ y: 40, style: 'long', hair: C.dbrown, shirt: C.pink })),
  icon('father', BG.sky, person({ y: 40, style: 'short', hair: C.ink, shirt: C.dblue, glasses: true, mustache: true })),
  icon('man', BG.sky, person({ y: 40, style: 'short', hair: C.dbrown, shirt: C.blue })),
  icon('woman', BG.rose, person({ y: 40, style: 'bun', hair: C.ink, shirt: C.red })),
  icon('student', BG.lilac, person({ y: 42, style: 'short', hair: C.ink, shirt: C.purple, extra: path('M-22 -16 L0 -26 L22 -16 L0 -6 Z', C.ink) + rect(-10, -14, 20, 8, C.ink, 2) + line(18, -16, 18, -2, C.yellow, 2) + circle(18, 0, 2.6, C.yellow) })),
  icon('doctor', BG.sea, person({ y: 40, style: 'short', hair: C.dbrown, shirt: C.white, extra: stroke('M-12 18 Q-14 34 -4 34 Q6 34 8 22', C.dgray, 2.4) + circle(8, 22, 3, C.red) + rect(-3, 20, 6, 12, C.white, 0) + rect(-3, 20, 0.1, 0.1, C.white) + path('M-2 26 h4 M0 24 v4', 'none', { stroke: C.red, 'stroke-width': 2 }) })),
  icon('teacher', BG.sun, person({ y: 40, style: 'bun', hair: C.dbrown, shirt: C.green, glasses: true, extra: line(20, 44, 38, 8, C.brown, 3) + circle(38, 8, 3, C.red) })),
  icon('singer', BG.lilac, person({ y: 38, style: 'long', hair: C.dpurple, shirt: C.pink, extra: rect(10, 14, 5, 22, C.dgray, 2.5) + circle(12.5, 12, 6, C.ink) })),
  icon('friends',
    BG.mint,
    person({ x: 30, y: 40, s: 0.72, style: 'short', hair: C.dbrown, shirt: C.orange }),
    person({ x: 66, y: 40, s: 0.72, style: 'long', hair: C.ink, shirt: C.blue })),
  icon('family', BG.peach,
    person({ x: 30, y: 38, s: 0.62, style: 'short', hair: C.ink, shirt: C.dblue }),
    person({ x: 66, y: 38, s: 0.62, style: 'long', hair: C.dbrown, shirt: C.pink }),
    person({ x: 48, y: 56, s: 0.5, style: 'kid', hair: C.dbrown, shirt: C.yellow })),
];
void ellipse; void poly; void shadow;
