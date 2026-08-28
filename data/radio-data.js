// إذاعات القرآن الكريم المباشرة والموثوقة (روابط دائمة 24 ساعة من MP3Quran و Qurango)
const ISLAMIC_RADIOS_DATA = [
  // 1. الإذاعات الرسمية والعامة
  {
    id: "cairo_radio",
    name: "إذاعة القرآن الكريم من القاهرة",
    url: "https://stream.radiojar.com/8s5u5tpdtwzuv",
    fallbackUrls: [
      "https://stream.zeno.fm/fvrrt4tvpg8uv",
      "https://backup.qurango.net/radio/mix",
      "http://n12.radiojar.com/8s5u5tpdtwzuv"
    ],
    country: "مصر",
    category: "عامة",
    logo: "fa-radio"
  },
  {
    id: "makkah_radio",
    name: "إذاعة القرآن الكريم - مكة المكرمة",
    url: "https://stream.radiojar.com/0tpy1h0kxtzuv",
    fallbackUrls: [
      "https://stream.radiojar.com/4wqre23fytzuv",
      "https://backup.qurango.net/radio/mix"
    ],
    country: "السعودية",
    category: "عامة",
    logo: "fa-kaaba"
  },
  {
    id: "saudi_quran",
    name: "إذاعة القرآن الكريم - السعودية (الرياض)",
    url: "https://stream.radiojar.com/0tpy1h0kxtzuv",
    fallbackUrls: [
      "https://backup.qurango.net/radio/mix"
    ],
    country: "السعودية",
    category: "عامة",
    logo: "fa-satellite-dish"
  },
  {
    id: "sharjah_radio",
    name: "إذاعة القرآن الكريم من الشارقة",
    url: "https://s1.voscast.com:11340/stream",
    fallbackUrls: [
      "https://backup.qurango.net/radio/mix"
    ],
    country: "الإمارات",
    category: "عامة",
    logo: "fa-tower-broadcast"
  },
  {
    id: "general_quran_mix",
    name: "الإذاعة العامة - تلاوات متنوعة لكبار القراء",
    url: "https://backup.qurango.net/radio/mix",
    country: "العالم الإسلامي",
    category: "عامة",
    logo: "fa-radio"
  },

  // 2. إذاعات كبار القراء
  {
    id: "alafasy_radio",
    name: "إذاعة الشيخ مشاري راشد العفاسي",
    url: "https://backup.qurango.net/radio/mishary_alafasi",
    country: "الكويت",
    category: "قراء",
    logo: "fa-microphone-lines"
  },
  {
    id: "abdulbasit_murattal",
    name: "إذاعة الشيخ عبد الباسط عبد الصمد (مرتل)",
    url: "https://backup.qurango.net/radio/abdulbasit_abdulsamad",
    fallbackUrls: [
      "https://backup.qurango.net/radio/abdulbasit_abdulsamad_mojawwad"
    ],
    country: "مصر",
    category: "قراء",
    logo: "fa-microphone-lines"
  },
  {
    id: "abdulbasit_mojawwad",
    name: "إذاعة الشيخ عبد الباسط عبد الصمد (المجود)",
    url: "https://backup.qurango.net/radio/abdulbasit_abdulsamad_mojawwad",
    country: "مصر",
    category: "قراء",
    logo: "fa-microphone-lines"
  },
  {
    id: "minshawi_murattal",
    name: "إذاعة الشيخ محمد صديق المنشاوي (مرتل)",
    url: "https://backup.qurango.net/radio/mohammed_siddiq_alminshawi",
    fallbackUrls: [
      "https://backup.qurango.net/radio/mohammed_siddiq_alminshawi_mojawwad"
    ],
    country: "مصر",
    category: "قراء",
    logo: "fa-microphone-lines"
  },
  {
    id: "minshawi_mojawwad",
    name: "إذاعة الشيخ محمد صديق المنشاوي (المجود)",
    url: "https://backup.qurango.net/radio/mohammed_siddiq_alminshawi_mojawwad",
    country: "مصر",
    category: "قراء",
    logo: "fa-microphone-lines"
  },
  {
    id: "husary_murattal",
    name: "إذاعة الشيخ محمود خليل الحصري (مرتل)",
    url: "https://backup.qurango.net/radio/mahmoud_khalil_alhussary",
    fallbackUrls: [
      "https://backup.qurango.net/radio/mahmoud_khalil_alhussary_mojawwad"
    ],
    country: "مصر",
    category: "قراء",
    logo: "fa-microphone-lines"
  },
  {
    id: "husary_mojawwad",
    name: "إذاعة الشيخ محمود خليل الحصري (المجود)",
    url: "https://backup.qurango.net/radio/mahmoud_khalil_alhussary_mojawwad",
    country: "مصر",
    category: "قراء",
    logo: "fa-microphone-lines"
  },
  {
    id: "muaiqly_radio",
    name: "إذاعة الشيخ ماهر المعيقلي",
    url: "https://backup.qurango.net/radio/maher",
    country: "السعودية",
    category: "قراء",
    logo: "fa-microphone-lines"
  },
  {
    id: "sudais_radio",
    name: "إذاعة الشيخ عبد الرحمن السديس",
    url: "https://backup.qurango.net/radio/abdulrahman_alsudaes",
    country: "السعودية",
    category: "قراء",
    logo: "fa-microphone-lines"
  },
  {
    id: "shuraim_radio",
    name: "إذاعة الشيخ سعود الشريم",
    url: "https://backup.qurango.net/radio/saud_alshuraim",
    country: "السعودية",
    category: "قراء",
    logo: "fa-microphone-lines"
  },
  {
    id: "ghamdi_radio",
    name: "إذاعة الشيخ سعد الغامدي",
    url: "https://backup.qurango.net/radio/saad_alghamdi",
    country: "السعودية",
    category: "قراء",
    logo: "fa-microphone-lines"
  },
  {
    id: "dussary_radio",
    name: "إذاعة الشيخ ياسر الدوسري",
    url: "https://backup.qurango.net/radio/yasser_aldosari",
    country: "السعودية",
    category: "قراء",
    logo: "fa-microphone-lines"
  },
  {
    id: "qatami_radio",
    name: "إذاعة الشيخ ناصر القطامي",
    url: "https://backup.qurango.net/radio/nasser_alqatami",
    country: "السعودية",
    category: "قراء",
    logo: "fa-microphone-lines"
  },
  {
    id: "tablaway_radio",
    name: "إذاعة الشيخ محمد محمود الطبلاوي",
    url: "https://backup.qurango.net/radio/mohammad_altablaway",
    country: "مصر",
    category: "قراء",
    logo: "fa-microphone-lines"
  },
  {
    id: "banna_radio",
    name: "إذاعة الشيخ محمود علي البنا",
    url: "https://backup.qurango.net/radio/mahmoud_ali__albanna",
    country: "مصر",
    category: "قراء",
    logo: "fa-microphone-lines"
  },
  {
    id: "mustafa_ismail_radio",
    name: "إذاعة الشيخ مصطفى إسماعيل",
    url: "https://backup.qurango.net/radio/mustafa_ismail",
    country: "مصر",
    category: "قراء",
    logo: "fa-microphone-lines"
  },
  {
    id: "hazza_radio",
    name: "إذاعة الشيخ هزاع البلوشي",
    url: "https://backup.qurango.net/radio/hazza",
    country: "عمان",
    category: "قراء",
    logo: "fa-microphone-lines"
  },
  {
    id: "nourin_radio",
    name: "إذاعة الشيخ نورين محمد صديق",
    url: "https://backup.qurango.net/radio/nourin_siddig",
    country: "السودان",
    category: "قراء",
    logo: "fa-microphone-lines"
  },
  {
    id: "shatri_radio",
    name: "إذاعة الشيخ أبو بكر الشاطري",
    url: "https://backup.qurango.net/radio/shaik_abu_bakr_al_shatri",
    country: "السعودية",
    category: "قراء",
    logo: "fa-microphone-lines"
  },
  {
    id: "idrees_abkr_radio",
    name: "إذاعة الشيخ إدريس أبكر",
    url: "https://backup.qurango.net/radio/idrees_abkr",
    country: "اليمن",
    category: "قراء",
    logo: "fa-microphone-lines"
  },
  {
    id: "fares_abbad_radio",
    name: "إذاعة الشيخ فارس عباد",
    url: "https://backup.qurango.net/radio/fares_abbad",
    country: "اليمن",
    category: "قراء",
    logo: "fa-microphone-lines"
  },
  {
    id: "ajamy_radio",
    name: "إذاعة الشيخ أحمد بن علي العجمي",
    url: "https://backup.qurango.net/radio/ahmad_alajmy",
    country: "السعودية",
    category: "قراء",
    logo: "fa-microphone-lines"
  },
  {
    id: "ali_jaber_radio",
    name: "إذاعة الشيخ علي جابر",
    url: "https://backup.qurango.net/radio/ali_jaber",
    country: "السعودية",
    category: "قراء",
    logo: "fa-microphone-lines"
  },
  {
    id: "ali_alhuthaifi_radio",
    name: "إذاعة الشيخ علي بن عبد الرحمن الحذيفي",
    url: "https://backup.qurango.net/radio/ali_alhuthaifi",
    country: "السعودية",
    category: "قراء",
    logo: "fa-microphone-lines"
  },

  // 3. التفسير والبرامج الإسلامية
  {
    id: "tafsir_radio",
    name: "إذاعة تفسير القرآن الكريم",
    url: "https://backup.qurango.net/radio/tafseer",
    country: "برامج إسلامية",
    category: "تفسير",
    logo: "fa-book-open"
  },
  {
    id: "ruqyah_radio",
    name: "إذاعة الرقية الشرعية",
    url: "https://backup.qurango.net/radio/roqiah",
    country: "برامج إسلامية",
    category: "تفسير",
    logo: "fa-shield-halved"
  },
  {
    id: "azkar_sabah_radio",
    name: "إذاعة أذكار الصباح",
    url: "https://backup.qurango.net/radio/athkar_sabah",
    country: "برامج إسلامية",
    category: "تفسير",
    logo: "fa-hands-praying"
  },
  {
    id: "azkar_masaa_radio",
    name: "إذاعة أذكار المساء",
    url: "https://backup.qurango.net/radio/athkar_masa",
    country: "برامج إسلامية",
    category: "تفسير",
    logo: "fa-moon"
  },
  {
    id: "fatwa_radio",
    name: "إذاعة الفتاوى العامة",
    url: "https://backup.qurango.net/radio/fatwa",
    country: "برامج إسلامية",
    category: "تفسير",
    logo: "fa-scale-balanced"
  },
  {
    id: "sira_radio",
    name: "إذاعة في ظلال السيرة النبوية",
    url: "https://backup.qurango.net/radio/fi_zilal_alsiyra",
    country: "برامج إسلامية",
    category: "تفسير",
    logo: "fa-book-quran"
  },
  {
    id: "bukhari_radio",
    name: "إذاعة صحيح الإمام البخاري",
    url: "https://backup.qurango.net/radio/saheh-bokharee",
    country: "برامج إسلامية",
    category: "تفسير",
    logo: "fa-scroll"
  },
  {
    id: "muslim_radio",
    name: "إذاعة صحيح الإمام مسلم",
    url: "https://backup.qurango.net/radio/saheh-muslim",
    country: "برامج إسلامية",
    category: "تفسير",
    logo: "fa-scroll"
  }
];

// قنوات البث التلفزيوني الحي
const LIVE_TV_DATA = [
  {
    id: "makkah_live",
    title: "بث مباشر - المسجد الحرام (مكة المكرمة)",
    description: "قناة القرآن الكريم لنقل الصلوات والطواف من الحرم المكي الشريف مباشرة على مدار 24 ساعة.",
    embedUrl: "https://www.youtube-nocookie.com/embed/live_stream?channel=UCci_8Gz_yv_w9U_8jV4RzEg",
    fallbackUrl: "https://www.youtube.com/watch?v=live_stream?channel=UCci_8Gz_yv_w9U_8jV4RzEg",
    badge: "مكة المكرمة 🕋"
  },
  {
    id: "madinah_live",
    title: "بث مباشر - المسجد النبوي الشريف (المدينة المنورة)",
    description: "قناة السنة النبوية لنقل الصلوات والزيارة من الروضة الشريفة والمسجد النبوي الشريف على مدار الساعة.",
    embedUrl: "https://www.youtube-nocookie.com/embed/live_stream?channel=UC_X_aM5pYQfD3Pq2B4U9RRA",
    fallbackUrl: "https://www.youtube.com/watch?v=live_stream?channel=UC_X_aM5pYQfD3Pq2B4U9RRA",
    badge: "المدينة المنورة 🕌"
  }
];
