/**
 * محرك حساب مواقيت الصلاة والقبلة والتقويم الهجري وأصوات الأذان
 * يدعم العمل 100% بدون إنترنت بحسابات فلكية دقيقة مع إمكانية المزامنة مع AlAdhan API
 */

const ADHAN_VOICES = [
  {
    id: "madinah",
    name: "أذان المسجد النبوي الشريف (المدينة المنورة)",
    reciter: "مؤذنو المسجد النبوي",
    url: "https://cdn.jsdelivr.net/gh/Kiwifu/adhan-mp3@main/Adhan_Al_Haram_Al_Madani_-_Al_Madinah_1_(%D8%A3%D8%B0%D8%A7%D9%86_%D8%A7%D9%84%D8%AD%D8%B1%D9%85_%D8%A7%D9%84%D9%85%D8%AF%D9%86%D9%8A_-_%D8%A7%D9%84%D9%85%D8%AF%D9%8A%D9%86%D8%A9_%D8%A7%D9%84%D9%85%D9%86%D9%88%D8%B1%D8%A9).mp3",
    fallbackUrls: [
      "https://raw.githubusercontent.com/Kiwifu/adhan-mp3/main/Adhan_Al_Haram_Al_Madani_-_Al_Madinah_1_(%D8%A3%D8%B0%D8%A7%D9%86_%D8%A7%D9%84%D8%AD%D8%B1%D9%85_%D8%A7%D9%84%D9%85%D8%AF%D9%86%D9%8A_-_%D8%A7%D9%84%D9%85%D8%AF%D9%8A%D9%86%D8%A9_%D8%A7%D9%84%D9%85%D9%86%D9%88%D8%B1%D8%A9).mp3",
      "https://cdn.jsdelivr.net/gh/Kiwifu/adhan-mp3@main/Adhan_Al_Haram_Al_Madani_-_Al_Madinah_2_(%D8%A3%D8%B0%D8%A7%D9%86_%D8%A7%D9%84%D8%AD%D8%B1%D9%85_%D8%A7%D9%84%D9%85%D8%AF%D9%86%D9%8A_-_%D8%A7%D9%84%D9%85%D8%AF%D9%8A%D9%86%D8%A9_%D8%A7%D9%84%D9%85%D9%86%D9%88%D8%B1%D8%A9).mp3"
    ],
    badge: "المدينة المنورة 🕌"
  },
  {
    id: "makkah",
    name: "أذان المسجد الحرام (مكة المكرمة)",
    reciter: "مؤذنو الحرم المكي",
    url: "https://cdn.jsdelivr.net/gh/Kiwifu/adhan-mp3@main/Adhan_Al_Haram_Al_Madani_-_Al_Madinah_2_(%D8%A3%D8%B0%D8%A7%D9%86_%D8%A7%D9%84%D8%AD%D8%B1%D9%85_%D8%A7%D9%84%D9%85%D8%AF%D9%86%D9%8A_-_%D8%A7%D9%84%D9%85%D8%AF%D9%8A%D9%86%D8%A9_%D8%A7%D9%84%D9%85%D9%86%D9%88%D8%B1%D8%A9).mp3",
    fallbackUrls: [
      "https://raw.githubusercontent.com/Kiwifu/adhan-mp3/main/Adhan_Al_Haram_Al_Madani_-_Al_Madinah_2_(%D8%A3%D8%B0%D8%A7%D9%86_%D8%A7%D9%84%D8%AD%D8%B1%D9%85_%D8%A7%D9%84%D9%85%D8%AF%D9%86%D9%8A_-_%D8%A7%D9%84%D9%85%D8%AF%D9%8A%D9%86%D8%A9_%D8%A7%D9%84%D9%85%D9%86%D9%88%D8%B1%D8%A9).mp3"
    ],
    badge: "مكة المكرمة 🕋"
  },
  {
    id: "aqsa",
    name: "أذان المسجد الأقصى المبارك (القدس الشريف)",
    reciter: "مؤذنو المسجد الأقصى",
    url: "https://cdn.jsdelivr.net/gh/Kiwifu/adhan-mp3@main/Adhan_Al_Aqsa_-_Jerusalem_(%D8%A3%D8%B0%D8%A7%D9%86_%D8%A7%D9%84%D9%85%D8%B3%D8%AC%D8%AF_%D8%A7%D9%84%D8%A3%D9%82%D8%B5%D9%89_-_%D8%A7%D9%84%D9%82%D8%AF%D8%B3).mp3",
    fallbackUrls: [
      "https://raw.githubusercontent.com/Kiwifu/adhan-mp3/main/Adhan_Al_Aqsa_-_Jerusalem_(%D8%A3%D8%B0%D8%A7%D9%86_%D8%A7%D9%84%D9%85%D8%B3%D8%AC%D8%AF_%D8%A7%D9%84%D8%A3%D9%82%D8%B5%D9%89_-_%D8%A7%D9%84%D9%82%D8%AF%D8%B3).mp3"
    ],
    badge: "القدس الشريف 🇵🇸"
  },
  {
    id: "abdulbasit",
    name: "أذان الشيخ عبد الباسط عبد الصمد",
    reciter: "الشيخ عبد الباسط عبد الصمد",
    url: "https://cdn.jsdelivr.net/gh/Kiwifu/adhan-mp3@main/Abdulbasit_Abdusamad_1_-_Egypt_(%D8%B9%D8%A8%D8%AF_%D8%A7%D9%84%D8%A8%D8%A7%D8%B3%D8%B7_%D8%B9%D8%A8%D8%AF_%D8%A7%D9%84%D8%B5%D9%85%D8%AF_-_%D9%85%D8%B5%D8%B1).mp3",
    fallbackUrls: [
      "https://raw.githubusercontent.com/Kiwifu/adhan-mp3/main/Abdulbasit_Abdusamad_1_-_Egypt_(%D8%B9%D8%A8%D8%AF_%D8%A7%D9%84%D8%A8%D8%A7%D8%B3%D8%B7_%D8%B9%D8%A8%D8%AF_%D8%A7%D9%84%D8%B5%D9%85%D8%AF_-_%D9%85%D8%B5%D8%B1).mp3",
      "https://cdn.jsdelivr.net/gh/Kiwifu/adhan-mp3@main/Abdulbasit_Abdusamad_5_-_Cairo_(%D8%B9%D8%A8%D8%AF_%D8%A7%D9%84%D8%A8%D8%A7%D8%B3%D8%B7_%D8%B9%D8%A8%D8%AF_%D8%A7%D9%84%D8%B5%D9%85%D8%AF_-_%D8%A7%D9%84%D9%82%D8%A7%D9%87%D8%B1%D8%A9).mp3"
    ],
    badge: "مصر 🇪🇬"
  },
  {
    id: "egypt_cairo",
    name: "أذان القاهرة ومصر (الشيخ عبد الباسط - تلاوة خاشعة)",
    reciter: "الشيخ عبد الباسط عبد الصمد",
    url: "https://cdn.jsdelivr.net/gh/Kiwifu/adhan-mp3@main/Abdulbasit_Abdusamad_5_-_Cairo_(%D8%B9%D8%A8%D8%AF_%D8%A7%D9%84%D8%A8%D8%A7%D8%B3%D8%B7_%D8%B9%D8%A8%D8%AF_%D8%A7%D9%84%D8%B5%D9%85%D8%AF_-_%D8%A7%D9%84%D9%82%D8%A7%D9%87%D8%B1%D8%A9).mp3",
    fallbackUrls: [
      "https://raw.githubusercontent.com/Kiwifu/adhan-mp3/main/Abdulbasit_Abdusamad_5_-_Cairo_(%D8%B9%D8%A8%D8%AF_%D8%A7%D9%84%D8%A8%D8%A7%D8%B3%D8%B7_%D8%B9%D8%A8%D8%AF_%D8%A7%D9%84%D8%B5%D9%85%D8%AF_-_%D8%A7%D9%84%D9%82%D8%A7%D9%87%D8%B1%D8%A9).mp3"
    ],
    badge: "مصر 🇪🇬"
  },
  {
    id: "shuaisha",
    name: "أذان مصر (الشيخ أبو العينين شعيشع)",
    reciter: "فضيلة الشيخ أبو العينين شعيشع",
    url: "https://cdn.jsdelivr.net/gh/Kiwifu/adhan-mp3@main/Abul_Ainain_Shuaisha_-_Cairo_(%D8%A3%D8%A8%D9%88_%D8%A7%D9%84%D8%B9%D9%8A%D9%86%D9%8A%D9%86_%D8%B4%D8%B9%D9%8A%D8%B4%D8%B9_-_%D8%A7%D9%84%D9%82%D8%A7%D9%87%D8%B1%D8%A9).mp3",
    fallbackUrls: [
      "https://raw.githubusercontent.com/Kiwifu/adhan-mp3/main/Abul_Ainain_Shuaisha_-_Cairo_(%D8%A3%D8%A8%D9%88_%D8%A7%D9%84%D8%B9%D9%8A%D9%86%D9%8A%D9%86_%D8%B4%D8%B9%D9%8A%D8%B4%D8%B9_-_%D8%A7%D9%84%D9%82%D8%A7%D9%87%D8%B1%D8%A9).mp3"
    ],
    badge: "مصر 🇪🇬"
  }
];

class PrayerEngine {
  constructor() {
    this.MAKKAH_LAT = 21.422487;
    this.MAKKAH_LNG = 39.826206;
    this.audioAdhan = null;
    this.timerInterval = null;
    this.isPreviewing = false;
    this.previewVoiceId = null;
    this.fallbackIndex = 0;
  }

  getAdhanVoices() {
    return ADHAN_VOICES;
  }

  // طرق الحساب الفلكية المعتمدة
  getMethods() {
    return {
      Egypt: { name: "الهيئة المصرية العامة للمساحة", fajrAngle: 19.5, ishaAngle: 17.5, apiId: 5 },
      Makkah: { name: "أم القرى (مكة المكرمة)", fajrAngle: 18.5, ishaInterval: 90, apiId: 4 },
      MWL: { name: "رابطة العالم الإسلامي", fajrAngle: 18.0, ishaAngle: 17.0, apiId: 3 },
      Karachi: { name: "جامعة العلوم الإسلامية بكراتشي", fajrAngle: 18.0, ishaAngle: 18.0, apiId: 1 },
      ISNA: { name: "الجمعية الإسلامية لأمريكا الشمالية", fajrAngle: 15.0, ishaAngle: 15.0, apiId: 2 },
      Gulf: { name: "دول الخليج العربي", fajrAngle: 19.5, ishaInterval: 90, apiId: 8 },
      Tehran: { name: "معهد ليفا بطهران", fajrAngle: 17.7, ishaAngle: 14.0, apiId: 7 }
    };
  }

  // دوال الرياضيات والتحويلات الفلكية
  dtr(d) { return (d * Math.PI) / 180.0; }
  rtd(r) { return (r * 180.0) / Math.PI; }
  sin(d) { return Math.sin(this.dtr(d)); }
  cos(d) { return Math.cos(this.dtr(d)); }
  tan(d) { return Math.tan(this.dtr(d)); }
  asin(x) { return this.rtd(Math.asin(x)); }
  acos(x) { return this.rtd(Math.acos(x)); }
  atan(x) { return this.rtd(Math.atan(x)); }
  atan2(y, x) { return this.rtd(Math.atan2(y, x)); }
  fixAngle(a) { return a - 360.0 * Math.floor(a / 360.0); }
  fixHour(a) { return a - 24.0 * Math.floor(a / 24.0); }

  // حساب موقع الشمس الفلكي لليوم
  sunPosition(jd) {
    const D = jd - 2451545.0;
    const g = this.fixAngle(357.529 + 0.98560028 * D);
    const q = this.fixAngle(280.459 + 0.98564736 * D);
    const L = this.fixAngle(q + 1.915 * this.sin(g) + 0.020 * this.sin(2 * g));
    const e = 23.439 - 0.00000036 * D;
    const d = this.asin(this.sin(e) * this.sin(L));
    let RA = this.atan2(this.cos(e) * this.sin(L), this.cos(L)) / 15.0;
    RA = this.fixHour(RA);
    const EqT = q / 15.0 - RA;
    return { declination: d, equation: EqT };
  }

  julianDate(year, month, day) {
    if (month <= 2) {
      year -= 1;
      month += 12;
    }
    const A = Math.floor(year / 100);
    const B = 2 - A + Math.floor(A / 4);
    return Math.floor(365.25 * (year + 4716)) + Math.floor(30.6001 * (month + 1)) + day + B - 1524.5;
  }

  // تنسيق الوقت بنظام 12 ساعة (ص / م) أو 24 ساعة
  formatTime12(timeStr, format12h = true) {
    if (!timeStr) return '--:--';
    const [hStr, mStr] = timeStr.split(':');
    let h = parseInt(hStr, 10);
    const m = parseInt(mStr, 10);
    if (isNaN(h) || isNaN(m)) return timeStr;

    if (!format12h) {
      return `${String(h).padStart(2, '0')}:${String(m).padStart(2, '0')}`;
    }

    const period = h >= 12 ? 'م' : 'ص';
    h = h % 12;
    if (h === 0) h = 12;
    return `${String(h).padStart(2, '0')}:${String(m).padStart(2, '0')} ${period}`;
  }

  // تطبيق فوارق الدقائق والتوقيت الصيفي (+1 ساعة)
  applyOffsets(timings, offsets = {}, daylightSaving = false) {
    const adjusted = { ...timings };
    const keys = ['Fajr', 'Sunrise', 'Dhuhr', 'Asr', 'Sunset', 'Maghrib', 'Isha'];

    keys.forEach(k => {
      if (adjusted[k]) {
        const [h, m] = adjusted[k].split(':').map(Number);
        let extra = 0;
        if (offsets && offsets[k]) {
          const offsetVal = Number(offsets[k]);
          if (!isNaN(offsetVal)) extra += offsetVal;
        }
        if (daylightSaving) {
          extra += 60; // إضافة 60 دقيقة في التوقيت الصيفي
        }

        let totalMins = h * 60 + m + extra;
        while (totalMins < 0) totalMins += 24 * 60;
        totalMins = totalMins % (24 * 60);

        const newH = Math.floor(totalMins / 60);
        const newM = totalMins % 60;
        adjusted[k] = `${String(newH).padStart(2, '0')}:${String(newM).padStart(2, '0')}`;
      }
    });

    return adjusted;
  }

  // حساب مواقيت الصلاة الرياضية الدقيقة بدون إنترنت
  calculateOffline(date, lat, lng, methodName = 'Egypt', asrMethod = 1) {
    const methods = this.getMethods();
    const method = methods[methodName] || methods.Egypt;

    const year = date.getFullYear();
    const month = date.getMonth() + 1;
    const day = date.getDate();
    const timezone = -date.getTimezoneOffset() / 60;

    const JDate = this.julianDate(year, month, day);
    const sun = this.sunPosition(JDate);

    // زوال الشمس (الظهر)
    const noon = this.fixHour(12 + timezone - lng / 15.0 - sun.equation);

    // دالة حساب الزاوية لارتفاع الشمس
    const timeDiff = (angle) => {
      const val = (-this.sin(angle) - this.sin(sun.declination) * this.sin(lat)) /
                  (this.cos(sun.declination) * this.cos(lat));
      if (val > 1 || val < -1) return 0;
      return (1.0 / 15.0) * this.acos(val);
    };

    // وقت الفجر
    const fajrDiff = timeDiff(method.fajrAngle);
    const fajr = noon - fajrDiff;

    // الشروق (زاوية 0.833 درجة لانكسار الضوء)
    const sunriseDiff = timeDiff(0.833);
    const sunrise = noon - sunriseDiff;

    // العصر
    const asrShadow = asrMethod === 2 ? 2 : 1; // 1 شافعي/مالكي/حنبلي، 2 حنفي
    const asrAngle = -this.atan(1.0 / (asrShadow + this.tan(Math.abs(lat - sun.declination))));
    const asrDiff = timeDiff(-asrAngle);
    const asr = noon + asrDiff;

    // المغرب (الغروب)
    const sunset = noon + sunriseDiff;

    // العشاء
    let isha;
    if (method.ishaInterval) {
      isha = sunset + method.ishaInterval / 60.0;
    } else {
      const ishaDiff = timeDiff(method.ishaAngle);
      isha = noon + ishaDiff;
    }

    const formatTime = (h) => {
      const fixed = this.fixHour(h);
      const hours = Math.floor(fixed);
      const minutes = Math.floor((fixed - hours) * 60);
      const strH = String(hours).padStart(2, '0');
      const strM = String(minutes).padStart(2, '0');
      return `${strH}:${strM}`;
    };

    const settings = storage.getSettings();
    const rawTimings = {
      Fajr: formatTime(fajr),
      Sunrise: formatTime(sunrise),
      Dhuhr: formatTime(noon),
      Asr: formatTime(asr),
      Sunset: formatTime(sunset),
      Maghrib: formatTime(sunset),
      Isha: formatTime(isha),
      source: "الحسابات الفلكية الدقيقة (Offline)"
    };

    return this.applyOffsets(rawTimings, settings.prayerOffsets || {}, settings.daylightSaving);
  }

  // جلب المواقيت عبر AlAdhan API مع العودة للحساب المحلي عند انقطاع النت
  async getPrayerTimes(date = new Date()) {
    const settings = storage.getSettings();
    const lat = settings.latitude || 30.0444;
    const lng = settings.longitude || 31.2357;
    const method = settings.prayerMethod || 'Egypt';
    const asrMethod = settings.asrMethod || 1;

    if (!navigator.onLine || settings.offlineOnly) {
      return this.calculateOffline(date, lat, lng, method, asrMethod);
    }

    try {
      const methods = this.getMethods();
      const methodId = (methods[method] && methods[method].apiId) ? methods[method].apiId : 5;
      const timestamp = Math.floor(date.getTime() / 1000);
      const school = asrMethod === 2 ? 1 : 0;
      const url = `https://api.aladhan.com/v1/timings/${timestamp}?latitude=${lat}&longitude=${lng}&method=${methodId}&school=${school}`;

      const res = await fetch(url);
      if (!res.ok) throw new Error('AlAdhan API response not OK');
      const json = await res.json();

      if (json.data && json.data.timings) {
        const timings = json.data.timings;
        const raw = {
          Fajr: timings.Fajr.substring(0, 5),
          Sunrise: timings.Sunrise.substring(0, 5),
          Dhuhr: timings.Dhuhr.substring(0, 5),
          Asr: timings.Asr.substring(0, 5),
          Sunset: timings.Sunset.substring(0, 5),
          Maghrib: timings.Maghrib.substring(0, 5),
          Isha: timings.Isha.substring(0, 5),
          hijri: json.data.date.hijri,
          source: "AlAdhan API المباشر"
        };
        return this.applyOffsets(raw, settings.prayerOffsets || {}, settings.daylightSaving);
      }
    } catch (e) {
      console.warn('Falling back to offline prayer calculations due to:', e);
    }

    return this.calculateOffline(date, lat, lng, method, asrMethod);
  }

  // حساب زاوية القبلة الدقيقة من أي موقع على الكرة الأرضية
  calculateQibla(lat, lng) {
    const phiK = this.dtr(this.MAKKAH_LAT);
    const lambdaK = this.dtr(this.MAKKAH_LNG);
    const phi = this.dtr(lat);
    const lambda = this.dtr(lng);

    const y = Math.sin(lambdaK - lambda);
    const x = Math.cos(phi) * Math.tan(phiK) - Math.sin(phi) * Math.cos(lambdaK - lambda);
    let qibla = this.rtd(Math.atan2(y, x));
    return (qibla + 360) % 360;
  }

  // حساب المسافة المباشرة إلى الكعبة المشرفة بالكيلومترات (Haversine Formula)
  calculateDistanceToMakkah(lat, lng) {
    const R = 6371;
    const dLat = this.dtr(this.MAKKAH_LAT - lat);
    const dLng = this.dtr(this.MAKKAH_LNG - lng);
    const a =
      Math.sin(dLat / 2) * Math.sin(dLat / 2) +
      Math.cos(this.dtr(lat)) * Math.cos(this.dtr(this.MAKKAH_LAT)) *
      Math.sin(dLng / 2) * Math.sin(dLng / 2);
    const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
    return Math.round(R * c);
  }

  // اسم الاتجاه الجغرافي باللغة العربية
  getCompassBearingName(degree) {
    const d = (degree + 360) % 360;
    if (d >= 337.5 || d < 22.5) return "الشمال ⬆️";
    if (d >= 22.5 && d < 67.5) return "الشمال الشرقي ↗️";
    if (d >= 67.5 && d < 112.5) return "الشرق ➡️";
    if (d >= 112.5 && d < 157.5) return "الجنوب الشرقي ↘️";
    if (d >= 157.5 && d < 202.5) return "الجنوب ⬇️";
    if (d >= 202.5 && d < 247.5) return "الجنوب الغربي ↙️";
    if (d >= 247.5 && d < 292.5) return "الغرب ⬅️";
    return "الشمال الغربي ↖️";
  }

  // تحديد الصلاة القادمة والوقت المتبقي
  getNextPrayer(timings, now = new Date()) {
    const prayers = [
      { name: "الفجر", key: "Fajr", icon: "fa-cloud-sun", timeStr: timings.Fajr },
      { name: "الشروق", key: "Sunrise", icon: "fa-sun", timeStr: timings.Sunrise },
      { name: "الظهر", key: "Dhuhr", icon: "fa-sun", timeStr: timings.Dhuhr },
      { name: "العصر", key: "Asr", icon: "fa-cloud-sun", timeStr: timings.Asr },
      { name: "المغرب", key: "Maghrib", icon: "fa-cloud-moon", timeStr: timings.Maghrib },
      { name: "العشاء", key: "Isha", icon: "fa-moon", timeStr: timings.Isha }
    ];

    const currentMinutes = now.getHours() * 60 + now.getMinutes() + now.getSeconds() / 60;

    for (let i = 0; i < prayers.length; i++) {
      const [h, m] = prayers[i].timeStr.split(':').map(Number);
      const prayerMinutes = h * 60 + m;

      if (prayerMinutes > currentMinutes) {
        const diffMinutes = prayerMinutes - currentMinutes;
        return {
          currentPrayer: i > 0 ? prayers[i - 1] : prayers[prayers.length - 1],
          nextPrayer: prayers[i],
          remainingMinutes: diffMinutes,
          remainingSeconds: Math.floor(diffMinutes * 60),
          isTomorrow: false
        };
      }
    }

    const [fajrH, fajrM] = prayers[0].timeStr.split(':').map(Number);
    const tomorrowFajrMinutes = 24 * 60 - currentMinutes + (fajrH * 60 + fajrM);
    return {
      currentPrayer: prayers[prayers.length - 1],
      nextPrayer: prayers[0],
      remainingMinutes: tomorrowFajrMinutes,
      remainingSeconds: Math.floor(tomorrowFajrMinutes * 60),
      isTomorrow: true
    };
  }

  // تحويل التاريخ الميلادي إلى هجري أوفلاين
  getHijriDateOffline(date = new Date()) {
    const day = date.getDate();
    const month = date.getMonth();
    const year = date.getFullYear();

    let m = month + 1;
    let y = year;
    if (m < 3) {
      y -= 1;
      m += 12;
    }

    let a = Math.floor(y / 100);
    let b = 2 - a + Math.floor(a / 4);
    if (y < 1583) b = 0;
    if (y === 1582) {
      if (m > 10) b = -10;
      if (m === 10) {
        b = 0;
        if (day > 4) b = -10;
      }
    }

    let jd = Math.floor(365.25 * (y + 4716)) + Math.floor(30.6001 * (m + 1)) + day + b - 1524;
    b = 0;
    if (jd > 2299160) {
      a = Math.floor((jd - 1867216.25) / 36524.25);
      b = 1 + a - Math.floor(a / 4);
    }
    let bb = jd + b + 1524;
    let cc = Math.floor((bb - 122.1) / 365.25);
    let dd = Math.floor(365.25 * cc);
    let ee = Math.floor((bb - dd) / 30.6001);
    day;

    let iyear = 10631.0 / 30.0;
    let epochastro = 1948084;
    let shift1 = 8.01 / 60.0;

    let z = jd - epochastro;
    let cyc = Math.floor(z / 10631.0);
    z = z - 10631 * cyc;
    let j = Math.floor((z - shift1) / iyear);
    let iy = 30 * cyc + j;
    z = z - Math.floor(j * iyear + shift1);
    let im = Math.floor((z + 28.5001) / 29.5);
    if (im === 13) im = 12;
    let id = z - Math.floor(29.5001 * im - 29);

    const hijriMonthsNames = [
      "محرم", "صفر", "ربيع الأول", "ربيع الآخر", "جمادى الأولى", "جمادى الآخرة",
      "رجب", "شعبان", "رمضان", "شوال", "ذو القعدة", "ذو الحجة"
    ];

    const daysNames = ["الأحد", "الإثنين", "الثلاثاء", "الأربعاء", "الخميس", "الجمعة", "السبت"];

    return {
      day: Math.max(1, Math.min(30, Math.round(id))),
      month: im,
      monthName: hijriMonthsNames[im - 1] || "رمضان",
      year: iy,
      dayName: daysNames[date.getDay()],
      formatted: `${Math.round(id)} ${hijriMonthsNames[im - 1]} ${iy} هـ`
    };
  }

  // تشغيل صوت الأذان مع الدعم الشامل للـ CORS والروابط الاحتياطية
  playAdhan(voiceId = null, onEndCallback = null) {
    const settings = storage.getSettings();
    const vId = voiceId || settings.adhanVoice || 'madinah';
    const voice = ADHAN_VOICES.find(v => v.id === vId) || ADHAN_VOICES[0];

    this.stopAdhan();
    this.fallbackIndex = 0;
    this.isPreviewing = true;
    this.previewVoiceId = vId;

    this.audioAdhan = new Audio();
    this.audioAdhan.preload = 'auto';

    const tryPlayUrl = (streamUrl) => {
      this.audioAdhan.src = streamUrl;

      this.audioAdhan.onended = () => {
        this.isPreviewing = false;
        this.previewVoiceId = null;
        if (typeof onEndCallback === 'function') onEndCallback();
        if (typeof app !== 'undefined' && app.resetAdhanPreviewBtn) {
          app.resetAdhanPreviewBtn();
        }
      };

      this.audioAdhan.onerror = (e) => {
        console.warn('Adhan stream error on URL:', streamUrl, e);
        if (voice.fallbackUrls && this.fallbackIndex < voice.fallbackUrls.length) {
          const nextFallback = voice.fallbackUrls[this.fallbackIndex];
          this.fallbackIndex++;
          console.log(`Trying Adhan fallback #${this.fallbackIndex}:`, nextFallback);
          tryPlayUrl(nextFallback);
        } else {
          this.stopAdhan();
          if (typeof app !== 'undefined' && app.resetAdhanPreviewBtn) {
            app.resetAdhanPreviewBtn();
          }
          if (typeof showToast === 'function') {
            showToast('تعذر تحميل صوت الأذان، يرجى التحقق من الاتصال', 'warning');
          }
        }
      };

      this.audioAdhan.load();
      const playPromise = this.audioAdhan.play();
      if (playPromise !== undefined) {
        playPromise.catch(err => {
          console.warn('Adhan play() catch error:', err);
          // إذا كان خطأ متعلق بالرابط نحاول الرابط البديل
          if (voice.fallbackUrls && this.fallbackIndex < voice.fallbackUrls.length) {
            const nextFallback = voice.fallbackUrls[this.fallbackIndex];
            this.fallbackIndex++;
            tryPlayUrl(nextFallback);
          }
        });
      }
    };

    tryPlayUrl(voice.url);
  }

  stopAdhan() {
    if (this.audioAdhan) {
      this.audioAdhan.onended = null;
      this.audioAdhan.onerror = null;
      this.audioAdhan.pause();
      this.audioAdhan.currentTime = 0;
      this.audioAdhan = null;
    }
    this.isPreviewing = false;
    this.previewVoiceId = null;
  }

  toggleAdhanPreview(voiceId, onEndCallback = null) {
    if (this.isPreviewing && this.previewVoiceId === voiceId) {
      this.stopAdhan();
      return false;
    } else {
      this.playAdhan(voiceId, onEndCallback);
      return true;
    }
  }
}

const prayerEngine = new PrayerEngine();
