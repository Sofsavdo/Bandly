// Javobni solishtirishga tayyorlash (barcha tillar uchun): bo'sh joy, tinish belgilari va katta-kichik harf farqi hisobga olinmaydi;
// nemis harflari klaviaturada bo'lmasa ham qabul qilinadi (ä=ae, ö=oe, ü=ue, ß=ss); ruschada urg'u belgisi olib tashlanadi va ё = е. Koreys matniga ta'sir qilmaydi.
export const normalizeAnswer = (s: string): string => s.normalize('NFD').replace(/\u0301/g, '').normalize('NFC').toLowerCase().replace(/ё/g, 'е').replace(/ä/g, 'ae').replace(/ö/g, 'oe').replace(/ü/g, 'ue').replace(/ß/g, 'ss').replace(/[\s.,!?;:¿¡"'‘’“”«»„()\-–—]/g, '');
