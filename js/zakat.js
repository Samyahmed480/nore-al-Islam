/**
 * حاسبة الزكاة الذكية الشاملة (Islamic Zakat Calculator)
 * تحسب زكاة المال، الذهب، الفضة، والأنشطة التجارية مع تحديد النصاب الشرعي
 */

class ZakatEngine {
  constructor() {
    this.GOLD_NISAB_GRAMS_24 = 85; // نصاب الذهب 85 جرام عيار 24
    this.SILVER_NISAB_GRAMS = 595;  // نصاب الفضة 595 جرام
    this.ZAKAT_RATE = 0.025;        // نسبة الزكاة ربع العشر (2.5%)
  }

  calculate({
    cash = 0,
    gold24Grams = 0,
    gold21Grams = 0,
    gold18Grams = 0,
    silverGrams = 0,
    tradeAssets = 0,
    debtsOwedToYou = 0,
    debtsYouOwe = 0,
    goldPricePerGram24 = 3500, // السعر التقديري لجرام الذهب عيار 24
    silverPricePerGram = 45    // السعر التقديري لجرام الفضة
  }) {
    // تحويل الذهب إلى ما يعادل عيار 24
    const totalGold24Equivalent =
      Number(gold24Grams) +
      Number(gold21Grams) * (21 / 24) +
      Number(gold18Grams) * (18 / 24);

    const goldValue = totalGold24Equivalent * Number(goldPricePerGram24);
    const silverValue = Number(silverGrams) * Number(silverPricePerGram);
    const cashTotal = Number(cash) + Number(debtsOwedToYou);
    const businessTotal = Number(tradeAssets);

    // إجمالي الأصول الخاضعة للزكاة
    const grossAssets = cashTotal + goldValue + silverValue + businessTotal;

    // صافي الوعاء الزكوي بعد خصم الديون الحالة
    const netAssets = Math.max(0, grossAssets - Number(debtsYouOwe));

    // حساب قيمة النصاب بالعملة الحالية (85 جرام ذهب عيار 24)
    const nisabValue = this.GOLD_NISAB_GRAMS_24 * Number(goldPricePerGram24);

    // هل بلغ المال النصاب؟
    const isEligible = netAssets >= nisabValue;

    // مقدار الزكاة الواجبة
    const totalZakatDue = isEligible ? netAssets * this.ZAKAT_RATE : 0;

    return {
      grossAssets,
      netAssets,
      nisabValue,
      isEligible,
      totalZakatDue,
      breakdown: {
        cashTotal,
        goldValue,
        silverValue,
        businessTotal,
        debtsDeduction: Number(debtsYouOwe),
        totalGold24Equivalent
      }
    };
  }
}

const zakatEngine = new ZakatEngine();
