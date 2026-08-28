/**
 * محرك التخزين المحلي وإدارة الحالة (Offline-First Storage Engine)
 * يستخدم LocalStorage و IndexedDB لضمان عمل التطبيق 100% بدون إنترنت
 */

const STORAGE_KEYS = {
  SETTINGS: 'noor_settings',
  BOOKMARKS: 'noor_bookmarks',
  SEBHA: 'noor_sebha_stats',
  QURAN_CACHE: 'noor_quran_cache_',
  TAFSIR_CACHE: 'noor_tafsir_cache_',
  PRAYER_CACHE: 'noor_prayer_cache',
  AZKAR_PROGRESS: 'noor_azkar_progress',
  LAST_READ: 'noor_last_read'
};

class StorageEngine {
  constructor() {
    this.dbName = 'NoorAlIslamDB';
    this.dbVersion = 1;
    this.db = null;
    this.initIndexedDB();
  }

  // تهيئة قاعدة بيانات IndexedDB
  initIndexedDB() {
    return new Promise((resolve, reject) => {
      if (!('indexedDB' in window)) {
        console.warn('IndexedDB not supported, falling back to LocalStorage');
        resolve(null);
        return;
      }

      const request = indexedDB.open(this.dbName, this.dbVersion);

      request.onupgradeneeded = (event) => {
        const db = event.target.result;
        if (!db.objectStoreNames.contains('surahs')) {
          db.createObjectStore('surahs', { keyPath: 'id' });
        }
        if (!db.objectStoreNames.contains('tafsir')) {
          db.createObjectStore('tafsir', { keyPath: 'key' });
        }
        if (!db.objectStoreNames.contains('audioBlobs')) {
          db.createObjectStore('audioBlobs', { keyPath: 'url' });
        }
      };

      request.onsuccess = (event) => {
        this.db = event.target.result;
        resolve(this.db);
      };

      request.onerror = (event) => {
        console.error('IndexedDB Error:', event.target.error);
        resolve(null);
      };
    });
  }

  // حفظ واسترجاع الإعدادات
  getSettings() {
    const defaultSettings = {
      theme: 'dark', // dark | light | emerald | royal
      fontFamily: 'Amiri', // Amiri | Cairo | Scheherazade
      quranFontSize: 24, // px
      defaultReciter: 'Alafasy_128kbps',
      prayerMethod: 'Egypt', // Egypt | MWL | Makkah | Karachi | ISNA | Tehran | Gulf
      asrMethod: 1, // 1 شافعي/جمهور, 2 حنفي
      latitude: 30.0444, // Cairo default
      longitude: 31.2357,
      cityName: 'القاهرة، مصر',
      autoLocation: false,
      adhanAudioEnabled: true,
      adhanVoice: 'madinah', // madinah | makkah | aqsa | abdulbasit | egypt_cairo | shuaisha
      adhanPerPrayer: {
        Fajr: true,
        Dhuhr: true,
        Asr: true,
        Maghrib: true,
        Isha: true
      },
      prayerOffsets: {
        Fajr: 0,
        Sunrise: 0,
        Dhuhr: 0,
        Asr: 0,
        Maghrib: 0,
        Isha: 0
      },
      hapticFeedback: true,
      soundFeedback: true,
      offlineOnly: false,
      timeFormat: '12h', // '12h' (ص/م) | '24h'
      daylightSaving: false // التوقيت الصيفي (+1 ساعة)
    };

    try {
      const stored = localStorage.getItem(STORAGE_KEYS.SETTINGS);
      return stored ? { ...defaultSettings, ...JSON.parse(stored) } : defaultSettings;
    } catch (e) {
      return defaultSettings;
    }
  }

  saveSettings(newSettings) {
    try {
      const current = this.getSettings();
      const merged = { ...current, ...newSettings };
      localStorage.setItem(STORAGE_KEYS.SETTINGS, JSON.stringify(merged));
      return merged;
    } catch (e) {
      console.error('Error saving settings:', e);
    }
  }

  // إدارة المفضلة والعلامات المرجعية (Bookmarks)
  getBookmarks() {
    try {
      const stored = localStorage.getItem(STORAGE_KEYS.BOOKMARKS);
      return stored ? JSON.parse(stored) : { ayahs: [], surahs: [], hadiths: [], azkar: [] };
    } catch (e) {
      return { ayahs: [], surahs: [], hadiths: [], azkar: [] };
    }
  }

  toggleBookmark(type, item) {
    const bookmarks = this.getBookmarks();
    if (!bookmarks[type]) bookmarks[type] = [];

    const existingIndex = bookmarks[type].findIndex(b => b.id === item.id);
    let isAdded = false;

    if (existingIndex > -1) {
      bookmarks[type].splice(existingIndex, 1);
      isAdded = false;
    } else {
      bookmarks[type].unshift({
        ...item,
        savedAt: new Date().toISOString()
      });
      isAdded = true;
    }

    localStorage.setItem(STORAGE_KEYS.BOOKMARKS, JSON.stringify(bookmarks));
    return isAdded;
  }

  isBookmarked(type, id) {
    const bookmarks = this.getBookmarks();
    if (!bookmarks[type]) return false;
    return bookmarks[type].some(b => b.id === id);
  }

  // حفظ آخر موضع قراءة (Last Read Position)
  saveLastRead(surahId, ayahNumber, surahName) {
    const data = {
      surahId: Number(surahId),
      ayahNumber: Number(ayahNumber),
      surahName: surahName,
      timestamp: Date.now()
    };
    localStorage.setItem(STORAGE_KEYS.LAST_READ, JSON.stringify(data));
    return data;
  }

  getLastRead() {
    try {
      const stored = localStorage.getItem(STORAGE_KEYS.LAST_READ);
      return stored ? JSON.parse(stored) : { surahId: 1, ayahNumber: 1, surahName: "الفاتحة", timestamp: Date.now() };
    } catch (e) {
      return { surahId: 1, ayahNumber: 1, surahName: "الفاتحة", timestamp: Date.now() };
    }
  }

  // إدارة عداد السبحة الإلكترونية
  getSebhaData() {
    const defaultData = {
      currentCount: 0,
      totalLifetimeCount: 0,
      selectedZikr: 'سُبْحَانَ اللَّهِ',
      target: 33,
      rounds: 0,
      customAzkar: [
        'سُبْحَانَ اللَّهِ',
        'الْحَمْدُ لِلَّهِ',
        'لاَ إِلَهَ إِلاَّ اللَّهُ',
        'اللَّهُ أَكْبَرُ',
        'أَسْتَغْفِرُ اللَّهَ وَأَتُوبُ إِلَيْهِ',
        'لاَ حَوْلَ وَلاَ قُوَّةَ إِلاَّ بِاللَّهِ',
        'اللَّهُمَّ صَلِّ وَسَلِّمْ عَلَى نَبِيِّنَا مُحَمَّدٍ',
        'سُبْحَانَ اللَّهِ وَبِحَمْدِهِ سُبْحَانَ اللَّهِ الْعَظِيمِ',
        'لاَ إِلَهَ إِلاَّ أَنْتَ سُبْحَانَكَ إِنِّي كُنْتُ مِنَ الظَّالِمِينَ'
      ]
    };

    try {
      const stored = localStorage.getItem(STORAGE_KEYS.SEBHA);
      return stored ? { ...defaultData, ...JSON.parse(stored) } : defaultData;
    } catch (e) {
      return defaultData;
    }
  }

  saveSebhaData(data) {
    try {
      const current = this.getSebhaData();
      const updated = { ...current, ...data };
      localStorage.setItem(STORAGE_KEYS.SEBHA, JSON.stringify(updated));
      return updated;
    } catch (e) {
      console.error('Error saving sebha data:', e);
    }
  }

  // إدارة تقدم الأذكار اليومية
  getAzkarProgress(category) {
    try {
      const stored = localStorage.getItem(`${STORAGE_KEYS.AZKAR_PROGRESS}_${category}`);
      const today = new Date().toDateString();
      if (!stored) return { date: today, counts: {} };

      const parsed = JSON.parse(stored);
      if (parsed.date !== today) {
        return { date: today, counts: {} }; // إعادة تصفير يومي تلقائي
      }
      return parsed;
    } catch (e) {
      return { date: new Date().toDateString(), counts: {} };
    }
  }

  saveAzkarProgress(category, zikrId, count) {
    const progress = this.getAzkarProgress(category);
    progress.counts[zikrId] = count;
    localStorage.setItem(`${STORAGE_KEYS.AZKAR_PROGRESS}_${category}`, JSON.stringify(progress));
  }

  resetAzkarProgress(category) {
    const progress = { date: new Date().toDateString(), counts: {} };
    localStorage.setItem(`${STORAGE_KEYS.AZKAR_PROGRESS}_${category}`, JSON.stringify(progress));
    return progress;
  }

  // التخزين المؤقت للسور (Caching Quran Surahs)
  async saveSurahToCache(surahId, surahData) {
    // 1. التخزين في IndexedDB إن توفر
    if (this.db) {
      return new Promise((resolve) => {
        try {
          const tx = this.db.transaction('surahs', 'readwrite');
          const store = tx.objectStore('surahs');
          store.put({ id: Number(surahId), data: surahData, timestamp: Date.now() });
          tx.oncomplete = () => resolve(true);
          tx.onerror = () => resolve(false);
        } catch (e) {
          resolve(false);
        }
      });
    }

    // 2. كاش احتياطي في LocalStorage
    try {
      localStorage.setItem(`${STORAGE_KEYS.QURAN_CACHE}${surahId}`, JSON.stringify({
        id: Number(surahId),
        data: surahData,
        timestamp: Date.now()
      }));
      return true;
    } catch (e) {
      console.warn('LocalStorage full or error caching surah:', e);
      return false;
    }
  }

  async getSurahFromCache(surahId) {
    const id = Number(surahId);

    const isValidSurah = (s) => {
      return s && s.ayahs && s.ayahs.length > 0 && !s.ayahs[0].text.includes('يرجى الاتصال') && !s.ayahs[0].text.includes('آية كريمة رقم');
    };

    // فحص العينات الأولية المضمنة أوفلاين
    if (typeof OFFLINE_QURAN_SAMPLES !== 'undefined' && OFFLINE_QURAN_SAMPLES[id]) {
      if (isValidSurah(OFFLINE_QURAN_SAMPLES[id])) {
        return OFFLINE_QURAN_SAMPLES[id];
      }
    }

    // فحص IndexedDB
    if (this.db) {
      const dbResult = await new Promise((resolve) => {
        try {
          const tx = this.db.transaction('surahs', 'readonly');
          const store = tx.objectStore('surahs');
          const request = store.get(id);
          request.onsuccess = () => resolve(request.result ? request.result.data : null);
          request.onerror = () => resolve(null);
        } catch (e) {
          resolve(null);
        }
      });
      if (isValidSurah(dbResult)) return dbResult;
    }

    // فحص LocalStorage
    try {
      const item = localStorage.getItem(`${STORAGE_KEYS.QURAN_CACHE}${id}`);
      if (item) {
        const parsed = JSON.parse(item).data;
        if (isValidSurah(parsed)) {
          return parsed;
        } else {
          localStorage.removeItem(`${STORAGE_KEYS.QURAN_CACHE}${id}`);
        }
      }
      return null;
    } catch (e) {
      return null;
    }
  }

  // كاش التفسير
  async saveTafsirToCache(key, content) {
    if (this.db) {
      return new Promise((resolve) => {
        try {
          const tx = this.db.transaction('tafsir', 'readwrite');
          const store = tx.objectStore('tafsir');
          store.put({ key, content, timestamp: Date.now() });
          tx.oncomplete = () => resolve(true);
          tx.onerror = () => resolve(false);
        } catch (e) {
          resolve(false);
        }
      });
    }
  }

  async getTafsirFromCache(key) {
    if (this.db) {
      return new Promise((resolve) => {
        try {
          const tx = this.db.transaction('tafsir', 'readonly');
          const store = tx.objectStore('tafsir');
          const request = store.get(key);
          request.onsuccess = () => resolve(request.result ? request.result.content : null);
          request.onerror = () => resolve(null);
        } catch (e) {
          resolve(null);
        }
      });
    }
    return null;
  }

  // مسح الذاكرة المؤقتة بالكامل
  async clearAllCache() {
    // إبقاء الإعدادات والمفضلة ومسح الكاش فقط
    const settings = this.getSettings();
    const bookmarks = this.getBookmarks();
    const sebha = this.getSebhaData();

    localStorage.clear();

    this.saveSettings(settings);
    localStorage.setItem(STORAGE_KEYS.BOOKMARKS, JSON.stringify(bookmarks));
    this.saveSebhaData(sebha);

    if (this.db) {
      try {
        const tx = this.db.transaction(['surahs', 'tafsir'], 'readwrite');
        tx.objectStore('surahs').clear();
        tx.objectStore('tafsir').clear();
      } catch (e) {
        console.error('Error clearing indexedDB:', e);
      }
    }
  }
}

const storage = new StorageEngine();
