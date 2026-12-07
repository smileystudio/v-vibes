/**
 * V VIBES • Web Audio API Synthesizer & Jukebox Engine
 * Generates custom acoustic harmonic patterns for Vasuki Vaibhav's signature melodies
 */

class VVibesAudioEngine {
  constructor() {
    this.audioCtx = null;
    this.masterGain = null;
    this.isPlaying = false;
    this.currentTrackIndex = 0;
    this.playbackTimer = null;
    this.currentSecond = 0;
    this.trackDuration = 16; // 16-second preview loops
    this.loopInterval = null;
    this.volume = 0.7;

    // Signature track note sequences (frequencies, durations, and tone styles)
    this.tracks = [
      {
        id: 0,
        title: "Manasina Olage",
        movie: "Rama Rama Re... (Oct 21, 2016)",
        mood: "Rustic Folk / Acoustic Soul",
        role: "Vasuki Vocals & Comp.",
        lyrics: "ಮನಸಿನ ಒಳಗೆ ಹರಿಯೋ ನದಿಯೋ... ಕಣ್ಣಿನ ತುದಿಗೆ ತಂಗಿದ ಹನಿಯೋ...<br><em>(Manasina Olage Hariyo Nadiyo... Kannina Tudige Tangida Haniyo...)</em>",
        type: "folk_acoustic",
        bpm: 96,
        melody: [
          { note: 293.66, dur: 0.5 }, // D4
          { note: 329.63, dur: 0.5 }, // E4
          { note: 349.23, dur: 1.0 }, // F4
          { note: 392.00, dur: 0.5 }, // G4
          { note: 440.00, dur: 1.0 }, // A4
          { note: 392.00, dur: 0.5 }, // G4
          { note: 349.23, dur: 0.5 }, // F4
          { note: 329.63, dur: 1.0 }, // E4
          { note: 293.66, dur: 1.5 }, // D4
          { note: 261.63, dur: 0.5 }, // C4
          { note: 293.66, dur: 2.0 }  // D4
        ]
      },
      {
        id: 1,
        title: "Arere Avala Naguva",
        movie: "Sarkari Hi. Pra. Shaale (2018)",
        mood: "Coastal Romance / Melodic",
        role: "Composer & Arranger",
        lyrics: "ಅರೆರೆ ಅವಳ ನಗುವಾ... ನೋಡೋ ಆಸೆಯು ನನಗೀಗ...<br><em>(Arere Avala Naguva... Nodo Aaseyu Nanageega...)</em>",
        type: "flute_romance",
        bpm: 104,
        melody: [
          { note: 392.00, dur: 0.5 }, // G4
          { note: 440.00, dur: 0.5 }, // A4
          { note: 493.88, dur: 0.5 }, // B4
          { note: 587.33, dur: 1.0 }, // D5
          { note: 523.25, dur: 0.5 }, // C5
          { note: 493.88, dur: 0.5 }, // B4
          { note: 440.00, dur: 1.0 }, // A4
          { note: 392.00, dur: 1.5 }  // G4
        ]
      },
      {
        id: 2,
        title: "Dadda Song",
        movie: "Sarkari Hi. Pra. Shaale (2018)",
        mood: "School Nostalgia / Playful",
        role: "Filmfare Winner Composition",
        lyrics: "ದಡ್ಡ.. ದಡ್ಡ.. ನಾನ್ ದಡ್ಡ ಅಂತ ಯಾರಂದ್ರು ಗುರು!<br><em>(Dadda.. Dadda.. Naan Dadda Antha Yaarandru Guru!)</em>",
        type: "playful_pluck",
        bpm: 118,
        melody: [
          { note: 261.63, dur: 0.3 }, // C4
          { note: 329.63, dur: 0.3 }, // E4
          { note: 392.00, dur: 0.3 }, // G4
          { note: 523.25, dur: 0.6 }, // C5
          { note: 392.00, dur: 0.3 }, // G4
          { note: 329.63, dur: 0.3 }, // E4
          { note: 293.66, dur: 0.6 }, // D4
          { note: 261.63, dur: 0.8 }  // C4
        ]
      },
      {
        id: 3,
        title: "Ninna Gungalli",
        movie: "Badava Rascal (2021)",
        mood: "Romantic Earworm / Guitar",
        role: "Filmfare Award Winning Song",
        lyrics: "ನಿನ್ನ ಗುಂಗಲ್ಲೇ ಕಳೆದು ಹೋಗೋ ಆಸೆ ನನಗೀಗ...<br><em>(Ninna Gungalli Kaledu Hogo Aase Nanageega...)</em>",
        type: "guitar_ballad",
        bpm: 100,
        melody: [
          { note: 329.63, dur: 0.5 }, // E4
          { note: 392.00, dur: 0.5 }, // G4
          { note: 440.00, dur: 0.75 },// A4
          { note: 493.88, dur: 0.5 }, // B4
          { note: 440.00, dur: 0.5 }, // A4
          { note: 392.00, dur: 0.5 }, // G4
          { note: 329.63, dur: 1.2 }  // E4
        ]
      },
      {
        id: 4,
        title: "The Bangalore Song",
        movie: "French Biriyani (2020)",
        mood: "Quirky City Rap / Folk Fusion",
        role: "Composer & Lyricist",
        lyrics: "ಯೆನ್ ಸ್ವಲ್ಪ್ ನೋಡಿ ಸ್ವಾಮಿ ನಮ್ಮ ಬೆಂಗಳೂರು ಗತ್ತು!<br><em>(Yen Swalpa Nodi Swami Namma Bengaluru Gatthu!)</em>",
        type: "urban_beat",
        bpm: 122,
        melody: [
          { note: 220.00, dur: 0.25 }, // A3
          { note: 220.00, dur: 0.25 }, // A3
          { note: 261.63, dur: 0.25 }, // C4
          { note: 293.66, dur: 0.5 },  // D4
          { note: 329.63, dur: 0.25 }, // E4
          { note: 293.66, dur: 0.25 }, // D4
          { note: 220.00, dur: 0.5 }   // A3
        ]
      },
      {
        id: 5,
        title: "Ninna Sanihake",
        movie: "Ninna Sanihake (2021)",
        mood: "Poetic Love Ballad",
        role: "SIIMA Best Lyricist Winner",
        lyrics: "ನಿನ್ನ ಸನಿಹಕೆ ಬಂದು ನಿಂತಾಗ ಮನಸು ಮೌನವಾಯ್ತು...<br><em>(Ninna Sanihake Bandu Nintaaga Manasu Mounavaaytu...)</em>",
        type: "piano_lyric",
        bpm: 88,
        melody: [
          { note: 349.23, dur: 0.6 }, // F4
          { note: 440.00, dur: 0.6 }, // A4
          { note: 523.25, dur: 0.8 }, // C5
          { note: 493.88, dur: 0.4 }, // B4
          { note: 440.00, dur: 0.8 }, // A4
          { note: 349.23, dur: 1.4 }  // F4
        ]
      }
    ];

    this.initAudioContext();
  }

  initAudioContext() {
    const AudioContext = window.AudioContext || window.webkitAudioContext;
    if (AudioContext) {
      this.audioCtx = new AudioContext();
      this.masterGain = this.audioCtx.createGain();
      this.masterGain.gain.setValueAtTime(this.volume, this.audioCtx.currentTime);
      this.masterGain.connect(this.audioCtx.destination);
    }
  }

  ensureContextRunning() {
    if (!this.audioCtx) {
      this.initAudioContext();
    }
    if (this.audioCtx && this.audioCtx.state === 'suspended') {
      this.audioCtx.resume();
    }
  }

  playNote(freq, duration, type = 'folk_acoustic', startTime = 0) {
    if (!this.audioCtx || !this.isPlaying) return;

    const osc = this.audioCtx.createOscillator();
    const noteGain = this.audioCtx.createGain();

    if (type === 'flute_romance') {
      osc.type = 'sine';
    } else if (type === 'urban_beat') {
      osc.type = 'sawtooth';
    } else {
      osc.type = 'triangle'; // Rich acoustic warmth
    }

    osc.frequency.setValueAtTime(freq, startTime);

    // Natural acoustic envelope: gentle attack, exponential decay
    const attack = 0.04;
    const decay = duration * 0.9;
    noteGain.gain.setValueAtTime(0.001, startTime);
    noteGain.gain.exponentialRampToValueAtTime(0.45 * this.volume, startTime + attack);
    noteGain.gain.exponentialRampToValueAtTime(0.001, startTime + attack + decay);

    osc.connect(noteGain);
    noteGain.connect(this.masterGain);

    osc.start(startTime);
    osc.stop(startTime + attack + decay + 0.1);
  }

  playPercussionPulse(startTime) {
    if (!this.audioCtx || !this.isPlaying) return;
    // Gentle acoustic folk shaker / tabla click
    const osc = this.audioCtx.createOscillator();
    const gain = this.audioCtx.createGain();
    osc.type = 'sine';
    osc.frequency.setValueAtTime(80, startTime);
    osc.frequency.exponentialRampToValueAtTime(30, startTime + 0.08);

    gain.gain.setValueAtTime(0.25 * this.volume, startTime);
    gain.gain.exponentialRampToValueAtTime(0.001, startTime + 0.08);

    osc.connect(gain);
    gain.connect(this.masterGain);

    osc.start(startTime);
    osc.stop(startTime + 0.09);
  }

  scheduleMelodyLoop() {
    if (!this.isPlaying || !this.audioCtx) return;

    const track = this.tracks[this.currentTrackIndex];
    let now = this.audioCtx.currentTime + 0.05;

    let totalMelodyTime = 0;
    track.melody.forEach(item => {
      this.playNote(item.note, item.dur, track.type, now + totalMelodyTime);
      // Add light rhythmic tap every beat
      if (Math.random() > 0.4) {
        this.playPercussionPulse(now + totalMelodyTime);
      }
      totalMelodyTime += item.dur;
    });

    // Schedule next loop repetition
    const loopDurationMs = Math.max(totalMelodyTime * 1000, 3000);
    this.loopInterval = setTimeout(() => {
      if (this.isPlaying) {
        this.scheduleMelodyLoop();
      }
    }, loopDurationMs);
  }

  playTrack(index) {
    this.ensureContextRunning();
    this.currentTrackIndex = index;
    this.isPlaying = true;
    this.currentSecond = 0;

    clearTimeout(this.loopInterval);
    clearInterval(this.playbackTimer);

    this.scheduleMelodyLoop();

    // Start playback progress timer
    this.playbackTimer = setInterval(() => {
      this.currentSecond += 0.25;
      if (this.currentSecond >= this.trackDuration) {
        // Auto advance to next track
        this.nextTrack();
        return;
      }
      if (window.onVVibesAudioProgress) {
        window.onVVibesAudioProgress(this.currentSecond, this.trackDuration);
      }
    }, 250);

    if (window.onVVibesTrackChange) {
      window.onVVibesTrackChange(this.tracks[this.currentTrackIndex], true);
    }
  }

  pause() {
    this.isPlaying = false;
    clearTimeout(this.loopInterval);
    clearInterval(this.playbackTimer);
    if (window.onVVibesTrackChange) {
      window.onVVibesTrackChange(this.tracks[this.currentTrackIndex], false);
    }
  }

  togglePlay() {
    if (this.isPlaying) {
      this.pause();
    } else {
      this.playTrack(this.currentTrackIndex);
    }
  }

  nextTrack() {
    let nextIndex = (this.currentTrackIndex + 1) % this.tracks.length;
    this.playTrack(nextIndex);
  }

  prevTrack() {
    let prevIndex = (this.currentTrackIndex - 1 + this.tracks.length) % this.tracks.length;
    this.playTrack(prevIndex);
  }

  setVolume(volPercent) {
    this.volume = volPercent / 100;
    if (this.masterGain && this.audioCtx) {
      this.masterGain.gain.setValueAtTime(this.volume, this.audioCtx.currentTime);
    }
  }

  seek(percent) {
    this.currentSecond = percent * this.trackDuration;
  }
}

// Global audio engine instance
window.vVibesAudio = new VVibesAudioEngine();
