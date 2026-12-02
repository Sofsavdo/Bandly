import type { LangCourse, LangId, LangLesson } from '../../lang/types';
import { HANGUL } from './ko/hangul';
import { UNIT1 } from './ko/unit1';
import { UNIT2 } from './ko/unit2';
import { UNIT3 } from './ko/unit3';
import { UNIT4 } from './ko/unit4';
import { UNIT5 } from './ko/unit5';
import { UNIT6 } from './ko/unit6';
import { UNIT7 } from './ko/unit7';
import { UNIT8 } from './ko/unit8';
import { UNIT9 } from './ko/unit9';
import { UNIT10 } from './ko/unit10';
import { UNIT11 } from './ko/unit11';
import { UNIT12 } from './ko/unit12';

export const KO: LangCourse = { id: 'ko', titleUz: 'Koreys tili', nativeName: '한국어', status: 'beta', modules: [...[HANGUL, UNIT1, UNIT2, UNIT3, UNIT4, UNIT5, UNIT6, UNIT7, UNIT8].map((m) => ({ ...m, level: 'A1' as const })), ...[UNIT9, UNIT10, UNIT11, UNIT12].map((m) => ({ ...m, level: 'A2' as const }))], voices: { a: 'p2xZkzkFxWKwxEX7emTj', b: 'QzNbwe6PI5pPYz1odH4j' } };
export const COURSES: Record<LangId, LangCourse> = { ko: KO };
export const lessonsOf = (c: LangCourse): LangLesson[] => c.modules.flatMap((m) => m.lessons);
export const lessonById = (c: LangCourse, id: string): LangLesson | undefined => lessonsOf(c).find((l) => l.id === id);
