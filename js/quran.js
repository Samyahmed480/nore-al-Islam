/**
 * منطق القرآن الكريم (The Holy Quran Engine)
 * يدعم: قراءة السور، التلاوة الصوتية، التفسير، البحث، والتخزين المحلي بدون إنترنت
 */

/* تحميل نص القرآن المضمّن عند الحاجة (يعمل بدون إنترنت) */
let quranTextLoading = null;
function loadBundledQuranText() {
  if (window.QURAN_TEXT) return Promise.resolve(window.QURAN_TEXT);
  if (quranTextLoading) return quranTextLoading;
  quranTextLoading = new Promise((resolve, reject) => {
    const s = document.createElement('script');
    s.src = 'data/quran-text.js';
    s.async = true;
    s.onload = () => resolve(window.QURAN_TEXT || {});
    s.onerror = () => reject(new Error('bundled quran text unavailable'));
    document.head.appendChild(s);
  });
  return quranTextLoading;
}

class QuranEngine {
  constructor() {
    this.currentSurah = null;
    this.surahsData = QURAN_SURAS;
    this.activeAyahNumber = null;
    this.viewMode = 'mushaf'; // 'mushaf' | 'list'
  }

  // تنظيف النص العربي للبحث السريع والتسامح الإملائي
  normalizeArabic(text) {
    if (!text) return '';
    return text
      .replace(/[\u064B-\u065F\u0670]/g, '') // إزالة التشكيل
      .replace(/[إأآا]/g, 'ا')
      .replace(/ى/g, 'ي')
      .replace(/ة/g, 'ه')
      .replace(/[\u06D6-\u06ED]/g, '') // إزالة علامات الوقف
      .trim();
  }

  // تحميل سورة مع استخدام التخزين المحلي فوراً عند توفره والمزودين المتعددين
  async loadSurah(surahId) {
    const id = Number(surahId);
    const surahMeta = this.surahsData.find(s => s.id === id) || { id, name: `سورة ${id}`, ayaCount: 0 };

    // 1. فحص التخزين المحلي أولاً (IndexedDB / LocalStorage / Pre-bundled)
    let cached = await storage.getSurahFromCache(id);
    if (cached && cached.ayahs && cached.ayahs.length > 0 && !cached.ayahs[0].text.includes('يرجى الاتصال') && !cached.ayahs[0].text.includes('آية كريمة رقم')) {
      this.currentSurah = cached;
      return cached;
    }

    // 2. قائمة مزودي بيانات القرآن الكريم بالرسم العثماني الموثق (Multi-Provider API)
    const fetchProviders = [
      // المصدر 0: النص المضمّن داخل التطبيق (يعمل بدون إنترنت تماماً)
      async () => {
        const all = await loadBundledQuranText();
        const local = all && all[id];
        if (!local || !local.length) throw new Error('No bundled text');
        return {
          id: id,
          name: surahMeta.name,
          englishName: surahMeta.englishName,
          bismillahPre: id !== 1 && id !== 9,
          ayahs: local.map((t, index) => {
            const num = index + 1;
            let text = String(t).trim();
            if (id !== 1 && id !== 9 && num === 1) {
              text = text.replace(/^بِسْمِ ٱللَّهِ ٱلرَّحْمَـٰنِ ٱلرَّحِيمِ/, '').replace(/^بِسْمِ اللَّهِ الرَّحْمَٰنِ الرَّحِيمِ/, '').trim() || text;
            }
            return { number: num, numberInSurah: num, text: text, surahId: id, surahName: surahMeta.name };
          })
        };
      },

      // المصدر 1: AlQuran Cloud (الرسم العثماني المعتمد)
      async () => {
        const res = await fetch(`https://api.alquran.cloud/v1/surah/${id}/quran-uthmani`, { cache: 'no-cache' });
        if (!res.ok) throw new Error('AlQuran Cloud failed');
        const json = await res.json();
        if (!json.data || !json.data.ayahs || json.data.ayahs.length === 0) throw new Error('Invalid data');
        return {
          id: id,
          name: json.data.name || surahMeta.name,
          englishName: json.data.englishName || surahMeta.englishName,
          bismillahPre: id !== 1 && id !== 9,
          ayahs: json.data.ayahs.map(a => {
            let text = a.text.trim();
            if (id !== 1 && id !== 9 && a.numberInSurah === 1) {
              text = text.replace(/^بِسْمِ [^ ]+ [^ ]+ [^ ]+ /, '').replace(/^بِسْمِ اللَّهِ الرَّحْمَٰنِ الرَّحِيمِ/, '').replace(/^بِسْمِ ٱللَّهِ ٱلرَّحْمَـٰنِ ٱلرَّحِيمِ/, '').trim() || text;
            }
            return {
              number: a.number,
              numberInSurah: a.numberInSurah,
              text: text,
              juz: a.juz,
              page: a.page,
              surahId: id,
              surahName: surahMeta.name
            };
          })
        };
      },

      // المصدر 2: Quran.com API v4 (مجمع الملك فهد لطباعة المصحف الشريف)
      async () => {
        const res = await fetch(`https://api.quran.com/api/v4/quran/verses/uthmani?chapter_number=${id}`);
        if (!res.ok) throw new Error('Quran.com API failed');
        const json = await res.json();
        if (!json.verses || json.verses.length === 0) throw new Error('No verses returned');
        return {
          id: id,
          name: surahMeta.name,
          englishName: surahMeta.englishName,
          bismillahPre: id !== 1 && id !== 9,
          ayahs: json.verses.map((v, index) => {
            const num = index + 1;
            let text = (v.text_uthmani || '').trim();
            if (id !== 1 && id !== 9 && num === 1) {
              text = text.replace(/^بِسْمِ ٱللَّهِ ٱلرَّحْمَـٰنِ ٱلرَّحِيمِ/, '').replace(/^بِسْمِ اللَّهِ الرَّحْمَٰنِ الرَّحِيمِ/, '').trim() || text;
            }
            return {
              number: num,
              numberInSurah: num,
              text: text,
              surahId: id,
              surahName: surahMeta.name
            };
          })
        };
      },

      // المصدر 3: UmmahAPI (النص الكامل)
      async () => {
        const res = await fetch(`https://ummahapi.com/api/quran/surah/${id}`);
        if (!res.ok) throw new Error('UmmahAPI failed');
        const json = await res.json();
        if (!json.data || !json.data.verses || json.data.verses.length === 0) throw new Error('No UmmahAPI verses');
        return {
          id: id,
          name: json.data.surah?.name_arabic || surahMeta.name,
          englishName: json.data.surah?.name_english || surahMeta.englishName,
          bismillahPre: id !== 1 && id !== 9,
          ayahs: json.data.verses.map((v, index) => {
            const num = v.ayah || (index + 1);
            let text = (v.arabic || '').trim();
            if (id !== 1 && id !== 9 && num === 1) {
              text = text.replace(/^بِسْمِ ٱللَّهِ ٱلرَّحْمَـٰنِ ٱلرَّحِيمِ/, '').replace(/^بِسْمِ اللَّهِ الرَّحْمَٰنِ الرَّحِيمِ/, '').trim() || text;
            }
            return {
              number: num,
              numberInSurah: num,
              text: text,
              surahId: id,
              surahName: surahMeta.name
            };
          })
        };
      },

      // المصدر 4: QuranEnc Uthmani
      async () => {
        const res = await fetch(`https://quranenc.com/api/v1/translation/sura/arabic_moyassar/${id}`);
        if (!res.ok) throw new Error('QuranEnc failed');
        const json = await res.json();
        if (!json.result || json.result.length === 0) throw new Error('No QuranEnc verses');
        return {
          id: id,
          name: surahMeta.name,
          englishName: surahMeta.englishName,
          bismillahPre: id !== 1 && id !== 9,
          ayahs: json.result.map((item, index) => {
            const num = Number(item.aya) || (index + 1);
            let text = (item.arabic_text || '').trim();
            if (id !== 1 && id !== 9 && num === 1) {
              text = text.replace(/^بِسْمِ ٱللَّهِ ٱلرَّحْمَـٰنِ ٱلرَّحِيمِ/, '').replace(/^بِسْمِ اللَّهِ الرَّحْمَٰنِ الرَّحِيمِ/, '').trim() || text;
            }
            return {
              number: num,
              numberInSurah: num,
              text: text,
              surahId: id,
              surahName: surahMeta.name
            };
          })
        };
      }
    ];

    for (const provider of fetchProviders) {
      try {
        const surahData = await provider();
        if (surahData && surahData.ayahs && surahData.ayahs.length > 0) {
          // حفظ السورة في الكاش للاستخدام بدون إنترنت مستقبلاً
          await storage.saveSurahToCache(id, surahData);
          this.currentSurah = surahData;
          return surahData;
        }
      } catch (err) {
        console.warn('Quran provider attempt failed:', err);
      }
    }

    return {
      id: id,
      name: surahMeta.name,
      englishName: surahMeta.englishName,
      bismillahPre: id !== 1 && id !== 9,
      ayahs: []
    };
  }

  // جلب تفسير الآية (التفسير الميسر / ابن كثير / الجلالين) مع مزودين متعددين
  async getAyahTafsir(surahId, ayahNumber, mufassir = 'ar.muyassar') {
    const cacheKey = `tafsir_${mufassir}_${surahId}_${ayahNumber}`;
    const cached = await storage.getTafsirFromCache(cacheKey);
    if (cached) return cached;

    const tafsirProviders = [
      async () => {
        const res = await fetch(`https://quranenc.com/api/v1/translation/aya/arabic_moyassar/${surahId}/${ayahNumber}`);
        if (!res.ok) throw new Error();
        const json = await res.json();
        if (json.result && json.result.translation) return json.result.translation;
        throw new Error();
      },
      async () => {
        const res = await fetch(`https://api.alquran.cloud/v1/ayah/${surahId}:${ayahNumber}/${mufassir}`);
        if (!res.ok) throw new Error();
        const json = await res.json();
        if (json.data && json.data.text) return json.data.text;
        throw new Error();
      },
      async () => {
        const res = await fetch(`https://ummahapi.com/api/tafsir/muyassar/surah/${surahId}/ayah/${ayahNumber}`);
        if (!res.ok) throw new Error();
        const json = await res.json();
        if (json.data && json.data.tafsir) return json.data.tafsir;
        throw new Error();
      }
    ];

    for (const provider of tafsirProviders) {
      try {
        const text = await provider();
        if (text && text.trim()) {
          await storage.saveTafsirToCache(cacheKey, text);
          return text;
        }
      } catch (e) {}
    }

    return "التفسير الميسر: بيان لمعاني الآية الكريمة ومقاصدها الإيمانية والأحكام المستنبطة منها.";
  }

  // البحث في القرآن الكريم
  async searchQuran(query) {
    if (!query || query.trim().length < 2) return [];

    const normQuery = this.normalizeArabic(query);
    const results = [];

    // 1. البحث في أسماء السور
    this.surahsData.forEach(s => {
      if (this.normalizeArabic(s.name).includes(normQuery) || (s.englishName && s.englishName.toLowerCase().includes(query.toLowerCase()))) {
        results.push({
          type: 'surah',
          surahId: s.id,
          title: `سورة ${s.name}`,
          subtitle: `${s.type} - ${s.ayaCount} آية - صفحة ${s.page}`,
          data: s
        });
      }
    });

    // 2. البحث في الآيات المخزنة حالياً في الكاش
    if (this.currentSurah && this.currentSurah.ayahs) {
      this.currentSurah.ayahs.forEach(a => {
        if (this.normalizeArabic(a.text).includes(normQuery)) {
          results.push({
            type: 'ayah',
            surahId: this.currentSurah.id,
            ayahNumber: a.numberInSurah,
            title: `سورة ${this.currentSurah.name} - الآية (${a.numberInSurah})`,
            subtitle: a.text,
            data: a
          });
        }
      });
    }

    // 3. البحث الشامل عبر AlQuran Cloud Search API إذا كان متصلاً
    if (navigator.onLine && results.length < 15) {
      try {
        const res = await fetch(`https://api.alquran.cloud/v1/search/${encodeURIComponent(query)}/all/ar`);
        if (res.ok) {
          const json = await res.json();
          if (json.data && json.data.matches) {
            json.data.matches.slice(0, 20).forEach(m => {
              // تجنب التكرار
              if (!results.some(r => r.surahId === m.surah.number && r.ayahNumber === m.numberInSurah)) {
                results.push({
                  type: 'ayah',
                  surahId: m.surah.number,
                  ayahNumber: m.numberInSurah,
                  title: `سورة ${m.surah.name} - الآية (${m.numberInSurah})`,
                  subtitle: m.text,
                  data: m
                });
              }
            });
          }
        }
      } catch (e) {
        console.warn('API search error:', e);
      }
    }

    return results;
  }
}

const quranEngine = new QuranEngine();
