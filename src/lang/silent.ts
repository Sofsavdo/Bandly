// Ovozi hali yaratilmagan kurslar (ovozsiz rejim): eshitish mashqlari o'qish mashqiga almashadi, tinglash tugmalari ko'rinmaydi,
// gapirish mashqi berilmaydi. Ovoz yaratilgach (scripts/lang/audio.ts) til shu ro'yxatdan olib tashlanadi.
export const SILENT_LANGS: ReadonlySet<string> = new Set<string>([]);
export const isSilent = (lang: string): boolean => SILENT_LANGS.has(lang);
/** Karta/gap/matn id'si bo'yicha (masalan «tr.u1l1.c3»): shu kurs ovozsizmi. */
export const isSilentId = (id: string): boolean => isSilent(id.slice(0, id.indexOf('.')));
