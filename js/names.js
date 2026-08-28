/**
 * منطق أسماء الله الحسنى والأسماء الإسلامية (Names Module)
 */

class NamesEngine {
  constructor() {
    this.asmaAllah = ASMA_ALLAH_DATA;
    this.islamicNames = ISLAMIC_NAMES_DATA;
  }

  // أسماء الله الحسنى
  getAllAsma() {
    return this.asmaAllah;
  }

  searchAsma(query) {
    if (!query || query.trim() === '') return this.asmaAllah;
    const norm = quranEngine.normalizeArabic(query);
    return this.asmaAllah.filter(item => {
      return quranEngine.normalizeArabic(item.name).includes(norm) ||
             quranEngine.normalizeArabic(item.meaning).includes(norm);
    });
  }

  // الأسماء الإسلامية
  getIslamicNames(gender = 'all', query = '') {
    let list = this.islamicNames;
    if (gender !== 'all') {
      list = list.filter(n => n.gender === gender);
    }
    if (query && query.trim() !== '') {
      const norm = quranEngine.normalizeArabic(query);
      list = list.filter(n => {
        return quranEngine.normalizeArabic(n.name).includes(norm) ||
               quranEngine.normalizeArabic(n.meaning).includes(norm) ||
               quranEngine.normalizeArabic(n.origin).includes(norm);
      });
    }
    return list;
  }
}

const namesEngine = new NamesEngine();
