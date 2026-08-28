/**
 * المشغل الصوتي الموحد للتطبيق (Unified Islamic Audio Player)
 * يدعم: تلاوة الآيات متصلة، تلاوة السور الكاملة، إذاعات القرآن المباشرة، والتسجيل الصوتي
 */

class AudioPlayerManager {
  constructor() {
    this.audio = new Audio();
    this.audio.preload = 'auto';
    this.currentType = null; // 'ayah' | 'surah' | 'radio'
    this.currentMetadata = null;
    this.isPlaying = false;
    this.isLoading = false;
    this.queue = [];
    this.currentIndex = 0;
    this.autoPlayNext = true;
    this.repeatMode = 'none'; // 'none' | 'one' | 'all'
    this.volume = 1.0;
    this.activeRadioObj = null;
    this.streamWatchdog = null;

    this.initAudioEvents();
  }

  initAudioEvents() {
    this.audio.addEventListener('loadstart', () => {
      this.isLoading = true;
      this.updateUI();
    });

    this.audio.addEventListener('waiting', () => {
      this.isLoading = true;
      this.updateUI();
    });

    this.audio.addEventListener('canplay', () => {
      this.isLoading = false;
      this.clearWatchdog();
      this.updateUI();
    });

    this.audio.addEventListener('playing', () => {
      this.isPlaying = true;
      this.isLoading = false;
      this.clearWatchdog();
      this.updateUI();
      if (typeof app !== 'undefined' && app.renderRadios) {
        app.updateRadioCardsActiveState();
      }
    });

    this.audio.addEventListener('play', () => {
      this.isPlaying = true;
      this.updateUI();
    });

    this.audio.addEventListener('pause', () => {
      this.isPlaying = false;
      this.isLoading = false;
      this.clearWatchdog();
      this.updateUI();
      if (typeof app !== 'undefined' && app.renderRadios) {
        app.updateRadioCardsActiveState();
      }
    });

    this.audio.addEventListener('ended', () => {
      this.handleTrackEnded();
    });

    this.audio.addEventListener('timeupdate', () => {
      this.updateProgress();
    });

    this.audio.addEventListener('error', (e) => {
      console.warn('Audio playback error on URL:', this.audio.src, e);
      this.handlePlaybackError();
    });
  }

  clearWatchdog() {
    if (this.streamWatchdog) {
      clearTimeout(this.streamWatchdog);
      this.streamWatchdog = null;
    }
  }

  startWatchdog() {
    this.clearWatchdog();
    if (this.currentType === 'radio') {
      this.streamWatchdog = setTimeout(() => {
        if (this.isLoading && !this.isPlaying) {
          console.warn('Stream buffering timed out, attempting next fallback URL...');
          this.handlePlaybackError();
        }
      }, 4500);
    }
  }

  handlePlaybackError() {
    this.clearWatchdog();

    // محاولة تشغيل الروابط البديلة (Fallback URLs) في حالة وجودها للإذاعة
    if (this.currentType === 'radio' && this.activeRadioObj && this.activeRadioObj.fallbackUrls) {
      if (this.fallbackIndex < this.activeRadioObj.fallbackUrls.length) {
        const fallbackUrl = this.activeRadioObj.fallbackUrls[this.fallbackIndex];
        this.fallbackIndex++;
        console.log(`Trying fallback radio stream #${this.fallbackIndex}:`, fallbackUrl);
        this.isLoading = true;
        this.audio.src = fallbackUrl;
        this.audio.load();
        this.startWatchdog();
        this.audio.play().catch(e => {
          console.log('Fallback stream play error:', e);
          this.handlePlaybackError();
        });
        this.updateUI();
        return;
      }
    }

    this.isPlaying = false;
    this.isLoading = false;
    this.updateUI();
    if (typeof showToast === 'function') {
      showToast('تعذر الاتصال بالبث المباشر حالياً، يرجى تجربة إذاعة أخرى', 'warning');
    }
  }

  // تشغيل إذاعة قرآن كريم
  playRadio(radioObj) {
    // إذا كانت الإذاعة الحالية تعمل ونقر المستخدم عليها مجدداً، نقوم بالتبديل بين الإيقاف والتشغيل
    if (this.activeRadioObj && this.activeRadioObj.id === radioObj.id && this.currentType === 'radio') {
      this.togglePlay();
      return;
    }

    this.currentType = 'radio';
    this.activeRadioObj = radioObj;
    this.fallbackIndex = 0;
    this.isLoading = true;

    this.currentMetadata = {
      title: radioObj.name,
      subtitle: `${radioObj.category || 'إذاعة مباشرة'} - ${radioObj.country || 'العالم الإسلامي'}`,
      icon: radioObj.logo || 'fa-radio',
      url: radioObj.url,
      radioId: radioObj.id
    };

    try {
      this.audio.pause();
      this.audio.src = radioObj.url;
      this.audio.load();
      this.startWatchdog();
      const playPromise = this.audio.play();
      if (playPromise !== undefined) {
        playPromise.catch(error => {
          console.warn('Initial stream play error, attempting fallback:', error);
          this.handlePlaybackError();
        });
      }
    } catch (e) {
      console.error('Radio play exception:', e);
      this.handlePlaybackError();
    }

    this.showPlayerBar();
    this.updateUI();
    if (typeof app !== 'undefined' && app.updateRadioCardsActiveState) {
      app.updateRadioCardsActiveState();
    }
  }

  // تشغيل آية محددة أو قائمة آيات بالتتابع (EveryAyah)
  playAyahQueue(ayahsList, startIndex = 0, reciterFolder = 'Alafasy_128kbps', surahName = '') {
    this.currentType = 'ayah';
    this.activeRadioObj = null;
    this.queue = ayahsList.map(a => {
      const sNum = String(a.surahNumber || a.surahId || 1).padStart(3, '0');
      const aNum = String(a.numberInSurah || a.number || 1).padStart(3, '0');
      return {
        ...a,
        audioUrl: `https://everyayah.com/data/${reciterFolder}/${sNum}${aNum}.mp3`,
        surahName: surahName,
        reciterFolder: reciterFolder
      };
    });

    this.currentIndex = startIndex;
    this.playCurrentQueueItem();
  }

  playCurrentQueueItem() {
    if (this.currentIndex < 0 || this.currentIndex >= this.queue.length) {
      this.stop();
      return;
    }

    const item = this.queue[this.currentIndex];
    const reciterObj = QURAN_RECITERS.find(r => r.subFolder === item.reciterFolder) || { name: 'مشاري العفاسي' };

    this.currentMetadata = {
      title: `سورة ${item.surahName || ''} - الآية (${item.numberInSurah || item.number || 1})`,
      subtitle: `بصوت القارئ ${reciterObj.name}`,
      icon: 'fa-book-quran',
      ayahText: item.text,
      surahId: item.surahNumber || item.surahId,
      ayahNumber: item.numberInSurah || item.number
    };

    this.audio.src = item.audioUrl;
    this.audio.load();
    this.audio.play().then(() => {
      if (typeof highlightActiveAyah === 'function') {
        highlightActiveAyah(item.numberInSurah || item.number);
      }
    }).catch(e => console.log('Playback error:', e));

    this.showPlayerBar();
    this.updateUI();
  }

  // تشغيل سورة كاملة من سيرفرات MP3Quran
  playFullSurah(surahId, reciterSubFolder = null, surahName = '') {
    this.currentType = 'surah';
    this.activeRadioObj = null;
    const sId = Number(surahId);
    const sPad = String(sId).padStart(3, '0');
    
    const settings = storage.getSettings();
    const folder = reciterSubFolder || settings.defaultReciter || 'Alafasy_128kbps';
    const reciter = QURAN_RECITERS.find(r => r.subFolder === folder) || QURAN_RECITERS[0];
    
    const serverUrl = reciter.serverBase ? `${reciter.serverBase}/${sPad}.mp3` : `https://server8.mp3quran.net/afs/${sPad}.mp3`;

    this.currentMetadata = {
      title: `سورة ${surahName || sId}`,
      subtitle: `القارئ ${reciter.name}`,
      icon: 'fa-book-open',
      surahId: sId,
      reciterFolder: folder
    };

    this.audio.src = serverUrl;
    this.audio.load();
    this.audio.play().catch(e => console.log('Surah stream error:', e));
    this.showPlayerBar();
    this.updateUI();
  }

  togglePlay() {
    if (this.audio.src) {
      if (this.isPlaying) {
        this.audio.pause();
      } else {
        this.isLoading = true;
        this.updateUI();
        this.audio.play().catch(e => {
          console.log(e);
          this.handlePlaybackError();
        });
      }
    }
  }

  next() {
    if (this.currentType === 'ayah' && this.queue.length > 0) {
      if (this.currentIndex < this.queue.length - 1) {
        this.currentIndex++;
        this.playCurrentQueueItem();
      }
    }
  }

  prev() {
    if (this.currentType === 'ayah' && this.queue.length > 0) {
      if (this.currentIndex > 0) {
        this.currentIndex--;
        this.playCurrentQueueItem();
      }
    }
  }

  stop() {
    this.audio.pause();
    this.audio.currentTime = 0;
    this.isPlaying = false;
    this.isLoading = false;
    this.activeRadioObj = null;
    this.updateUI();
    if (typeof app !== 'undefined' && app.updateRadioCardsActiveState) {
      app.updateRadioCardsActiveState();
    }
  }

  seek(percent) {
    if (this.audio.duration && !isNaN(this.audio.duration)) {
      this.audio.currentTime = (percent / 100) * this.audio.duration;
    }
  }

  setVolume(val) {
    this.volume = Math.max(0, Math.min(1, val));
    this.audio.volume = this.volume;
    const volIcon = document.getElementById('player-vol-icon');
    if (volIcon) {
      volIcon.className = this.volume === 0 ? 'fas fa-volume-xmark' : (this.volume < 0.5 ? 'fas fa-volume-low' : 'fas fa-volume-high');
    }
  }

  handleTrackEnded() {
    if (this.repeatMode === 'one') {
      this.audio.currentTime = 0;
      this.audio.play();
      return;
    }

    if (this.currentType === 'ayah' && this.autoPlayNext) {
      if (this.currentIndex < this.queue.length - 1) {
        this.currentIndex++;
        this.playCurrentQueueItem();
      } else if (this.repeatMode === 'all') {
        this.currentIndex = 0;
        this.playCurrentQueueItem();
      } else {
        this.isPlaying = false;
        this.updateUI();
      }
    } else {
      this.isPlaying = false;
      this.updateUI();
    }
  }

  showPlayerBar() {
    const bar = document.getElementById('global-audio-player');
    if (bar) {
      bar.classList.add('active');
    }
  }

  hidePlayerBar() {
    this.stop();
    const bar = document.getElementById('global-audio-player');
    if (bar) {
      bar.classList.remove('active');
    }
  }

  updateUI() {
    const playBtn = document.getElementById('player-play-btn');
    const titleEl = document.getElementById('player-title');
    const subtitleEl = document.getElementById('player-subtitle');
    const iconEl = document.getElementById('player-icon');
    const eqBars = document.querySelectorAll('.equalizer-bar');

    if (playBtn) {
      if (this.isLoading) {
        playBtn.innerHTML = '<i class="fas fa-spinner fa-spin"></i>';
      } else if (this.isPlaying) {
        playBtn.innerHTML = '<i class="fas fa-pause"></i>';
      } else {
        playBtn.innerHTML = '<i class="fas fa-play"></i>';
      }
    }

    if (this.currentMetadata) {
      if (titleEl) titleEl.textContent = this.currentMetadata.title || 'مشغل القرآن الكريم';
      if (subtitleEl) subtitleEl.textContent = this.currentMetadata.subtitle || '';
      if (iconEl && this.currentMetadata.icon) {
        iconEl.className = `fas ${this.currentMetadata.icon}`;
      }
    }

    eqBars.forEach(bar => {
      if (this.isPlaying) {
        bar.classList.add('animating');
      } else {
        bar.classList.remove('animating');
      }
    });
  }

  updateProgress() {
    const progressBar = document.getElementById('player-progress-fill');
    const currentTimeEl = document.getElementById('player-current-time');
    const durationEl = document.getElementById('player-duration');

    if (this.currentType === 'radio') {
      if (currentTimeEl) currentTimeEl.textContent = 'بث حي';
      if (durationEl) durationEl.textContent = 'مباشر 🔴';
      if (progressBar) progressBar.style.width = '100%';
      return;
    }

    if (this.audio.duration && !isNaN(this.audio.duration)) {
      const percent = (this.audio.currentTime / this.audio.duration) * 100;
      if (progressBar) progressBar.style.width = `${percent}%`;

      if (currentTimeEl) currentTimeEl.textContent = this.formatTime(this.audio.currentTime);
      if (durationEl) durationEl.textContent = this.formatTime(this.audio.duration);
    } else {
      if (currentTimeEl) currentTimeEl.textContent = this.formatTime(this.audio.currentTime || 0);
      if (durationEl) durationEl.textContent = '--:--';
    }
  }

  formatTime(secs) {
    const mins = Math.floor(secs / 60);
    const remSecs = Math.floor(secs % 60);
    return `${String(mins).padStart(2, '0')}:${String(remSecs).padStart(2, '0')}`;
  }
}

const audioPlayer = new AudioPlayerManager();
