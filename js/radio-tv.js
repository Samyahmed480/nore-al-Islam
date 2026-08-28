/**
 * منطق الإذاعات الإسلامية والبث المباشر (Radio & Live TV Engine)
 */

class RadioTVEngine {
  constructor() {
    this.radios = ISLAMIC_RADIOS_DATA;
    this.liveTV = LIVE_TV_DATA;
  }

  getRadios(category = 'all', query = '') {
    let list = this.radios;
    if (category !== 'all') {
      list = list.filter(r => r.category === category);
    }
    if (query && query.trim() !== '') {
      const norm = quranEngine.normalizeArabic(query);
      list = list.filter(r => {
        return quranEngine.normalizeArabic(r.name).includes(norm) ||
               quranEngine.normalizeArabic(r.country).includes(norm);
      });
    }
    return list;
  }

  getLiveTV() {
    return this.liveTV;
  }
}

const radioTVEngine = new RadioTVEngine();
