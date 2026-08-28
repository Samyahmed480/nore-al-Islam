/**
 * منطق الأذكار والأدعية والمسبحة الإلكترونية التفاعلية
 * Azkar & Smart Electronic Sebha Module
 */

class AzkarEngine {
  constructor() {
    this.categories = AZKAR_CATEGORIES;
    this.currentCategory = 'sabah';
    this.sebhaData = storage.getSebhaData();
    this.initAudioFX();
  }

  initAudioFX() {
    this.audioCtx = null;
  }

  getAudioContext() {
    if (!this.audioCtx) {
      try {
        const AudioCtxClass = window.AudioContext || window.webkitAudioContext;
        if (AudioCtxClass) {
          this.audioCtx = new AudioCtxClass();
        }
      } catch (e) {
        this.audioCtx = null;
      }
    }
    return this.audioCtx;
  }

  playBeep(type = 'click') {
    const settings = storage.getSettings();
    if (!settings.soundFeedback) return;
    const ctx = this.getAudioContext();
    if (!ctx) return;

    try {
      if (ctx.state === 'suspended') {
        ctx.resume();
      }

      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.connect(gain);
      gain.connect(ctx.destination);

      if (type === 'click') {
        osc.frequency.setValueAtTime(600, this.audioCtx.currentTime);
        osc.frequency.exponentialRampToValueAtTime(300, this.audioCtx.currentTime + 0.05);
        gain.gain.setValueAtTime(0.2, this.audioCtx.currentTime);
        gain.gain.exponentialRampToValueAtTime(0.01, this.audioCtx.currentTime + 0.05);
        osc.start();
        osc.stop(this.audioCtx.currentTime + 0.05);
      } else if (type === 'complete') {
        // نغمة اكتمال جميلة
        osc.frequency.setValueAtTime(523.25, this.audioCtx.currentTime); // C5
        osc.frequency.setValueAtTime(659.25, this.audioCtx.currentTime + 0.1); // E5
        osc.frequency.setValueAtTime(783.99, this.audioCtx.currentTime + 0.2); // G5
        gain.gain.setValueAtTime(0.3, this.audioCtx.currentTime);
        gain.gain.exponentialRampToValueAtTime(0.01, this.audioCtx.currentTime + 0.35);
        osc.start();
        osc.stop(this.audioCtx.currentTime + 0.35);
      }
    } catch (e) {
      console.log('Audio FX error:', e);
    }
  }

  vibrate(pattern = [30]) {
    const settings = storage.getSettings();
    if (settings.hapticFeedback && 'vibrate' in navigator) {
      try {
        navigator.vibrate(pattern);
      } catch (e) {}
    }
  }

  // معالجة الضغط على ذكر
  handleZikrClick(category, zikrId, maxCount) {
    const progress = storage.getAzkarProgress(category);
    let currentDone = progress.counts[zikrId] || 0;

    if (currentDone < maxCount) {
      currentDone++;
      storage.saveAzkarProgress(category, zikrId, currentDone);

      if (currentDone === maxCount) {
        this.playBeep('complete');
        this.vibrate([60, 60, 120]);
      } else {
        this.playBeep('click');
        this.vibrate([30]);
      }
    }

    return currentDone;
  }

  // منطق السبحة الإلكترونية
  clickSebha() {
    this.sebhaData = storage.getSebhaData();
    this.sebhaData.currentCount++;
    this.sebhaData.totalLifetimeCount++;

    let completedRound = false;

    if (this.sebhaData.target > 0 && this.sebhaData.currentCount >= this.sebhaData.target) {
      this.sebhaData.currentCount = 0;
      this.sebhaData.rounds++;
      completedRound = true;
      this.playBeep('complete');
      this.vibrate([80, 80, 150]);
    } else {
      this.playBeep('click');
      this.vibrate([40]);
    }

    storage.saveSebhaData(this.sebhaData);
    return {
      current: this.sebhaData.currentCount,
      total: this.sebhaData.totalLifetimeCount,
      rounds: this.sebhaData.rounds,
      completedRound: completedRound
    };
  }

  resetSebha() {
    this.sebhaData = storage.getSebhaData();
    this.sebhaData.currentCount = 0;
    storage.saveSebhaData(this.sebhaData);
    this.vibrate([50]);
    return this.sebhaData;
  }

  setSebhaTarget(target) {
    this.sebhaData = storage.getSebhaData();
    this.sebhaData.target = Number(target);
    this.sebhaData.currentCount = 0;
    storage.saveSebhaData(this.sebhaData);
    return this.sebhaData;
  }

  setSebhaZikr(zikrText) {
    this.sebhaData = storage.getSebhaData();
    this.sebhaData.selectedZikr = zikrText;
    storage.saveSebhaData(this.sebhaData);
    return this.sebhaData;
  }
}

const azkarEngine = new AzkarEngine();
