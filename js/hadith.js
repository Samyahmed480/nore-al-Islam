/**
 * منطق الأحاديث النبوية الشريفة (Hadith Engine)
 */

class HadithEngine {
  constructor() {
    this.hadiths = NAWAWI_HADITHS;
  }

  getAll() {
    return this.hadiths;
  }

  getById(id) {
    return this.hadiths.find(h => h.id === Number(id));
  }

  search(query) {
    if (!query || query.trim() === '') return this.hadiths;
    const norm = quranEngine.normalizeArabic(query);
    return this.hadiths.filter(h => {
      return quranEngine.normalizeArabic(h.title).includes(norm) ||
             quranEngine.normalizeArabic(h.matn).includes(norm) ||
             quranEngine.normalizeArabic(h.rawi).includes(norm) ||
             quranEngine.normalizeArabic(h.explanation).includes(norm);
    });
  }
}

const hadithEngine = new HadithEngine();
