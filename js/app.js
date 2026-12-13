/**
 * التطبيق الرئيسي - نور الإسلام (Noor Al-Islam Main Application Controller)
 * يتحكم في التنقل، واجهات المستخدم، الأحداث، والتحديثات الفورية
 */

// دالة إظهار التنبيهات المنبثقة (Toasts)
function showToast(message, type = 'info') {
  const container = document.getElementById('toast-container');
  if (!container) return;

  const toast = document.createElement('div');
  toast.className = `toast toast-${type}`;
  const icon = type === 'success' ? 'fa-check-circle' : (type === 'warning' ? 'fa-triangle-exclamation' : 'fa-bell');
  toast.innerHTML = `<i class="fas ${icon}"></i> <span>${message}</span>`;

  container.appendChild(toast);

  setTimeout(() => {
    toast.style.opacity = '0';
    toast.style.transform = 'translateX(100%)';
    setTimeout(() => toast.remove(), 300);
  }, 3500);
}

// تسليط الضوء على الآية المقروءة حالياً
function highlightActiveAyah(ayahNumber) {
  document.querySelectorAll('.ayah-span').forEach(el => {
    el.classList.remove('playing');
  });
  const activeEl = document.getElementById(`ayah-${ayahNumber}`);
  if (activeEl) {
    activeEl.classList.add('playing');
    activeEl.scrollIntoView({ behavior: 'smooth', block: 'center' });
  }
}

// قائمة المحافظات والمدن مع الإحداثيات الدقيقة وطريقة الحساب
const CITY_PRESETS = {
  // محافظات مصر
  cairo: { name: 'القاهرة، مصر', lat: 30.0444, lng: 31.2357, method: 'Egypt' },
  alexandria: { name: 'الإسكندرية، مصر', lat: 31.2001, lng: 29.9187, method: 'Egypt' },
  giza: { name: 'الجيزة، مصر', lat: 30.0131, lng: 31.2089, method: 'Egypt' },
  qalyubia: { name: 'القليوبية (بنها)، مصر', lat: 30.4660, lng: 31.1856, method: 'Egypt' },
  dakahlia: { name: 'الدقهلية (المنصورة)، مصر', lat: 31.0409, lng: 31.3785, method: 'Egypt' },
  gharbia: { name: 'الغربية (طنطا)، مصر', lat: 30.7865, lng: 31.0004, method: 'Egypt' },
  sharqia: { name: 'الشرقية (الزقازيق)، مصر', lat: 30.5877, lng: 31.5020, method: 'Egypt' },
  monufia: { name: 'المنوفية (شبين الكوم)، مصر', lat: 30.5522, lng: 30.9916, method: 'Egypt' },
  beheira: { name: 'البحيرة (دمنهور)، مصر', lat: 31.0364, lng: 30.4697, method: 'Egypt' },
  kafr_el_sheikh: { name: 'كفر الشيخ، مصر', lat: 31.1107, lng: 30.9388, method: 'Egypt' },
  damietta: { name: 'دمياط، مصر', lat: 31.4175, lng: 31.8144, method: 'Egypt' },
  port_said: { name: 'بورسعيد، مصر', lat: 31.2653, lng: 32.3019, method: 'Egypt' },
  ismailia: { name: 'الإسماعيلية، مصر', lat: 30.5965, lng: 32.2715, method: 'Egypt' },
  suez: { name: 'السويس، مصر', lat: 29.9668, lng: 32.5498, method: 'Egypt' },
  fayoum: { name: 'الفيوم، مصر', lat: 29.3084, lng: 30.8428, method: 'Egypt' },
  beni_suef: { name: 'بني سويف، مصر', lat: 29.0661, lng: 31.0994, method: 'Egypt' },
  minya: { name: 'المنيا، مصر', lat: 28.1099, lng: 30.7503, method: 'Egypt' },
  asyut: { name: 'أسيوط، مصر', lat: 27.1783, lng: 31.1859, method: 'Egypt' },
  sohag: { name: 'سوهاج، مصر', lat: 26.5569, lng: 31.6948, method: 'Egypt' },
  qena: { name: 'قنا، مصر', lat: 26.1551, lng: 32.7160, method: 'Egypt' },
  luxor: { name: 'الأقصر، مصر', lat: 25.6872, lng: 32.6396, method: 'Egypt' },
  aswan: { name: 'أسوان، مصر', lat: 24.0889, lng: 32.8998, method: 'Egypt' },
  hurghada: { name: 'الغردقة، البحر الأحمر', lat: 27.2579, lng: 33.8116, method: 'Egypt' },
  sharm: { name: 'شرم الشيخ، جنوب سيناء', lat: 27.9158, lng: 34.3299, method: 'Egypt' },
  arish: { name: 'العريش، شمال سيناء', lat: 31.1316, lng: 33.8033, method: 'Egypt' },
  matrouh: { name: 'مرسى مطروح، مصر', lat: 31.3543, lng: 27.2373, method: 'Egypt' },
  kharga: { name: 'الخارجة، الوادي الجديد', lat: 25.4514, lng: 30.5464, method: 'Egypt' },
  // مدن وعواصم إسلامية وعربية
  makkah: { name: 'مكة المكرمة، السعودية', lat: 21.4225, lng: 39.8262, method: 'Makkah' },
  madinah: { name: 'المدينة المنورة، السعودية', lat: 24.4672, lng: 39.6111, method: 'Makkah' },
  riyadh: { name: 'الرياض، السعودية', lat: 24.7136, lng: 46.6753, method: 'Makkah' },
  jeddah: { name: 'جدة، السعودية', lat: 21.4858, lng: 39.1925, method: 'Makkah' },
  jerusalem: { name: 'القدس الشريف، فلسطين', lat: 31.7683, lng: 35.2137, method: 'MWL' },
  gaza: { name: 'غزة، فلسطين', lat: 31.5017, lng: 34.4668, method: 'MWL' },
  dubai: { name: 'دبي، الإمارات', lat: 25.2048, lng: 55.2708, method: 'Gulf' },
  abu_dhabi: { name: 'أبوظبي، الإمارات', lat: 24.4539, lng: 54.3773, method: 'Gulf' },
  doha: { name: 'الدوحة، قطر', lat: 25.2854, lng: 51.5310, method: 'Gulf' },
  kuwait_city: { name: 'الكويت', lat: 29.3759, lng: 47.9774, method: 'Gulf' },
  manama: { name: 'المنامة، البحرين', lat: 26.2285, lng: 50.5860, method: 'Gulf' },
  muscat: { name: 'مسقط، عمان', lat: 23.5880, lng: 58.3829, method: 'Gulf' },
  amman: { name: 'عَمّان، الأردن', lat: 31.9539, lng: 35.9106, method: 'MWL' },
  beirut: { name: 'بيروت، لبنان', lat: 33.8938, lng: 35.5018, method: 'MWL' },
  damascus: { name: 'دمشق، سوريا', lat: 33.5138, lng: 36.2765, method: 'MWL' },
  baghdad: { name: 'بغداد، العراق', lat: 33.3152, lng: 44.3661, method: 'MWL' },
  tripoli: { name: 'طرابلس، ليبيا', lat: 32.8872, lng: 13.1913, method: 'MWL' },
  tunis: { name: 'تونس العاصمة', lat: 36.8065, lng: 10.1815, method: 'MWL' },
  algiers: { name: 'الجزائر العاصمة', lat: 36.7538, lng: 3.0588, method: 'MWL' },
  rabat: { name: 'الرباط، المغرب', lat: 34.0209, lng: -6.8416, method: 'MWL' },
  casablanca: { name: 'الدار البيضاء، المغرب', lat: 33.5731, lng: -7.5898, method: 'MWL' },
  khartoum: { name: 'الخرطوم، السودان', lat: 15.5007, lng: 32.5599, method: 'Egypt' },
  istanbul: { name: 'إسطنبول، تركيا', lat: 41.0082, lng: 28.9784, method: 'MWL' },
  london: { name: 'لندن، بريطانيا', lat: 51.5074, lng: -0.1278, method: 'MWL' },
  paris: { name: 'باريس، فرنسا', lat: 48.8566, lng: 2.3522, method: 'MWL' }
};

class AppController {
  constructor() {
    this.currentTab = 'prayer';
    this.prayerInterval = null;
    this.currentTimings = null;
    this.lastPlayedPrayerKey = null;
  }

  init() {
    this.applySavedTheme();
    this.bindNavigation();
    this.bindSearchModal();
    this.bindNetworkStatus();
    this.initPrayerSection();
    this.initQiblaSection();
    this.initQuranSection();
    this.initAzkarSection();
    this.initSebhaSection();
    this.initHadithSection();
    this.initAsmaAllahSection();
    this.initZakatSection();
    this.initNamesSection();
    this.initRadioSection();
    this.initCalendarSection();
    this.initSettingsSection();
    this.initBookmarksSection();

    // تشغيل التبويب الأولي
    this.switchTab('prayer');
  }

  // تطبيق الثيم المحفوظ
  applySavedTheme() {
    const settings = storage.getSettings();
    document.documentElement.setAttribute('data-theme', settings.theme || 'dark');
  }

  // مراقبة حالة الشبكة (Online / Offline)
  bindNetworkStatus() {
    const badge = document.getElementById('network-status-badge');
    const update = () => {
      if (navigator.onLine) {
        if (badge) {
          badge.className = 'offline-badge';
          badge.innerHTML = '<i class="fas fa-wifi"></i> <span>متصل بالإنترنت</span>';
        }
      } else {
        if (badge) {
          badge.className = 'offline-badge offline-mode';
          badge.innerHTML = '<i class="fas fa-plane"></i> <span>وضع الأوفلاين</span>';
        }
        showToast('أنت تعمل الآن في الوضع المحلي (بدون إنترنت)', 'warning');
      }
    };

    window.addEventListener('online', () => {
      update();
      showToast('تم استعادة الاتصال بالإنترنت', 'success');
      this.initPrayerSection(); // إعادة التحديث
    });
    window.addEventListener('offline', update);
    update();
  }

  // إدارة التنقل بين التبويبات والأقسام ودعم الهاتف
  bindNavigation() {
    const sidebar = document.getElementById('app-sidebar');
    const backdrop = document.getElementById('sidebar-backdrop');
    const closeBtn = document.getElementById('sidebar-close-btn');
    const mobileMenuBtn = document.getElementById('mobile-menu-btn');
    const mobileMoreBtn = document.getElementById('mobile-more-btn');

    const openDrawer = () => {
      if (sidebar) sidebar.classList.add('mobile-open');
      if (backdrop) backdrop.classList.add('active');
    };

    const closeDrawer = () => {
      if (sidebar) sidebar.classList.remove('mobile-open');
      if (backdrop) backdrop.classList.remove('active');
    };

    // روابط السايدبار والشريط السفلي
    const navLinks = document.querySelectorAll('[data-tab]');
    navLinks.forEach(link => {
      link.addEventListener('click', (e) => {
        e.preventDefault();
        const tabId = link.getAttribute('data-tab');
        this.switchTab(tabId);
        closeDrawer();
        // Keep the address bar in sync so a section can be linked and Back works.
        if (window.location.hash !== '#' + tabId) {
          window.history.pushState({ tab: tabId }, '', '#' + tabId);
        }
      });
    });

    // زر القائمة للموبايل
    if (mobileMenuBtn) {
      mobileMenuBtn.addEventListener('click', () => {
        if (sidebar && sidebar.classList.contains('mobile-open')) {
          closeDrawer();
        } else {
          openDrawer();
        }
      });
    }

    if (mobileMoreBtn) {
      mobileMoreBtn.addEventListener('click', (e) => {
        e.preventDefault();
        openDrawer();
      });
    }

    if (closeBtn) {
      closeBtn.addEventListener('click', closeDrawer);
    }

    if (backdrop) {
      backdrop.addEventListener('click', closeDrawer);
    }

    // Back/forward and deep links: the hash decides which section is shown.
    const tabFromHash = () => (window.location.hash || '').replace('#', '');
    window.addEventListener('popstate', () => {
      const t = tabFromHash() || 'prayer';
      if (t !== this.currentTab) this.switchTab(t);
    });
    window.addEventListener('hashchange', () => {
      const t = tabFromHash() || 'prayer';
      if (t !== this.currentTab) this.switchTab(t);
    });
    // Apply a deep link after the app's own startup has picked its default tab.
    const applyHash = () => {
      const t = tabFromHash();
      if (t && t !== this.currentTab) this.switchTab(t);
    };
    setTimeout(applyHash, 0);
    window.addEventListener('load', applyHash);

    // إغلاق النوافذ المنبثقة عند النقر على الخلفية
    document.querySelectorAll('.modal-overlay').forEach(overlay => {
      overlay.addEventListener('click', (e) => {
        if (e.target === overlay) {
          overlay.classList.remove('active');
        }
      });
    });
  }

  switchTab(tabId) {
    this.currentTab = tabId;

    // تحديث التبويبات النشطة
    document.querySelectorAll('[data-tab]').forEach(el => {
      if (el.getAttribute('data-tab') === tabId) {
        el.classList.add('active');
      } else {
        el.classList.remove('active');
      }
    });

    // إظهار القسم المطلوب
    document.querySelectorAll('.page-section').forEach(sec => {
      sec.classList.remove('active');
    });

    const targetSection = document.getElementById(`section-${tabId}`);
    if (targetSection) {
      targetSection.classList.add('active');
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  }

  // =========================================================================
  // 1. قسم مواقيت الصلاة والأذان
  // =========================================================================
  async initPrayerSection() {
    const today = new Date();
    const hijri = prayerEngine.getHijriDateOffline(today);
    
    // تحديث التواريخ في الهيدر والبانر
    const dateHijriEl = document.getElementById('prayer-hijri-date');
    const dateGregorianEl = document.getElementById('prayer-gregorian-date');
    const locationCityEl = document.getElementById('prayer-city-name');
    const locationTextEl = document.getElementById('prayer-location-text');
    
    if (dateHijriEl) dateHijriEl.textContent = hijri.formatted;
    if (dateGregorianEl) {
      dateGregorianEl.textContent = today.toLocaleDateString('ar-EG', {
        weekday: 'long',
        year: 'numeric',
        month: 'long',
        day: 'numeric'
      });
    }

    const settings = storage.getSettings();
    if (locationCityEl) locationCityEl.textContent = settings.cityName || 'القاهرة، مصر';
    if (locationTextEl) locationTextEl.textContent = settings.cityName || 'القاهرة، مصر';

    // جلب المواقيت
    const timings = await prayerEngine.getPrayerTimes(today);
    this.currentTimings = timings;
    this.renderPrayerTimes(timings);
    this.startPrayerCountdown(timings);
    this.bindPrayerSettings();
  }

  bindPrayerSettings() {
    const settings = storage.getSettings();
    
    const voiceSelect = document.getElementById('prayer-setting-adhan-voice');
    const adhanEnabled = document.getElementById('prayer-setting-adhan-enabled');
    const methodSelect = document.getElementById('prayer-setting-method');
    const asrSelect = document.getElementById('prayer-setting-asr-method');
    const btnPreview = document.getElementById('btn-preview-adhan');
    const btnSave = document.getElementById('btn-save-prayer-settings');

    if (voiceSelect) voiceSelect.value = settings.adhanVoice || 'makkah';
    if (adhanEnabled) adhanEnabled.checked = settings.adhanAudioEnabled !== false;
    if (methodSelect) methodSelect.value = settings.prayerMethod || 'Egypt';
    if (asrSelect) asrSelect.value = String(settings.asrMethod || 1);

    // خانات تفعيل الأذان لكل صلاة
    const perPrayer = settings.adhanPerPrayer || { Fajr: true, Dhuhr: true, Asr: true, Maghrib: true, Isha: true };
    ['fajr', 'dhuhr', 'asr', 'maghrib', 'isha'].forEach(p => {
      const el = document.getElementById(`adhan-check-${p}`);
      const capKey = p.charAt(0).toUpperCase() + p.slice(1);
      if (el) el.checked = perPrayer[capKey] !== false;
    });

    // خانات الدقائق
    const offsets = settings.prayerOffsets || {};
    ['fajr', 'sunrise', 'dhuhr', 'asr', 'maghrib', 'isha'].forEach(p => {
      const el = document.getElementById(`offset-${p}`);
      const capKey = p.charAt(0).toUpperCase() + p.slice(1);
      if (el) el.value = offsets[capKey] || 0;
    });

    // زر تجربة الأذان
    if (btnPreview && !btnPreview.hasListener) {
      btnPreview.hasListener = true;
      btnPreview.addEventListener('click', () => {
        const vId = voiceSelect ? voiceSelect.value : 'madinah';
        const isPlaying = prayerEngine.toggleAdhanPreview(vId);
        if (isPlaying) {
          btnPreview.innerHTML = '<i class="fas fa-stop" style="color: var(--accent-rose);"></i> <span>إيقاف صوت الأذان</span>';
          btnPreview.classList.add('btn-primary');
          btnPreview.classList.remove('btn-secondary');
        } else {
          btnPreview.innerHTML = '<i class="fas fa-play"></i> <span>تجربة واستماع للأذان</span>';
          btnPreview.classList.remove('btn-primary');
          btnPreview.classList.add('btn-secondary');
        }
      });
    }

    if (voiceSelect && !voiceSelect.hasListener) {
      voiceSelect.hasListener = true;
      voiceSelect.addEventListener('change', () => {
        if (prayerEngine.isPreviewing) {
          prayerEngine.stopAdhan();
          this.resetAdhanPreviewBtn();
        }
      });
    }

    // زر حفظ الإعدادات
    if (btnSave && !btnSave.hasListener) {
      btnSave.hasListener = true;
      btnSave.addEventListener('click', async () => {
        const updatedOffsets = {
          Fajr: Number(document.getElementById('offset-fajr')?.value) || 0,
          Sunrise: Number(document.getElementById('offset-sunrise')?.value) || 0,
          Dhuhr: Number(document.getElementById('offset-dhuhr')?.value) || 0,
          Asr: Number(document.getElementById('offset-asr')?.value) || 0,
          Maghrib: Number(document.getElementById('offset-maghrib')?.value) || 0,
          Isha: Number(document.getElementById('offset-isha')?.value) || 0
        };

        const updatedPerPrayer = {
          Fajr: document.getElementById('adhan-check-fajr')?.checked ?? true,
          Dhuhr: document.getElementById('adhan-check-dhuhr')?.checked ?? true,
          Asr: document.getElementById('adhan-check-asr')?.checked ?? true,
          Maghrib: document.getElementById('adhan-check-maghrib')?.checked ?? true,
          Isha: document.getElementById('adhan-check-isha')?.checked ?? true
        };

        const newSettings = {
          adhanVoice: voiceSelect ? voiceSelect.value : 'makkah',
          adhanAudioEnabled: adhanEnabled ? adhanEnabled.checked : true,
          prayerMethod: methodSelect ? methodSelect.value : 'Egypt',
          asrMethod: asrSelect ? Number(asrSelect.value) : 1,
          prayerOffsets: updatedOffsets,
          adhanPerPrayer: updatedPerPrayer
        };

        storage.saveSettings(newSettings);
        prayerEngine.stopAdhan();
        if (btnPreview) {
          btnPreview.innerHTML = '<i class="fas fa-play"></i> <span>تجربة واستماع للأذان</span>';
          btnPreview.classList.remove('btn-primary');
          btnPreview.classList.add('btn-secondary');
        }

        await this.initPrayerSection();
        showToast('تم حفظ وتطبيق إعدادات الأذان والمواقيت بنجاح', 'success');
      });
    }
  }

  resetAdhanPreviewBtn() {
    const btn = document.getElementById('btn-preview-adhan');
    if (btn) {
      btn.innerHTML = '<i class="fas fa-play"></i> <span>تجربة واستماع للأذان</span>';
      btn.classList.remove('btn-primary');
      btn.classList.add('btn-secondary');
    }
  }

  renderPrayerTimes(timings) {
    const container = document.getElementById('prayer-cards-container');
    if (!container) return;

    const settings = storage.getSettings();
    const is12h = settings.timeFormat !== '24h';

    const prayers = [
      { name: 'الفجر', key: 'Fajr', icon: 'fa-cloud-sun', time: timings.Fajr },
      { name: 'الشروق', key: 'Sunrise', icon: 'fa-sun', time: timings.Sunrise },
      { name: 'الظهر', key: 'Dhuhr', icon: 'fa-sun', time: timings.Dhuhr },
      { name: 'العصر', key: 'Asr', icon: 'fa-cloud-sun', time: timings.Asr },
      { name: 'المغرب', key: 'Maghrib', icon: 'fa-cloud-moon', time: timings.Maghrib },
      { name: 'العشاء', key: 'Isha', icon: 'fa-moon', time: timings.Isha }
    ];

    const nextInfo = prayerEngine.getNextPrayer(timings);

    container.innerHTML = prayers.map(p => {
      const isNext = nextInfo.nextPrayer.key === p.key;
      const displayTime = prayerEngine.formatTime12(p.time, is12h);
      return `
        <div class="prayer-time-card ${isNext ? 'active-next' : ''}">
          <div class="prayer-card-icon"><i class="fas ${p.icon}"></i></div>
          <div class="prayer-card-name">${p.name}</div>
          <div class="prayer-card-time">${displayTime}</div>
        </div>
      `;
    }).join('');

    // تحديث بانر الصلاة القادمة
    const nextNameEl = document.getElementById('next-prayer-name');
    if (nextNameEl) nextNameEl.textContent = nextInfo.nextPrayer.name;
  }

  startPrayerCountdown(timings) {
    if (this.prayerInterval) clearInterval(this.prayerInterval);

    const updateTicker = () => {
      const nextInfo = prayerEngine.getNextPrayer(timings);
      const countdownEl = document.getElementById('next-prayer-countdown');
      const tickerNameEl = document.getElementById('ticker-prayer-name');
      const tickerCountdownEl = document.getElementById('ticker-countdown');

      const totalSecs = Math.max(0, nextInfo.remainingSeconds);
      const hours = Math.floor(totalSecs / 3600);
      const minutes = Math.floor((totalSecs % 3600) / 60);
      const seconds = totalSecs % 60;

      const formattedTime = `${String(hours).padStart(2, '0')}:${String(minutes).padStart(2, '0')}:${String(seconds).padStart(2, '0')}`;

      // 1. تحديث العد التنازلي في الصفحة الرئيسية
      if (countdownEl) countdownEl.textContent = formattedTime;

      // 2. تحديث شريط التنبيه الدائم في الهيدر (Top Bar Ticker)
      if (tickerNameEl) tickerNameEl.textContent = nextInfo.nextPrayer.name;
      if (tickerCountdownEl) tickerCountdownEl.textContent = formattedTime;

      // 3. تحديث عنوان التبويب في المتصفح باستمرار (Persistent Document Title)
      document.title = `⏳ ${formattedTime} على صلاة ${nextInfo.nextPrayer.name} | نور الإسلام`;

      // 4. تشغيل الأذان التلقائي وإرسال إشعار المتصفح عند حلول وقت الصلاة
      if (totalSecs <= 1) {
        const pKey = nextInfo.nextPrayer.key;
        if (this.lastPlayedPrayerKey !== pKey) {
          this.lastPlayedPrayerKey = pKey;
          const settings = storage.getSettings();
          const isAlertAllowed = settings.adhanPerPrayer ? settings.adhanPerPrayer[pKey] !== false : true;

          if (settings.adhanAudioEnabled !== false && isAlertAllowed && pKey !== 'Sunrise') {
            prayerEngine.playAdhan(settings.adhanVoice);
            showToast(`🕌 حان الآن موعد أذان ${nextInfo.nextPrayer.name}`, 'success');

            // إرسال إشعار سطح المكتب للمتصفح إذا كان مفعلاً
            if ("Notification" in window && Notification.permission === "granted") {
              try {
                new Notification(`🕌 حان الآن موعد أذان ${nextInfo.nextPrayer.name}`, {
                  body: `الله أكبر.. حان وقت صلاة ${nextInfo.nextPrayer.name} حسب توقيت ${settings.cityName || 'موقعك'}`,
                  icon: "favicon.ico"
                });
              } catch (e) {
                console.log('Notification error:', e);
              }
            }
          }
        }
      } else {
        if (totalSecs > 10 && this.lastPlayedPrayerKey === nextInfo.nextPrayer.key) {
          this.lastPlayedPrayerKey = null; // إعادة تعيين القفل بعد مرور دقيقة
        }
      }
    };

    updateTicker();
    this.prayerInterval = setInterval(updateTicker, 1000);
  }

  // =========================================================================
  // تحديد الموقع الجغرافي الدقيق عبر الـ GPS تلقائياً مع دعم الـ IP Fallback
  // =========================================================================
  async requestGPSLocation() {
    showToast('جاري تحديد موقعك الجغرافي الدقيق... 🛰️', 'info');

    // الدالة البديلة لتحديد الموقع عبر عنوان الـ IP تلقائياً إذا تعذر الـ GPS
    const tryIpGeolocation = async () => {
      showToast('جاري تحديد المدينة ومواقيتها تلقائياً عبر شبكة الإنترنت... 🌐', 'info');
      
      // المحاولة الأولى: ipwho.is (يدعم العربية وبدون قيود CORS)
      try {
        const res = await fetch('https://ipwho.is/?lang=ar');
        if (res.ok) {
          const data = await res.json();
          if (data && data.success) {
            const lat = data.latitude;
            const lng = data.longitude;
            const cityName = `${data.city || ''}، ${data.country || ''}`.replace(/^[\s،]+|[\s،]+$/g, '') || 'موقعي الحالي';

            storage.saveSettings({
              latitude: lat,
              longitude: lng,
              cityName: cityName,
              autoLocation: true
            });

            const latInput = document.getElementById('setting-lat');
            const lngInput = document.getElementById('setting-lng');
            const cityInput = document.getElementById('setting-city-name');
            if (latInput) latInput.value = lat.toFixed(4);
            if (lngInput) lngInput.value = lng.toFixed(4);
            if (cityInput) cityInput.value = cityName;

            this.renderQiblaCompass(lat, lng, cityName);
            await this.initPrayerSection();

            showToast(`تم تحديد موقعك ومواقيت الصلاة بنجاح: ${cityName} 📍`, 'success');
            return true;
          }
        }
      } catch (e) {
        console.warn('IP Geolocation 1 failed:', e);
      }

      // المحاولة الثانية: freeipapi.com
      try {
        const res = await fetch('https://freeipapi.com/api/json');
        if (res.ok) {
          const data = await res.json();
          if (data && data.latitude) {
            const lat = data.latitude;
            const lng = data.longitude;
            const cityName = `${data.cityName || ''}، ${data.countryName || ''}`.replace(/^[\s،]+|[\s،]+$/g, '') || 'موقعي الحالي';

            storage.saveSettings({
              latitude: lat,
              longitude: lng,
              cityName: cityName,
              autoLocation: true
            });

            const latInput = document.getElementById('setting-lat');
            const lngInput = document.getElementById('setting-lng');
            const cityInput = document.getElementById('setting-city-name');
            if (latInput) latInput.value = lat.toFixed(4);
            if (lngInput) lngInput.value = lng.toFixed(4);
            if (cityInput) cityInput.value = cityName;

            this.renderQiblaCompass(lat, lng, cityName);
            await this.initPrayerSection();

            showToast(`تم تحديد موقعك ومواقيت الصلاة بنجاح: ${cityName} 📍`, 'success');
            return true;
          }
        }
      } catch (e2) {
        console.warn('IP Geolocation 2 failed:', e2);
      }

      showToast('تعذر التحديد التلقائي، يمكنك اختيار محافظتك مباشرة من القائمة المنسدلة 📍', 'info');
      return false;
    };

    if (!navigator.geolocation) {
      await tryIpGeolocation();
      return;
    }

    navigator.geolocation.getCurrentPosition(
      async (position) => {
        const lat = position.coords.latitude;
        const lng = position.coords.longitude;

        let detectedCity = `${lat.toFixed(2)}°, ${lng.toFixed(2)}°`;

        // إذا كان هناك إنترنت، نجلب اسم المدينة عبر Reverse Geocoding
        if (navigator.onLine) {
          try {
            const res = await fetch(`https://api.bigdatacloud.net/data/reverse-geocode-client?latitude=${lat}&longitude=${lng}&localityLanguage=ar`);
            if (res.ok) {
              const data = await res.json();
              const parts = [data.city || data.locality, data.principalSubdivision, data.countryName].filter(Boolean);
              if (parts.length > 0) {
                detectedCity = parts.slice(0, 2).join('، ');
              }
            }
          } catch (e) {
            console.log('Reverse geocoding error:', e);
          }
        }

        storage.saveSettings({
          latitude: lat,
          longitude: lng,
          cityName: detectedCity,
          autoLocation: true
        });

        // تحديث الحقول في واجهة الإعدادات إذا كانت معروضة
        const latInput = document.getElementById('setting-lat');
        const lngInput = document.getElementById('setting-lng');
        const cityInput = document.getElementById('setting-city-name');
        if (latInput) latInput.value = lat.toFixed(4);
        if (lngInput) lngInput.value = lng.toFixed(4);
        if (cityInput) cityInput.value = detectedCity;

        // تحديث القبلة والمواقيت فوراً
        this.renderQiblaCompass(lat, lng, detectedCity);
        await this.initPrayerSection();

        showToast(`تم تحديد موقعك بدقة بالـ GPS: ${detectedCity} 📍`, 'success');
      },
      async (error) => {
        console.warn('GPS location error, falling back to IP Geolocation:', error);
        await tryIpGeolocation();
      },
      {
        enableHighAccuracy: true,
        timeout: 5000,
        maximumAge: 60000
      }
    );
  }

  // تفعيل إشعارات سطح المكتب
  requestBrowserNotifications() {
    if (!("Notification" in window)) {
      showToast("المتصفح لا يدعم إشعارات سطح المكتب", "warning");
      return;
    }

    Notification.requestPermission().then((permission) => {
      if (permission === "granted") {
        showToast("تم تفعيل إشعارات سطح المكتب لمواقيت الصلاة والأذان 🔔", "success");
        const btn = document.getElementById('btn-enable-browser-notifications');
        if (btn) {
          btn.innerHTML = '<i class="fas fa-check" style="color: var(--accent-green);"></i> <span>إشعارات سطح المكتب مفعلة بنجاح</span>';
          btn.classList.add('btn-primary');
          btn.classList.remove('btn-secondary');
        }
        try {
          new Notification("نور الإسلام 🕌", {
            body: "تم تفعيل التنبيهات الدائمة للصلوات والأذان بنجاح",
            icon: "favicon.ico"
          });
        } catch (e) {}
      } else {
        showToast("تم رفض إذن الإشعارات من المتصفح", "info");
      }
    });
  }

  // =========================================================================
  // 1.1 قسم اتجاه القبلة المشرفة المخصص
  // =========================================================================
  initQiblaSection() {
    const settings = storage.getSettings();
    const lat = settings.latitude || 30.0444;
    const lng = settings.longitude || 31.2357;
    const cityName = settings.cityName || 'القاهرة، مصر';

    this.renderQiblaCompass(lat, lng, cityName);
    this.bindQiblaSensor();

    // زر تحديد موقع القبلة بالـ GPS
    const gpsBtn = document.getElementById('btn-qibla-auto-gps');
    if (gpsBtn && !gpsBtn.hasGpsListener) {
      gpsBtn.hasGpsListener = true;
      gpsBtn.addEventListener('click', () => {
        this.requestGPSLocation();
      });
    }
  }

  renderQiblaCompass(lat, lng, cityName) {
    const qiblaAngle = prayerEngine.calculateQibla(lat, lng);
    const distanceKm = prayerEngine.calculateDistanceToMakkah(lat, lng);
    const cardinalName = prayerEngine.getCompassBearingName(qiblaAngle);

    const degreeEl = document.getElementById('qibla-degree-val');
    const cardinalEl = document.getElementById('qibla-cardinal-direction');
    const distanceEl = document.getElementById('qibla-distance-val');
    const locationEl = document.getElementById('qibla-location-name');
    const needleEl = document.getElementById('qibla-needle');
    const kaabaBadge = document.getElementById('compass-kaaba-badge');

    if (degreeEl) degreeEl.textContent = `${Math.round(qiblaAngle)}°`;
    if (cardinalEl) cardinalEl.textContent = cardinalName;
    if (distanceEl) distanceEl.textContent = `${distanceKm.toLocaleString('ar-EG')} كم`;
    if (locationEl) locationEl.textContent = cityName;
    if (needleEl) needleEl.style.transform = `rotate(${qiblaAngle}deg)`;

    if (kaabaBadge) {
      kaabaBadge.style.transform = `rotate(${qiblaAngle}deg) translateY(-88px) rotate(-${qiblaAngle}deg)`;
    }
  }

  bindQiblaSensor() {
    const btn = document.getElementById('btn-enable-qibla-sensor');
    const statusEl = document.getElementById('qibla-sensor-status');
    if (!btn || btn.hasSensorListener) return;

    btn.hasSensorListener = true;

    const handleOrientation = (event) => {
      let compassHeading = event.webkitCompassHeading || (360 - event.alpha);
      if (compassHeading === undefined || isNaN(compassHeading)) return;

      const settings = storage.getSettings();
      const qiblaAngle = prayerEngine.calculateQibla(settings.latitude || 30.0444, settings.longitude || 31.2357);
      
      const dialEl = document.getElementById('qibla-compass-dial');
      const needleEl = document.getElementById('qibla-needle');

      if (dialEl) dialEl.style.transform = `rotate(${-compassHeading}deg)`;
      if (needleEl) needleEl.style.transform = `rotate(${qiblaAngle - compassHeading}deg)`;

      if (statusEl) {
        statusEl.innerHTML = `<i class="fas fa-satellite" style="color: var(--accent-green);"></i> حساس البوصلة يعمل - زاوية الهاتف: ${Math.round(compassHeading)}°`;
      }
    };

    btn.addEventListener('click', async () => {
      if (typeof DeviceOrientationEvent !== 'undefined' && typeof DeviceOrientationEvent.requestPermission === 'function') {
        try {
          const response = await DeviceOrientationEvent.requestPermission();
          if (response === 'granted') {
            window.addEventListener('deviceorientation', handleOrientation, true);
            btn.innerHTML = '<i class="fas fa-check"></i> الحساس متصل ويعمل';
            btn.classList.add('btn-primary');
            showToast('تم تفعيل حساس بوصلة الهاتف', 'success');
          } else {
            showToast('تم رفض إذن الوصول لحساس البوصلة', 'warning');
          }
        } catch (e) {
          window.addEventListener('deviceorientation', handleOrientation, true);
          showToast('تم تشغيل البوصلة', 'info');
        }
      } else if (window.DeviceOrientationEvent) {
        window.addEventListener('deviceorientation', handleOrientation, true);
        btn.innerHTML = '<i class="fas fa-check"></i> الحساس متصل ويعمل';
        btn.classList.add('btn-primary');
        showToast('تم تفعيل حساس بوصلة الهاتف', 'success');
      } else {
        showToast('حساس البوصلة غير مدعوم على هذا الجهاز', 'info');
      }
    });
  }

  setQuickCity(cityName, lat, lng) {
    storage.saveSettings({
      cityName: cityName,
      latitude: lat,
      longitude: lng
    });

    this.initPrayerSection();
    this.initQiblaSection();
    showToast(`تم ضبط الموقع والقبلة على: ${cityName}`, 'success');
  }

  // =========================================================================
  // 2. قسم القرآن الكريم والمصحف
  // =========================================================================
  initQuranSection() {
    this.updateLastReadUI();
    this.populateRecitersDropdowns();
    this.renderSurahsList();
    this.bindQuranSearch();
    this.bindMushafControls();
  }

  // تعبئة ومزامنة جميع القوائم المنسدلة لاختيار الشيخ والقارئ مع التصنيف الذكي
  populateRecitersDropdowns() {
    const settings = storage.getSettings();
    const currentReciter = settings.defaultReciter || 'Alafasy_128kbps';

    const mainSelect = document.getElementById('quran-main-reciter-select');
    const mushafSelect = document.getElementById('mushaf-reciter-select');
    const settingSelect = document.getElementById('setting-default-reciter');

    // تصنيف وترتيب القراء
    const categoriesMap = {};
    QURAN_RECITERS.forEach(r => {
      const cat = r.category || 'مشاهير القراء';
      if (!categoriesMap[cat]) categoriesMap[cat] = [];
      categoriesMap[cat].push(r);
    });

    const categoryLabels = {
      'أئمة الحرمين الشريفين': '🕋 أئمة الحرمين الشريفين',
      'عمالقة التلاوة الكلاسيكية': '🎙️ عمالقة ورواد التلاوة',
      'مشاهير القراء المعاصرين': '🌟 مشاهير القراء والتلاوات الخاشعة',
      'الروايات والقراءات الأخرى': '📖 الروايات والقراءات (ورش، قالون، الدوري، السوسي)'
    };

    let optionsHtml = '';
    for (const [catName, reciters] of Object.entries(categoriesMap)) {
      const label = categoryLabels[catName] || catName;
      optionsHtml += `<optgroup label="${label}">`;
      reciters.forEach(r => {
        optionsHtml += `<option value="${r.subFolder}" ${r.subFolder === currentReciter ? 'selected' : ''}>${r.name}</option>`;
      });
      optionsHtml += `</optgroup>`;
    }

    const bindReciterChange = (selectEl) => {
      if (!selectEl) return;
      selectEl.innerHTML = optionsHtml;
      selectEl.value = currentReciter;

      if (!selectEl.hasReciterListener) {
        selectEl.hasReciterListener = true;
        selectEl.addEventListener('change', (e) => {
          const val = e.target.value;
          storage.saveSettings({ defaultReciter: val });

          // مزامنة جميع القوائم المنسدلة الأخرى
          if (mainSelect && mainSelect !== selectEl) mainSelect.value = val;
          if (mushafSelect && mushafSelect !== selectEl) mushafSelect.value = val;
          if (settingSelect && settingSelect !== selectEl) settingSelect.value = val;

          const reciterObj = QURAN_RECITERS.find(r => r.subFolder === val);
          const rName = reciterObj ? reciterObj.name : val;
          showToast(`تم اختيار القارئ: ${rName} 🎙️`, 'success');

          // إذا كانت هناك سورة تعمل حالياً في المشغل، نقوم بإعادة تشغيلها بصوت الشيخ الجديد مباشرة
          if (audioPlayer.currentType === 'surah' && audioPlayer.currentMetadata && audioPlayer.isPlaying) {
            audioPlayer.playFullSurah(audioPlayer.currentMetadata.surahId, val, audioPlayer.currentMetadata.title);
          }
        });
      }
    };

    if (mainSelect) bindReciterChange(mainSelect);
    if (mushafSelect) bindReciterChange(mushafSelect);
    if (settingSelect) bindReciterChange(settingSelect);
  }

  updateLastReadUI() {
    const last = storage.getLastRead();
    const lastReadEl = document.getElementById('last-read-name');
    if (lastReadEl && last && last.surahName) {
      lastReadEl.textContent = last.surahName;
    }
  }

  renderSurahsList(filterType = 'all', query = '') {
    const container = document.getElementById('surahs-grid');
    if (!container) return;

    let list = QURAN_SURAS;
    if (filterType === 'مكية' || filterType === 'مدنية') {
      list = list.filter(s => s.type === filterType);
    }
    if (query.trim() !== '') {
      const norm = quranEngine.normalizeArabic(query);
      list = list.filter(s => quranEngine.normalizeArabic(s.name).includes(norm) || s.englishName.toLowerCase().includes(query.toLowerCase()));
    }

    container.innerHTML = list.map(s => `
      <div class="surah-card" onclick="app.openSurah(${s.id})">
        <div class="surah-number-badge">${s.id}</div>
        <div class="surah-meta">
          <div class="surah-name">سورة ${s.name}</div>
          <div class="surah-details">
            <span class="surah-type-badge ${s.type}">${s.type}</span>
            <span><i class="fas fa-list-ol"></i> ${s.ayaCount} آية</span>
            <span><i class="fas fa-book-open"></i> ص ${s.page}</span>
          </div>
        </div>
        <button class="btn btn-secondary btn-icon" title="استماع للسورة" onclick="event.stopPropagation(); app.playSurahAudio(${s.id}, '${s.name}')">
          <i class="fas fa-play"></i>
        </button>
      </div>
    `).join('');
  }

  bindQuranSearch() {
    const searchInput = document.getElementById('quran-search-input');
    if (searchInput) {
      searchInput.addEventListener('input', (e) => {
        this.renderSurahsList('all', e.target.value);
      });
    }

    const filterPills = document.querySelectorAll('.quran-filter-pill');
    filterPills.forEach(pill => {
      pill.addEventListener('click', () => {
        filterPills.forEach(p => p.classList.remove('active'));
        pill.classList.add('active');
        const type = pill.getAttribute('data-filter');
        this.renderSurahsList(type);
      });
    });
  }

  async openSurah(surahId) {
    const surahView = document.getElementById('mushaf-reader-view');
    const surahsListView = document.getElementById('surahs-list-view');

    if (surahsListView) surahsListView.style.display = 'none';
    if (surahView) surahView.style.display = 'block';

    const loadingSpinner = document.getElementById('mushaf-loading');
    if (loadingSpinner) loadingSpinner.style.display = 'block';

    const surah = await quranEngine.loadSurah(surahId);

    if (loadingSpinner) loadingSpinner.style.display = 'none';

    // حفظ وتحديث موضع آخر قراءة
    storage.saveLastRead(surah.id, 1, surah.name);
    this.updateLastReadUI();

    this.renderMushaf(surah);
  }

  closeMushafView() {
    const surahView = document.getElementById('mushaf-reader-view');
    const surahsListView = document.getElementById('surahs-list-view');
    if (surahView) surahView.style.display = 'none';
    if (surahsListView) surahsListView.style.display = 'block';
  }

  renderMushaf(surah) {
    const titleEl = document.getElementById('mushaf-surah-title');
    const bismillahEl = document.getElementById('mushaf-bismillah');
    const contentEl = document.getElementById('mushaf-text-container');

    if (titleEl) titleEl.textContent = `سورة ${surah.name}`;
    if (bismillahEl) {
      bismillahEl.style.display = (surah.id === 1 || surah.id === 9) ? 'none' : 'block';
    }

    if (contentEl) {
      if (surah.ayahs && surah.ayahs.length > 0) {
        contentEl.innerHTML = surah.ayahs.map(a => `
          <span class="ayah-span" id="ayah-${a.numberInSurah}" onclick="app.openAyahOptions(${surah.id}, ${a.numberInSurah}, '${encodeURIComponent(a.text)}')">
            ${a.text} <span class="ayah-ornament">${a.numberInSurah}</span>
          </span>
        `).join(' ');
      } else {
        contentEl.innerHTML = `
          <div style="text-align: center; padding: 40px;">
            <p style="color: var(--text-muted); font-size: 1.1rem; margin-bottom: 16px;">تعذر تحميل نص السورة حالياً</p>
            <button class="btn btn-primary" onclick="app.openSurah(${surah.id})">
              <i class="fas fa-rotate"></i> إعادة المحاولة
            </button>
          </div>
        `;
      }
    }
  }

  bindMushafControls() {
    // تكبير وتصغير الخط
    const settings = storage.getSettings();
    let currentFontSize = settings.quranFontSize || 24;

    const applyFontSize = (size) => {
      const container = document.getElementById('mushaf-text-container');
      if (container) container.style.fontSize = `${size}px`;
      storage.saveSettings({ quranFontSize: size });
    };

    const zoomIn = document.getElementById('font-zoom-in');
    const zoomOut = document.getElementById('font-zoom-out');

    if (zoomIn) zoomIn.addEventListener('click', () => {
      if (currentFontSize < 40) {
        currentFontSize += 2;
        applyFontSize(currentFontSize);
      }
    });

    if (zoomOut) zoomOut.addEventListener('click', () => {
      if (currentFontSize > 16) {
        currentFontSize -= 2;
        applyFontSize(currentFontSize);
      }
    });
  }

  playSurahAudio(surahId, surahName) {
    const settings = storage.getSettings();
    audioPlayer.playFullSurah(surahId, settings.defaultReciter || 'Alafasy_128kbps', surahName);
  }

  playAyahAudio(surahId, ayahNumber, surahName) {
    if (!quranEngine.currentSurah || !quranEngine.currentSurah.ayahs) return;
    const settings = storage.getSettings();
    const index = quranEngine.currentSurah.ayahs.findIndex(a => a.numberInSurah === ayahNumber);
    if (index > -1) {
      audioPlayer.playAyahQueue(quranEngine.currentSurah.ayahs, index, settings.defaultReciter, surahName || quranEngine.currentSurah.name);
    }
  }

  openAyahOptions(surahId, ayahNumber, encodedText) {
    const text = decodeURIComponent(encodedText);
    const modal = document.getElementById('ayah-modal');
    const textEl = document.getElementById('modal-ayah-text');
    const tafsirBtn = document.getElementById('modal-tafsir-btn');
    const playBtn = document.getElementById('modal-play-btn');
    const copyBtn = document.getElementById('modal-copy-btn');
    const bookmarkBtn = document.getElementById('modal-bookmark-btn');

    if (textEl) textEl.textContent = text;

    if (playBtn) {
      playBtn.onclick = () => {
        this.playAyahAudio(surahId, ayahNumber);
        this.closeModal('ayah-modal');
      };
    }

    if (tafsirBtn) {
      tafsirBtn.onclick = async () => {
        this.closeModal('ayah-modal');
        this.openTafsirModal(surahId, ayahNumber, text);
      };
    }

    if (copyBtn) {
      copyBtn.onclick = () => {
        navigator.clipboard.writeText(text);
        showToast('تم نسخ الآية الكريمة', 'success');
        this.closeModal('ayah-modal');
      };
    }

    if (bookmarkBtn) {
      const isSaved = storage.isBookmarked('ayahs', `${surahId}_${ayahNumber}`);
      bookmarkBtn.innerHTML = isSaved ? '<i class="fas fa-bookmark"></i> إزالة من الفواصل' : '<i class="far fa-bookmark"></i> حفظ في الفواصل';
      bookmarkBtn.onclick = () => {
        storage.toggleBookmark('ayahs', {
          id: `${surahId}_${ayahNumber}`,
          surahId: surahId,
          ayahNumber: ayahNumber,
          text: text,
          title: `سورة ${quranEngine.currentSurah ? quranEngine.currentSurah.name : surahId} - آية ${ayahNumber}`
        });
        showToast(isSaved ? 'تمت الإزالة من الفواصل' : 'تم الحفظ في الفواصل والعلامات', 'success');
        this.closeModal('ayah-modal');
      };
    }

    if (modal) modal.classList.add('active');
  }

  async openTafsirModal(surahId, ayahNumber, ayahText) {
    const modal = document.getElementById('tafsir-modal');
    const textEl = document.getElementById('tafsir-ayah-text');
    const contentEl = document.getElementById('tafsir-content-text');

    if (textEl) textEl.textContent = ayahText;
    if (contentEl) contentEl.innerHTML = '<div class="loading-box"><i class="fas fa-spinner fa-spin"></i> جاري تحميل التفسير...</div>';

    if (modal) modal.classList.add('active');

    const tafsirText = await quranEngine.getAyahTafsir(surahId, ayahNumber);
    if (contentEl) contentEl.textContent = tafsirText;
  }

  // =========================================================================
  // 3. قسم الأذكار والمسبحة الإلكترونية
  // =========================================================================
  initAzkarSection() {
    this.renderAzkarCategories();
    this.renderAzkarList('sabah');
  }

  renderAzkarCategories() {
    const container = document.getElementById('azkar-categories-bar');
    if (!container) return;

    container.innerHTML = AZKAR_CATEGORIES.map(cat => `
      <div class="filter-tab ${cat.id === 'sabah' ? 'active' : ''}" data-azkar-cat="${cat.id}">
        <i class="fas ${cat.icon}" style="color: ${cat.color}; margin-left: 6px;"></i> ${cat.name}
      </div>
    `).join('');

    container.querySelectorAll('[data-azkar-cat]').forEach(el => {
      el.addEventListener('click', () => {
        container.querySelectorAll('.filter-tab').forEach(t => t.classList.remove('active'));
        el.classList.add('active');
        const catId = el.getAttribute('data-azkar-cat');
        this.renderAzkarList(catId);
      });
    });
  }

  renderAzkarList(categoryId) {
    const container = document.getElementById('azkar-items-container');
    if (!container) return;

    const items = AZKAR_ITEMS[categoryId] || [];
    const progress = storage.getAzkarProgress(categoryId);

    container.innerHTML = items.map(item => {
      const doneCount = progress.counts[item.id] || 0;
      const isCompleted = doneCount >= item.count;
      const remaining = item.count - doneCount;

      return `
        <div class="zikr-card ${isCompleted ? 'completed' : ''}" id="zikr-card-${item.id}" onclick="app.clickZikr('${categoryId}', '${item.id}', ${item.count})">
          <div class="zikr-text">${item.text}</div>
          ${item.fadl ? `<div class="zikr-fadl"><i class="fas fa-star" style="color: var(--accent-gold); margin-left: 4px;"></i> ${item.fadl}</div>` : ''}
          <div class="zikr-counter-btn">
            <span>${isCompleted ? 'تم بحمد الله' : 'اضغط للتسبيح'}</span>
            <div class="zikr-count-pill" id="zikr-count-${item.id}">
              ${isCompleted ? '<i class="fas fa-check"></i>' : remaining}
            </div>
          </div>
        </div>
      `;
    }).join('');
  }

  clickZikr(category, zikrId, maxCount) {
    if (navigator.vibrate) {
      try { navigator.vibrate(20); } catch(e) {}
    }
    const done = azkarEngine.handleZikrClick(category, zikrId, maxCount);
    const card = document.getElementById(`zikr-card-${zikrId}`);
    const pill = document.getElementById(`zikr-count-${zikrId}`);

    if (done >= maxCount) {
      if (card) card.classList.add('completed');
      if (pill) pill.innerHTML = '<i class="fas fa-check"></i>';
      if (navigator.vibrate) {
        try { navigator.vibrate([35, 50, 35]); } catch(e) {}
      }
    } else {
      if (pill) pill.textContent = maxCount - done;
    }
  }

  resetCurrentAzkar(category) {
    storage.resetAzkarProgress(category);
    this.renderAzkarList(category);
    showToast('تمت إعادة ضبط عداد الأذكار', 'info');
  }

  // =========================================================================
  // 4. السبحة الإلكترونية
  // =========================================================================
  initSebhaSection() {
    this.updateSebhaDisplay();

    const sebhaDisplay = document.getElementById('sebha-dial-btn');
    if (sebhaDisplay) {
      sebhaDisplay.addEventListener('click', () => {
        if (navigator.vibrate) {
          try { navigator.vibrate(22); } catch(e) {}
        }
        azkarEngine.clickSebha();
        this.updateSebhaDisplay();
      });
    }

    const resetBtn = document.getElementById('sebha-reset-btn');
    if (resetBtn) {
      resetBtn.addEventListener('click', () => {
        azkarEngine.resetSebha();
        this.updateSebhaDisplay();
      });
    }

    const zikrSelect = document.getElementById('sebha-zikr-select');
    if (zikrSelect) {
      const sebhaData = storage.getSebhaData();
      zikrSelect.innerHTML = sebhaData.customAzkar.map(z => `
        <option value="${z}" ${z === sebhaData.selectedZikr ? 'selected' : ''}>${z}</option>
      `).join('');

      zikrSelect.addEventListener('change', (e) => {
        azkarEngine.setSebhaZikr(e.target.value);
        this.updateSebhaDisplay();
      });
    }

    const targetSelect = document.getElementById('sebha-target-select');
    if (targetSelect) {
      targetSelect.addEventListener('change', (e) => {
        azkarEngine.setSebhaTarget(e.target.value);
        this.updateSebhaDisplay();
      });
    }
  }

  updateSebhaDisplay() {
    const data = storage.getSebhaData();
    const countEl = document.getElementById('sebha-current-count');
    const totalEl = document.getElementById('sebha-total-count');
    const roundsEl = document.getElementById('sebha-rounds-count');
    const zikrTextEl = document.getElementById('sebha-active-text');

    if (countEl) countEl.textContent = data.currentCount;
    if (totalEl) totalEl.textContent = data.totalLifetimeCount;
    if (roundsEl) roundsEl.textContent = data.rounds;
    if (zikrTextEl) zikrTextEl.textContent = data.selectedZikr;
  }

  // =========================================================================
  // 5. الحديث الشريف
  // =========================================================================
  initHadithSection() {
    this.renderHadithList();
    const searchInput = document.getElementById('hadith-search-input');
    if (searchInput) {
      searchInput.addEventListener('input', (e) => {
        this.renderHadithList(e.target.value);
      });
    }
  }

  renderHadithList(query = '') {
    const container = document.getElementById('hadith-list-container');
    if (!container) return;

    const list = hadithEngine.search(query);
    container.innerHTML = list.map(h => `
      <div class="card hadith-card" style="margin-bottom: 20px;">
        <div style="display: flex; align-items: center; justify-content: space-between; margin-bottom: 12px;">
          <h3 style="color: var(--accent-gold-light); font-size: 1.15rem;">${h.title}</h3>
          <span style="font-size: 0.8rem; color: var(--text-muted);">${h.source}</span>
        </div>
        <div style="font-size: 0.9rem; color: var(--text-secondary); margin-bottom: 10px;">
          <i class="fas fa-user-pen" style="color: var(--accent-gold); margin-left: 6px;"></i> راوي الحديث: ${h.rawi}
        </div>
        <div style="font-size: 1.15rem; line-height: 1.8; margin-bottom: 14px; font-family: var(--font-quran); color: var(--text-primary); background: rgba(0,0,0,0.2); padding: 16px; border-radius: var(--radius-md); border-right: 4px solid var(--accent-gold);">
          ${h.matn}
        </div>
        <div style="font-size: 0.9rem; color: var(--text-muted); line-height: 1.6; border-top: 1px dashed var(--border-light); padding-top: 10px;">
          <strong style="color: var(--accent-gold);">الشرح والفائدة:</strong> ${h.explanation}
        </div>
        <div style="display: flex; gap: 10px; margin-top: 14px;">
          <button class="btn btn-secondary btn-icon" title="نسخ الحديث" onclick="navigator.clipboard.writeText('${h.matn.replace(/'/g, "\\'")}'); showToast('تم نسخ الحديث', 'success');">
            <i class="fas fa-copy"></i>
          </button>
        </div>
      </div>
    `).join('');
  }

  // =========================================================================
  // 6. أسماء الله الحسنى
  // =========================================================================
  initAsmaAllahSection() {
    this.renderAsmaAllah();
    const searchInput = document.getElementById('asma-search-input');
    if (searchInput) {
      searchInput.addEventListener('input', (e) => {
        this.renderAsmaAllah(e.target.value);
      });
    }
  }

  renderAsmaAllah(query = '') {
    const container = document.getElementById('asma-grid-container');
    if (!container) return;

    const list = namesEngine.searchAsma(query);
    container.innerHTML = list.map(item => `
      <div class="name-card" onclick="app.openAsmaModal(${item.id})">
        <span class="name-number">${item.id}</span>
        <div class="name-arabic">${item.name}</div>
        <div class="name-meaning">${item.meaning}</div>
      </div>
    `).join('');
  }

  openAsmaModal(id) {
    const item = namesEngine.getAllAsma().find(a => a.id === id);
    if (!item) return;

    const modal = document.getElementById('asma-modal');
    const titleEl = document.getElementById('asma-modal-title');
    const meaningEl = document.getElementById('asma-modal-meaning');

    if (titleEl) titleEl.textContent = item.name;
    if (meaningEl) meaningEl.textContent = item.meaning;
    if (modal) modal.classList.add('active');
  }

  // =========================================================================
  // 7. حاسبة الزكاة
  // =========================================================================
  initZakatSection() {
    const inputs = [
      'zakat-cash', 'zakat-gold-24', 'zakat-gold-21', 'zakat-gold-18',
      'zakat-silver', 'zakat-trade', 'zakat-owed-to-you', 'zakat-debts',
      'zakat-gold-price'
    ];

    inputs.forEach(id => {
      const el = document.getElementById(id);
      if (el) {
        el.addEventListener('input', () => this.calculateZakat());
      }
    });

    this.calculateZakat();
  }

  calculateZakat() {
    const getVal = (id) => Number(document.getElementById(id)?.value || 0);

    const result = zakatEngine.calculate({
      cash: getVal('zakat-cash'),
      gold24Grams: getVal('zakat-gold-24'),
      gold21Grams: getVal('zakat-gold-21'),
      gold18Grams: getVal('zakat-gold-18'),
      silverGrams: getVal('zakat-silver'),
      tradeAssets: getVal('zakat-trade'),
      debtsOwedToYou: getVal('zakat-owed-to-you'),
      debtsYouOwe: getVal('zakat-debts'),
      goldPricePerGram24: getVal('zakat-gold-price') || 3500
    });

    const dueEl = document.getElementById('zakat-total-due');
    const netEl = document.getElementById('zakat-net-wealth');
    const nisabEl = document.getElementById('zakat-nisab-val');
    const statusEl = document.getElementById('zakat-status-badge');

    if (dueEl) dueEl.textContent = `${result.totalZakatDue.toLocaleString('ar-EG', { maximumFractionDigits: 2 })}`;
    if (netEl) netEl.textContent = `${result.netAssets.toLocaleString('ar-EG')} ج.م / ر.س`;
    if (nisabEl) nisabEl.textContent = `${result.nisabValue.toLocaleString('ar-EG')} ج.م / ر.س`;

    if (statusEl) {
      if (result.isEligible) {
        statusEl.className = 'offline-badge';
        statusEl.style.background = 'rgba(16, 185, 129, 0.2)';
        statusEl.style.color = 'var(--accent-green)';
        statusEl.innerHTML = '<i class="fas fa-check-circle"></i> بلغ المال النصاب وتجب فيه الزكاة';
      } else {
        statusEl.className = 'offline-badge offline-mode';
        statusEl.innerHTML = '<i class="fas fa-info-circle"></i> لم يبلغ النصاب الشرعي بعد';
      }
    }
  }

  // =========================================================================
  // 8. معجم الأسماء الإسلامية
  // =========================================================================
  initNamesSection() {
    this.renderIslamicNames('all');

    const searchInput = document.getElementById('names-search-input');
    if (searchInput) {
      searchInput.addEventListener('input', (e) => {
        const activeFilter = document.querySelector('.names-gender-pill.active')?.getAttribute('data-gender') || 'all';
        this.renderIslamicNames(activeFilter, e.target.value);
      });
    }

    document.querySelectorAll('.names-gender-pill').forEach(pill => {
      pill.addEventListener('click', () => {
        document.querySelectorAll('.names-gender-pill').forEach(p => p.classList.remove('active'));
        pill.classList.add('active');
        const gender = pill.getAttribute('data-gender');
        const query = document.getElementById('names-search-input')?.value || '';
        this.renderIslamicNames(gender, query);
      });
    });
  }

  renderIslamicNames(gender = 'all', query = '') {
    const container = document.getElementById('islamic-names-grid');
    if (!container) return;

    const list = namesEngine.getIslamicNames(gender, query);
    container.innerHTML = list.map(n => `
      <div class="card" style="display: flex; flex-direction: column; justify-content: space-between; gap: 8px;">
        <div style="display: flex; align-items: center; justify-content: space-between;">
          <h3 style="color: var(--accent-gold-light); font-size: 1.3rem; font-family: var(--font-quran);">${n.name}</h3>
          <span class="offline-badge" style="${n.gender === 'boy' ? 'background: rgba(56, 189, 248, 0.15); color: #38bdf8;' : 'background: rgba(244, 63, 94, 0.15); color: #f43f5e;'}">
            ${n.gender === 'boy' ? 'ولد 👦' : 'بنت 👧'}
          </span>
        </div>
        <p style="font-size: 0.9rem; color: var(--text-secondary); line-height: 1.6;">${n.meaning}</p>
        <span style="font-size: 0.75rem; color: var(--text-muted);"><i class="fas fa-globe"></i> الأصل: ${n.origin}</span>
      </div>
    `).join('');
  }

  // =========================================================================
  // 9. إذاعات القرآن والبث الحي
  // =========================================================================
  initRadioSection() {
    this.renderRadios('all');
    this.renderLiveTV();

    const searchInput = document.getElementById('radio-search-input');
    if (searchInput) {
      searchInput.addEventListener('input', (e) => {
        this.renderRadios('all', e.target.value);
      });
    }

    document.querySelectorAll('.radio-filter-pill').forEach(pill => {
      pill.addEventListener('click', () => {
        document.querySelectorAll('.radio-filter-pill').forEach(p => p.classList.remove('active'));
        pill.classList.add('active');
        this.renderRadios(pill.getAttribute('data-filter'));
      });
    });
  }

  renderRadios(category = 'all', query = '') {
    const container = document.getElementById('radios-grid');
    if (!container) return;

    const list = radioTVEngine.getRadios(category, query);
    container.innerHTML = list.map(r => {
      const isCurrent = audioPlayer.currentType === 'radio' && audioPlayer.activeRadioObj && audioPlayer.activeRadioObj.id === r.id;
      const isPlaying = isCurrent && audioPlayer.isPlaying;
      const isLoading = isCurrent && audioPlayer.isLoading;

      return `
        <div class="card radio-card ${isCurrent ? 'active-playing' : ''}" id="radio-card-${r.id}" onclick="app.toggleRadioStation('${r.id}')" style="display: flex; align-items: center; justify-content: space-between; gap: 14px; cursor: pointer; border-color: ${isCurrent ? 'var(--accent-gold)' : 'var(--border-color)'};">
          <div style="display: flex; align-items: center; gap: 14px;">
            <div class="player-artwork" style="${isCurrent ? 'background: linear-gradient(135deg, var(--accent-green), #059669); color: #fff;' : ''}">
              <i class="fas ${r.logo || 'fa-radio'}"></i>
            </div>
            <div>
              <div style="display: flex; align-items: center; gap: 8px;">
                <h4 style="color: var(--accent-gold-light); font-size: 1rem; margin-bottom: 2px;">${r.name}</h4>
                ${isCurrent ? `<span class="offline-badge" style="background: rgba(16,185,129,0.2); color: var(--accent-green); font-size: 0.7rem; padding: 2px 6px;">${isLoading ? 'جاري الاتصال...' : 'يعمل الآن 🔴'}</span>` : ''}
              </div>
              <span style="font-size: 0.8rem; color: var(--text-muted);">${r.category} - ${r.country}</span>
            </div>
          </div>
          <button class="btn btn-primary btn-icon" style="flex-shrink: 0;" onclick="event.stopPropagation(); app.toggleRadioStation('${r.id}')">
            <i class="fas ${isLoading ? 'fa-spinner fa-spin' : (isPlaying ? 'fa-pause' : 'fa-play')}"></i>
          </button>
        </div>
      `;
    }).join('');
  }

  toggleRadioStation(radioId) {
    const list = radioTVEngine.getRadios('all');
    const radio = list.find(r => r.id === radioId);
    if (!radio) return;

    if (audioPlayer.currentType === 'radio' && audioPlayer.activeRadioObj && audioPlayer.activeRadioObj.id === radio.id) {
      audioPlayer.togglePlay();
    } else {
      audioPlayer.playRadio(radio);
    }
    this.updateRadioCardsActiveState();
  }

  updateRadioCardsActiveState() {
    const activeCategory = document.querySelector('.radio-filter-pill.active')?.getAttribute('data-filter') || 'all';
    const query = document.getElementById('radio-search-input')?.value || '';
    this.renderRadios(activeCategory, query);
  }

  renderLiveTV() {
    const container = document.getElementById('live-tv-container');
    if (!container) return;

    const list = radioTVEngine.getLiveTV();
    container.innerHTML = list.map(tv => `
      <div class="card" style="margin-bottom: 20px;">
        <div style="display: flex; align-items: center; justify-content: space-between; margin-bottom: 12px;">
          <h3 style="color: var(--accent-gold-light); font-size: 1.15rem;">${tv.title}</h3>
          <span class="offline-badge">${tv.badge}</span>
        </div>
        <p style="font-size: 0.85rem; color: var(--text-muted); margin-bottom: 14px;">${tv.description}</p>
        <div style="position: relative; padding-bottom: 56.25%; height: 0; overflow: hidden; border-radius: var(--radius-lg); background: #000; border: 1px solid var(--border-color);">
          <iframe src="${tv.embedUrl}" style="position: absolute; top: 0; left: 0; width: 100%; height: 100%; border: none;" allowfullscreen loading="lazy"></iframe>
        </div>
      </div>
    `).join('');
  }

  // =========================================================================
  // 10. التقويم الهجري والمناسبات
  // =========================================================================
  initCalendarSection() {
    const monthsContainer = document.getElementById('hijri-months-list');
    const eventsContainer = document.getElementById('islamic-events-list');

    if (monthsContainer) {
      monthsContainer.innerHTML = ISLAMIC_MONTHS.map(m => `
        <div class="card" style="padding: 16px;">
          <div style="display: flex; align-items: center; justify-content: space-between; margin-bottom: 6px;">
            <h4 style="color: var(--accent-gold-light); font-size: 1.1rem; font-family: var(--font-quran);">${m.number}. شهر ${m.name}</h4>
          </div>
          <p style="font-size: 0.85rem; color: var(--text-secondary);">${m.meaning}</p>
        </div>
      `).join('');
    }

    if (eventsContainer) {
      eventsContainer.innerHTML = ISLAMIC_EVENTS.map(e => `
        <div class="card" style="padding: 18px; margin-bottom: 14px; border-right: 4px solid var(--accent-gold);">
          <div style="display: flex; align-items: center; justify-content: space-between; margin-bottom: 6px;">
            <h4 style="color: var(--accent-gold-light); font-size: 1.1rem;">${e.name}</h4>
            <span class="offline-badge">${e.day} ${ISLAMIC_MONTHS[e.month - 1].name}</span>
          </div>
          <p style="font-size: 0.85rem; color: var(--text-muted);">${e.description}</p>
        </div>
      `).join('');
    }
  }

  // =========================================================================
  // 11. الإعدادات وإدارة التخزين
  // =========================================================================
  initSettingsSection() {
    const settings = storage.getSettings();

    // 1. قارئ القرآن الافتراضي
    this.populateRecitersDropdowns();
    const reciterSelect = document.getElementById('setting-default-reciter');

    // 2. الثيمات والمظهر
    const themeSelect = document.getElementById('setting-theme');
    if (themeSelect) {
      themeSelect.value = settings.theme || 'dark';
      themeSelect.addEventListener('change', (e) => {
        storage.saveSettings({ theme: e.target.value });
        this.applySavedTheme();
        showToast('تم تحديث مظهر التطبيق', 'success');
      });
    }

    // 3. طريقة حساب الصلاة
    const methodSelect = document.getElementById('setting-prayer-method');
    if (methodSelect) {
      methodSelect.value = settings.prayerMethod || 'Egypt';
    }

    // 4. المذهب الفقهي لصلاة العصر
    const asrSelect = document.getElementById('prayer-setting-asr-method');
    if (asrSelect) {
      asrSelect.value = String(settings.asrMethod || 1);
    }

    // 5. صوت الأذان وتفعيل التنبيه التلقائي
    const voiceSelect = document.getElementById('prayer-setting-adhan-voice');
    const adhanEnabled = document.getElementById('prayer-setting-adhan-enabled');
    if (voiceSelect) voiceSelect.value = settings.adhanVoice || 'madinah';
    if (adhanEnabled) adhanEnabled.checked = settings.adhanAudioEnabled !== false;

    // 6. خانات التنبيه لكل صلاة
    const perPrayer = settings.adhanPerPrayer || { Fajr: true, Dhuhr: true, Asr: true, Maghrib: true, Isha: true };
    ['fajr', 'dhuhr', 'asr', 'maghrib', 'isha'].forEach(p => {
      const el = document.getElementById(`adhan-check-${p}`);
      const capKey = p.charAt(0).toUpperCase() + p.slice(1);
      if (el) el.checked = perPrayer[capKey] !== false;
    });

    // 7. خانات تقديم وتأخير الدقائق
    const offsets = settings.prayerOffsets || {};
    ['fajr', 'sunrise', 'dhuhr', 'asr', 'maghrib', 'isha'].forEach(p => {
      const el = document.getElementById(`offset-${p}`);
      const capKey = p.charAt(0).toUpperCase() + p.slice(1);
      if (el) el.value = offsets[capKey] || 0;
    });

    // 8. إحداثيات المدينة
    const cityInput = document.getElementById('setting-city-name');
    const latInput = document.getElementById('setting-lat');
    const lngInput = document.getElementById('setting-lng');
    const cityPresetSelect = document.getElementById('setting-city-preset');

    if (cityInput) cityInput.value = settings.cityName || 'القاهرة، مصر';
    if (latInput) latInput.value = settings.latitude || 30.0444;
    if (lngInput) lngInput.value = settings.longitude || 31.2357;

    // القائمة المنسدلة للمحافظات والمدن السريعة
    if (cityPresetSelect && !cityPresetSelect.hasListener) {
      cityPresetSelect.hasListener = true;
      cityPresetSelect.addEventListener('change', (e) => {
        const cityKey = e.target.value;
        if (cityKey && CITY_PRESETS[cityKey]) {
          const item = CITY_PRESETS[cityKey];
          if (cityInput) cityInput.value = item.name;
          if (latInput) latInput.value = item.lat;
          if (lngInput) lngInput.value = item.lng;
          if (methodSelect && item.method) methodSelect.value = item.method;

          storage.saveSettings({
            cityName: item.name,
            latitude: item.lat,
            longitude: item.lng,
            prayerMethod: item.method || 'Egypt'
          });

          this.renderQiblaCompass(item.lat, item.lng, item.name);
          this.initPrayerSection();
          showToast(`تم ضبط الموقع والمواقيت على: ${item.name} 📍`, 'success');
        }
      });
    }

    // 9. التوقيت الصيفي وتنسيق 12 ساعة
    const dstCheck = document.getElementById('setting-daylight-saving');
    const timeFormatSelect = document.getElementById('setting-time-format');

    if (dstCheck) {
      dstCheck.checked = settings.daylightSaving === true;
      if (!dstCheck.hasListener) {
        dstCheck.hasListener = true;
        dstCheck.addEventListener('change', (e) => {
          storage.saveSettings({ daylightSaving: e.target.checked });
          this.initPrayerSection();
          showToast(e.target.checked ? 'تم تفعيل التوقيت الصيفي (+1 ساعة) ☀️' : 'تم إلغاء التوقيت الصيفي (التوقيت الشتوي القياسي) ❄️', 'success');
        });
      }
    }

    if (timeFormatSelect) {
      timeFormatSelect.value = settings.timeFormat || '12h';
      if (!timeFormatSelect.hasListener) {
        timeFormatSelect.hasListener = true;
        timeFormatSelect.addEventListener('change', (e) => {
          storage.saveSettings({ timeFormat: e.target.value });
          this.initPrayerSection();
          showToast(e.target.value === '12h' ? 'تم ضبط الوقت بنظام 12 ساعة (ص / م)' : 'تم ضبط الوقت بنظام 24 ساعة', 'info');
        });
      }
    }

    // 10. زر تجربة الأذان
    const btnPreview = document.getElementById('btn-preview-adhan');
    if (btnPreview && !btnPreview.hasSettingsListener) {
      btnPreview.hasSettingsListener = true;
      btnPreview.addEventListener('click', () => {
        const vId = voiceSelect ? voiceSelect.value : 'madinah';
        const isPlaying = prayerEngine.toggleAdhanPreview(vId);
        if (isPlaying) {
          btnPreview.innerHTML = '<i class="fas fa-stop" style="color: var(--accent-rose);"></i> <span>إيقاف صوت الأذان</span>';
          btnPreview.classList.add('btn-primary');
          btnPreview.classList.remove('btn-secondary');
        } else {
          btnPreview.innerHTML = '<i class="fas fa-play"></i> <span>تجربة واستماع للأذان</span>';
          btnPreview.classList.remove('btn-primary');
          btnPreview.classList.add('btn-secondary');
        }
      });
    }

    // 11. زر تفعيل إشعارات المتصفح
    const btnNotif = document.getElementById('btn-enable-browser-notifications');
    if (btnNotif && !btnNotif.hasListener) {
      btnNotif.hasListener = true;
      btnNotif.addEventListener('click', () => {
        this.requestBrowserNotifications();
      });
    }

    // 12. زر تحديد الموقع بالـ GPS في الإعدادات
    const autoLocBtn = document.getElementById('setting-auto-gps');
    if (autoLocBtn && !autoLocBtn.hasGpsListener) {
      autoLocBtn.hasGpsListener = true;
      autoLocBtn.addEventListener('click', () => {
        this.requestGPSLocation();
      });
    }

    // 13. زر حفظ وتطبيق كافة الإعدادات
    const saveAllBtn = document.getElementById('btn-save-all-settings');
    if (saveAllBtn && !saveAllBtn.hasListener) {
      saveAllBtn.hasListener = true;
      saveAllBtn.addEventListener('click', async () => {
        const updatedOffsets = {
          Fajr: Number(document.getElementById('offset-fajr')?.value) || 0,
          Sunrise: Number(document.getElementById('offset-sunrise')?.value) || 0,
          Dhuhr: Number(document.getElementById('offset-dhuhr')?.value) || 0,
          Asr: Number(document.getElementById('offset-asr')?.value) || 0,
          Maghrib: Number(document.getElementById('offset-maghrib')?.value) || 0,
          Isha: Number(document.getElementById('offset-isha')?.value) || 0
        };

        const updatedPerPrayer = {
          Fajr: document.getElementById('adhan-check-fajr')?.checked ?? true,
          Dhuhr: document.getElementById('adhan-check-dhuhr')?.checked ?? true,
          Asr: document.getElementById('adhan-check-asr')?.checked ?? true,
          Maghrib: document.getElementById('adhan-check-maghrib')?.checked ?? true,
          Isha: document.getElementById('adhan-check-isha')?.checked ?? true
        };

        const newSettings = {
          defaultReciter: reciterSelect ? reciterSelect.value : 'Alafasy_128kbps',
          theme: themeSelect ? themeSelect.value : 'dark',
          adhanVoice: voiceSelect ? voiceSelect.value : 'madinah',
          adhanAudioEnabled: adhanEnabled ? adhanEnabled.checked : true,
          prayerMethod: methodSelect ? methodSelect.value : 'Egypt',
          asrMethod: asrSelect ? Number(asrSelect.value) : 1,
          cityName: cityInput ? cityInput.value : 'القاهرة، مصر',
          latitude: latInput ? Number(latInput.value) : 30.0444,
          longitude: lngInput ? Number(lngInput.value) : 31.2357,
          daylightSaving: dstCheck ? dstCheck.checked : false,
          timeFormat: timeFormatSelect ? timeFormatSelect.value : '12h',
          prayerOffsets: updatedOffsets,
          adhanPerPrayer: updatedPerPrayer
        };

        storage.saveSettings(newSettings);
        prayerEngine.stopAdhan();
        this.resetAdhanPreviewBtn();

        this.applySavedTheme();
        this.renderQiblaCompass(newSettings.latitude, newSettings.longitude, newSettings.cityName);
        await this.initPrayerSection();

        showToast('تم حفظ وتطبيق كافة الإعدادات بنجاح ✅', 'success');
      });
    }

    // 14. مسح الذاكرة المؤقتة بالكامل
    const clearCacheBtn = document.getElementById('setting-clear-cache');
    if (clearCacheBtn && !clearCacheBtn.hasListener) {
      clearCacheBtn.hasListener = true;
      clearCacheBtn.addEventListener('click', async () => {
        if (confirm('هل أنت متأكد من رغبتك في تفريغ الذاكرة المؤقتة وإعادة ضبط الإعدادات؟')) {
          await storage.clearAllCache();
          showToast('تم تفريغ الذاكرة المؤقتة وإعادة التعيين', 'success');
          setTimeout(() => location.reload(), 800);
        }
      });
    }
  }

  // =========================================================================
  // 12. الفواصل والعلامات المرجعية (Bookmarks)
  // =========================================================================
  initBookmarksSection() {
    this.renderBookmarks();
  }

  renderBookmarks() {
    const container = document.getElementById('bookmarks-list-container');
    if (!container) return;

    const bookmarks = storage.getBookmarks();
    const ayahs = bookmarks.ayahs || [];

    if (ayahs.length === 0) {
      container.innerHTML = `
        <div style="text-align: center; padding: 48px; color: var(--text-muted);">
          <i class="fas fa-bookmark" style="font-size: 3rem; margin-bottom: 16px; opacity: 0.3;"></i>
          <p>لا توجد فواصل أو علامات مرجعية محفوظة حتى الآن.</p>
        </div>
      `;
      return;
    }

    container.innerHTML = ayahs.map(b => `
      <div class="card" style="margin-bottom: 16px; display: flex; align-items: center; justify-content: space-between;">
        <div>
          <h4 style="color: var(--accent-gold-light); font-size: 1.1rem; margin-bottom: 6px;">${b.title}</h4>
          <p style="font-size: 0.95rem; font-family: var(--font-quran); color: var(--text-secondary);">${b.text}</p>
        </div>
        <div style="display: flex; gap: 10px;">
          <button class="btn btn-primary btn-icon" onclick="app.openSurah(${b.surahId})">
            <i class="fas fa-book-open"></i>
          </button>
          <button class="btn btn-secondary btn-icon" onclick="storage.toggleBookmark('ayahs', { id: '${b.id}' }); app.renderBookmarks(); showToast('تم الحذف من الفواصل', 'info');">
            <i class="fas fa-trash"></i>
          </button>
        </div>
      </div>
    `).join('');
  }

  // =========================================================================
  // 13. نافذة البحث الشاملة (Search Modal)
  // =========================================================================
  bindSearchModal() {
    const modal = document.getElementById('global-search-modal');
    const triggers = document.querySelectorAll('.search-trigger-btn');
    const searchInput = document.getElementById('global-search-input');
    const resultsContainer = document.getElementById('global-search-results');

    triggers.forEach(btn => {
      btn.addEventListener('click', () => {
        if (modal) {
          modal.classList.add('active');
          if (searchInput) {
            searchInput.focus();
            searchInput.value = '';
          }
          if (resultsContainer) resultsContainer.innerHTML = '<div style="text-align: center; padding: 24px; color: var(--text-muted);">ابدأ بكتابة كلمة للبحث في القرآن والحديث والأسماء...</div>';
        }
      });
    });

    // اختصار لوحة المفاتيح Ctrl+K
    window.addEventListener('keydown', (e) => {
      if ((e.ctrlKey || e.metaKey) && e.key === 'k') {
        e.preventDefault();
        if (modal) {
          modal.classList.add('active');
          if (searchInput) searchInput.focus();
        }
      }
      if (e.key === 'Escape') {
        this.closeAllModals();
      }
    });

    if (searchInput) {
      searchInput.addEventListener('input', async (e) => {
        const val = e.target.value.trim();
        if (val.length < 2) {
          resultsContainer.innerHTML = '<div style="text-align: center; padding: 24px; color: var(--text-muted);">اكتب حرفين على الأقل للبحث...</div>';
          return;
        }

        resultsContainer.innerHTML = '<div style="text-align: center; padding: 24px;"><i class="fas fa-spinner fa-spin"></i> جاري البحث...</div>';

        const quranResults = await quranEngine.searchQuran(val);
        const hadithResults = hadithEngine.search(val);
        const asmaResults = namesEngine.searchAsma(val);

        let html = '';

        if (quranResults.length > 0) {
          html += '<h4 style="color: var(--accent-gold); margin: 12px 0 8px 0; font-size: 0.9rem;"><i class="fas fa-book-quran"></i> القرآن الكريم</h4>';
          html += quranResults.slice(0, 5).map(r => `
            <div class="card" style="padding: 12px; margin-bottom: 8px; cursor: pointer;" onclick="app.openSurah(${r.surahId}); app.closeModal('global-search-modal');">
              <div style="font-weight: 700; color: var(--accent-gold-light);">${r.title}</div>
              <div style="font-size: 0.85rem; color: var(--text-secondary);">${r.subtitle}</div>
            </div>
          `).join('');
        }

        if (hadithResults.length > 0) {
          html += '<h4 style="color: var(--accent-gold); margin: 16px 0 8px 0; font-size: 0.9rem;"><i class="fas fa-scroll"></i> الحديث الشريف</h4>';
          html += hadithResults.slice(0, 3).map(h => `
            <div class="card" style="padding: 12px; margin-bottom: 8px; cursor: pointer;" onclick="app.switchTab('hadith'); app.closeModal('global-search-modal');">
              <div style="font-weight: 700; color: var(--accent-gold-light);">${h.title}</div>
              <div style="font-size: 0.85rem; color: var(--text-muted);">${h.source}</div>
            </div>
          `).join('');
        }

        if (asmaResults.length > 0) {
          html += '<h4 style="color: var(--accent-gold); margin: 16px 0 8px 0; font-size: 0.9rem;"><i class="fas fa-kaaba"></i> أسماء الله الحسنى</h4>';
          html += asmaResults.slice(0, 3).map(a => `
            <div class="card" style="padding: 12px; margin-bottom: 8px; cursor: pointer;" onclick="app.openAsmaModal(${a.id}); app.closeModal('global-search-modal');">
              <div style="font-weight: 700; color: var(--accent-gold-light);">${a.name}</div>
              <div style="font-size: 0.85rem; color: var(--text-secondary);">${a.meaning}</div>
            </div>
          `).join('');
        }

        if (!html) {
          html = '<div style="text-align: center; padding: 24px; color: var(--text-muted);">لم يتم العثور على نتائج مطابقة.</div>';
        }

        resultsContainer.innerHTML = html;
      });
    }
  }

  openModal(modalId) {
    const modal = document.getElementById(modalId);
    if (modal) {
      modal.classList.add('active');
      if (modalId === 'global-search-modal') {
        const input = document.getElementById('global-search-input');
        if (input) setTimeout(() => input.focus(), 150);
      }
    }
  }

  closeModal(modalId) {
    const modal = document.getElementById(modalId);
    if (modal) modal.classList.remove('active');
  }

  closeAllModals() {
    document.querySelectorAll('.modal-overlay').forEach(m => m.classList.remove('active'));
  }
}

const app = new AppController();

// بدء تشغيل التطبيق عند اكتمال تحميل الصفحة
document.addEventListener('DOMContentLoaded', () => {
  app.init();
});
