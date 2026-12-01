import type { LangCourse, LangId, LangLesson } from '../../lang/types';
import { HANGUL } from './ko/hangul';
import { UNIT1 } from './ko/unit1';

export const KO: LangCourse = { id: 'ko', titleUz: 'Koreys tili', nativeName: '한국어', status: 'beta', modules: [HANGUL, UNIT1], voices: { a: 'p2xZkzkFxWKwxEX7emTj', b: 'QzNbwe6PI5pPYz1odH4j' } };
export const COURSES: Record<LangId, LangCourse> = { ko: KO };
export const lessonsOf = (c: LangCourse): LangLesson[] => c.modules.flatMap((m) => m.lessons);
export const lessonById = (c: LangCourse, id: string): LangLesson | undefined => lessonsOf(c).find((l) => l.id === id);
