/**
 * V VIBES • 10 YEARS OF VASUKI VAIBHAV (OCT 21, 2016 – OCT 21, 2026)
 * Main Interactive Logic & GSAP Orchestration
 */

document.addEventListener('DOMContentLoaded', () => {

  // --------------------------------------------------------------------------
  // SPOTIFY FLOATING ACTION BUTTON (FAB) - IDLE & ACTIVE STATES
  // --------------------------------------------------------------------------
  const fabBtn = document.getElementById('fabBtn');
  const spotifySection = document.getElementById('spotify');

  if (fabBtn) {
    fabBtn.addEventListener('click', () => {
      fabBtn.classList.toggle('active');
      if (spotifySection) {
        spotifySection.scrollIntoView({ behavior: 'smooth', block: 'center' });
      }
    });

    // Observe scroll position: set active state when in/near Spotify section, idle otherwise
    window.addEventListener('scroll', () => {
      if (spotifySection) {
        const rect = spotifySection.getBoundingClientRect();
        if (rect.top <= window.innerHeight * 0.75 && rect.bottom >= window.innerHeight * 0.25) {
          fabBtn.classList.add('active');
        } else {
          fabBtn.classList.remove('active');
        }
      }
    });
  }


  // --------------------------------------------------------------------------
  // 2. BIRTHDAY E-GIFT SPLASH SCREEN
  // --------------------------------------------------------------------------
  const birthdaySplash = document.getElementById('birthdaySplash');
  const openGiftBtn = document.getElementById('openGiftBtn');
  let heroTl = null;

  function launchBirthdayConfetti() {
    if (typeof confetti !== 'function') return;
    const colors = ['#f59e0b', '#fbbf24', '#f97316', '#fde68a', '#ffffff'];
    confetti({ particleCount: 95, spread: 80, origin: { y: 0.55 }, colors });
    setTimeout(() => {
      confetti({ particleCount: 55, angle: 60, spread: 55, origin: { x: 0.1, y: 0.65 }, colors });
      confetti({ particleCount: 55, angle: 120, spread: 55, origin: { x: 0.9, y: 0.65 }, colors });
    }, 220);
  }

  function playMansindaIntroTune() {
    try {
      const AudioCtx = window.AudioContext || window.webkitAudioContext;
      if (!AudioCtx) return;
      const ctx = new AudioCtx();

      // Warm master filter for an acoustic guitar / folk-synth feel
      const masterFilter = ctx.createBiquadFilter();
      masterFilter.type = 'lowpass';
      masterFilter.frequency.setValueAtTime(1900, ctx.currentTime);
      masterFilter.connect(ctx.destination);

      // "Mansinda" exact melody:
      // D4.. E4.. G4.. F#4.. E4.. F#4.. D4.. E4.. D4.. D4..... + D4 major chord outro
      const mansindaMelody = [
        { freq: 293.66, delay: 0.00, dur: 0.36 }, // D4..
        { freq: 329.63, delay: 0.34, dur: 0.36 }, // E4..
        { freq: 392.00, delay: 0.68, dur: 0.38 }, // G4..
        { freq: 369.99, delay: 1.04, dur: 0.36 }, // F#4..
        { freq: 329.63, delay: 1.38, dur: 0.36 }, // E4..
        { freq: 369.99, delay: 1.72, dur: 0.38 }, // F#4..
        { freq: 293.66, delay: 2.08, dur: 0.36 }, // D4..
        { freq: 329.63, delay: 2.42, dur: 0.36 }, // E4..
        { freq: 293.66, delay: 2.76, dur: 0.36 }, // D4..
        { freq: 293.66, delay: 3.10, dur: 0.98 }, // D4.....
        // D4 major chord outro (D4 + F#4 + A4 + D5)
        { freq: 293.66, delay: 4.10, dur: 1.40, vol: 0.05 },
        { freq: 369.99, delay: 4.14, dur: 1.40, vol: 0.045 },
        { freq: 440.00, delay: 4.18, dur: 1.40, vol: 0.045 },
        { freq: 587.33, delay: 4.22, dur: 1.45, vol: 0.05 }
      ];

      mansindaMelody.forEach(({ freq, delay, dur, vol = 0.075 }) => {
        const start = ctx.currentTime + delay;
        const oscMain = ctx.createOscillator();
        const oscHarm = ctx.createOscillator();
        const gain = ctx.createGain();

        oscMain.type = 'triangle';
        oscMain.frequency.setValueAtTime(freq, start);

        oscHarm.type = 'sine';
        oscHarm.frequency.setValueAtTime(freq * 2, start);

        const harmGain = ctx.createGain();
        harmGain.gain.setValueAtTime(0.25, start);

        gain.gain.setValueAtTime(0.001, start);
        gain.gain.exponentialRampToValueAtTime(vol, start + 0.025);
        gain.gain.exponentialRampToValueAtTime(0.001, start + dur);

        oscMain.connect(gain);
        oscHarm.connect(harmGain);
        harmGain.connect(gain);
        gain.connect(masterFilter);

        oscMain.start(start);
        oscHarm.start(start);
        oscMain.stop(start + dur + 0.05);
        oscHarm.stop(start + dur + 0.05);
      });
    } catch (_) {
      // Ignore audio errors if autoplay/AudioContext is restricted
    }
  }

  if (birthdaySplash) {
    document.body.classList.add('splash-active');
  }

  if (openGiftBtn && birthdaySplash) {
    openGiftBtn.addEventListener('click', () => {
      launchBirthdayConfetti();
      playMansindaIntroTune();
      birthdaySplash.classList.add('is-closing');
      document.body.classList.remove('splash-active');

      setTimeout(() => {
        birthdaySplash.style.display = 'none';
      }, 680);

      if (heroTl) {
        heroTl.play(0);
      }
    });
  }


  // --------------------------------------------------------------------------
  // 3. GSAP SCROLL & MOVEMENT ANIMATIONS
  // --------------------------------------------------------------------------
  if (typeof gsap !== 'undefined') {
    if (typeof ScrollTrigger !== 'undefined') {
      gsap.registerPlugin(ScrollTrigger);
    }

    // Hero Timeline Entrance (paused while splash screen is open)
    heroTl = gsap.timeline({
      defaults: { ease: 'power3.out' },
      paused: Boolean(birthdaySplash)
    });

    heroTl
      .from('.hero-announcement', { y: -25, opacity: 0, duration: 0.8, delay: 0.2 })
      .from('.hero-kannada-tagline', { y: 20, opacity: 0, duration: 0.7 }, '-=0.4')
      .from('.hero-title', { y: 35, opacity: 0, duration: 1 }, '-=0.5')
      .from('.hero-subtitle', { y: 20, opacity: 0, duration: 0.8 }, '-=0.6')
      .from('.hero-stats-grid .stat-card', {
        y: 30,
        opacity: 0,
        stagger: 0.1,
        duration: 0.8
      }, '-=0.5')
      .from('.hero-cta-group', { y: 20, opacity: 0, duration: 0.7 }, '-=0.4');

    // Stats Counter Animation
    const statNumbers = document.querySelectorAll('.stat-number');
    statNumbers.forEach(el => {
      const target = parseInt(el.getAttribute('data-target'), 10) || 0;
      ScrollTrigger.create({
        trigger: el,
        start: 'top 90%',
        once: true,
        onEnter: () => {
          gsap.to(el, {
            innerHTML: target,
            duration: 2,
            ease: 'power2.out',
            snap: { innerHTML: 1 },
            onUpdate: function () {
              if (target >= 100) {
                el.innerHTML = Math.round(this.targets()[0].innerHTML) + '+';
              }
            }
          });
        }
      });
    });

    // Then & Now Bookends Reveal
    gsap.from('.era-2016', {
      scrollTrigger: {
        trigger: '#decade-bookends',
        start: 'top 75%'
      },
      x: -50,
      opacity: 0,
      duration: 1,
      ease: 'power3.out'
    });

    gsap.from('.era-2026', {
      scrollTrigger: {
        trigger: '#decade-bookends',
        start: 'top 75%'
      },
      x: 50,
      opacity: 0,
      duration: 1,
      ease: 'power3.out'
    });

    gsap.from('.bookends-divider', {
      scrollTrigger: {
        trigger: '#decade-bookends',
        start: 'top 75%'
      },
      scale: 0.5,
      opacity: 0,
      duration: 0.8,
      ease: 'back.out(1.7)'
    });

    // Timeline Items Stagger Reveal
    const timelineItems = document.querySelectorAll('.timeline-item');
    timelineItems.forEach((item) => {
      gsap.from(item, {
        scrollTrigger: {
          trigger: item,
          start: 'top 85%'
        },
        y: 40,
        opacity: 0,
        duration: 0.7,
        ease: 'power2.out'
      });
    });

    // General Fade Up for Section Headers and Cards
    const fadeUps = document.querySelectorAll('.theatre-card, .award-trophy-card, .spotify-container');
    fadeUps.forEach(elem => {
      gsap.from(elem, {
        scrollTrigger: {
          trigger: elem,
          start: 'top 85%'
        },
        y: 35,
        opacity: 0,
        duration: 0.7,
        ease: 'power2.out'
      });
    });
  }


  // --------------------------------------------------------------------------
  // 4. TIMELINE SCRUBBER INTERACTION
  // --------------------------------------------------------------------------
  const scrubBtns = document.querySelectorAll('.scrub-btn');
  const timelineCards = document.querySelectorAll('.timeline-item');

  scrubBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      scrubBtns.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');

      const year = btn.getAttribute('data-year');
      const targetCard = document.querySelector(`.timeline-item[data-year="${year}"]`);

      if (targetCard) {
        targetCard.scrollIntoView({ behavior: 'smooth', block: 'center' });
        // Pulse effect
        if (typeof gsap !== 'undefined') {
          gsap.fromTo(targetCard.querySelector('.timeline-card'), 
            { scale: 0.96, borderColor: 'var(--primary)' },
            { scale: 1, duration: 0.5, ease: 'back.out(2)' }
          );
        }
      }
    });
  });


  // --------------------------------------------------------------------------
  // 5. DISCOGRAPHY / FILMOGRAPHY FILTERING
  // --------------------------------------------------------------------------
  const filterPills = document.querySelectorAll('.filter-pill');
  const discoCards = document.querySelectorAll('.disco-card');

  filterPills.forEach(pill => {
    pill.addEventListener('click', () => {
      filterPills.forEach(p => p.classList.remove('active'));
      pill.classList.add('active');

      const filter = pill.getAttribute('data-filter');

      discoCards.forEach(card => {
        const roles = card.getAttribute('data-role') || '';
        if (filter === 'all' || roles.includes(filter)) {
          card.style.display = 'flex';
          if (typeof gsap !== 'undefined') {
            gsap.fromTo(card, { opacity: 0, scale: 0.95 }, { opacity: 1, scale: 1, duration: 0.35 });
          }
        } else {
          card.style.display = 'none';
        }
      });
    });
  });


  // --------------------------------------------------------------------------
  // 7. INTERACTIVE 10-YEAR FAN TRIVIA QUIZ
  // --------------------------------------------------------------------------
  const quizData = [
    {
      question: "On which exact date did Vasuki Vaibhav make his cinematic music debut with Rama Rama Re...?",
      options: [
        "October 21, 2016",
        "August 15, 2015",
        "December 7, 2017",
        "November 1, 2018"
      ],
      correct: 0,
      explanation: "Exactly 10 years ago today, on October 21, 2016, Rama Rama Re... hit the screens with Vasuki's iconic acoustic music!"
    },
    {
      question: "For which blockbuster soundtrack did Vasuki Vaibhav win his first Filmfare Award for Best Music Director – Kannada?",
      options: [
        "Badava Rascal",
        "Sarkari Hi. Pra. Shaale, Kasaragodu, Koduge: Ramanna Rai",
        "French Biriyani",
        "Tagaru Palya"
      ],
      correct: 1,
      explanation: "His evocative music in Rishab Shetty's 'Sarkari Hi. Pra. Shaale' (including 'Dadda Song' and 'Karavali') won him the 66th Filmfare Award South!"
    },
    {
      question: "In Bigg Boss Kannada Season 7, which position did Vasuki Vaibhav win after spending 112 days in the house?",
      options: [
        "Winner",
        "First Runner-Up",
        "Second Runner-Up",
        "Fourth Place"
      ],
      correct: 2,
      explanation: "Vasuki was the beloved Second Runner-Up, winning hearts across Karnataka by composing songs on the fly!"
    },
    {
      question: "For which romantic title song did Vasuki Vaibhav win the SIIMA Award for Best Lyricist in 2022?",
      options: [
        "Ninna Gungalli (Badava Rascal)",
        "Ninna Sanihake (Ninna Sanihake)",
        "Innunu Bekagide (Mundina Nildana)",
        "Arere Avala Naguva"
      ],
      correct: 1,
      explanation: "His poetic lyrics for 'Ninna Sanihake' earned him the coveted SIIMA Best Lyricist Award!"
    },
    {
      question: "Which high-voltage 2026 action entertainer starring Daali Dhananjaya features Vasuki Vaibhav as music director on his 10th anniversary?",
      options: [
        "Vikrant Rona",
        "Anna From Mexico",
        "French Biriyani",
        "Mafia"
      ],
      correct: 1,
      explanation: "Released in October 2026, 'Anna From Mexico' marks 10 years of Vasuki Vaibhav & Daali Dhananjaya's musical partnership!"
    }
  ];

  let currentQIndex = 0;
  let quizScore = 0;

  const quizCurrentQ = document.getElementById('quizCurrentQ');
  const quizScoreEl = document.getElementById('quizScore');
  const quizQuestionText = document.getElementById('quizQuestionText');
  const quizOptionsContainer = document.getElementById('quizOptions');
  const quizFeedback = document.getElementById('quizFeedback');
  const quizNextBtn = document.getElementById('quizNextBtn');
  const quizRestartBtn = document.getElementById('quizRestartBtn');

  function renderQuizQuestion() {
    if (!quizQuestionText || !quizOptionsContainer) return;

    const q = quizData[currentQIndex];
    if (quizCurrentQ) quizCurrentQ.textContent = currentQIndex + 1;
    quizQuestionText.textContent = q.question;
    quizOptionsContainer.innerHTML = '';
    quizFeedback.innerHTML = '';
    quizFeedback.className = 'quiz-feedback';
    quizNextBtn.style.display = 'none';
    quizRestartBtn.style.display = 'none';

    q.options.forEach((optText, index) => {
      const btn = document.createElement('button');
      btn.className = 'quiz-opt-btn';
      btn.textContent = `${String.fromCharCode(65 + index)}. ${optText}`;
      btn.addEventListener('click', () => handleQuizAnswer(index, btn));
      quizOptionsContainer.appendChild(btn);
    });
  }

  function handleQuizAnswer(selectedIndex, clickedBtn) {
    const q = quizData[currentQIndex];
    const allBtns = quizOptionsContainer.querySelectorAll('.quiz-opt-btn');

    // Disable all options
    allBtns.forEach(b => b.disabled = true);

    if (selectedIndex === q.correct) {
      quizScore++;
      if (quizScoreEl) quizScoreEl.textContent = quizScore;
      clickedBtn.classList.add('correct');
      quizFeedback.innerHTML = `<i class="fa-solid fa-circle-check"></i> Correct! ${q.explanation}`;
      quizFeedback.className = 'quiz-feedback correct';

      // Launch micro-confetti
      if (typeof confetti === 'function') {
        confetti({
          particleCount: 45,
          spread: 60,
          origin: { y: 0.7 }
        });
      }
    } else {
      clickedBtn.classList.add('wrong');
      allBtns[q.correct].classList.add('correct');
      quizFeedback.innerHTML = `<i class="fa-solid fa-circle-xmark"></i> Not quite! ${q.explanation}`;
      quizFeedback.className = 'quiz-feedback wrong';
    }

    if (currentQIndex < quizData.length - 1) {
      quizNextBtn.style.display = 'inline-flex';
    } else {
      // Quiz completed!
      setTimeout(() => {
        showQuizResults();
      }, 1500);
    }
  }

  function showQuizResults() {
    quizQuestionText.textContent = `Decade Quiz Completed! You scored ${quizScore} out of ${quizData.length}!`;
    quizOptionsContainer.innerHTML = '';
    
    let resultMsg = "";
    if (quizScore === 5) {
      resultMsg = '<i class="fa-solid fa-trophy"></i> Pure Genius! You are the ultimate Vasuki Vaibhav superfan!';
      if (typeof confetti === 'function') {
        confetti({ particleCount: 120, spread: 100, origin: { y: 0.6 } });
      }
    } else if (quizScore >= 3) {
      resultMsg = '<i class="fa-solid fa-star"></i> Great Job! You know his journey and soundtracks inside out!';
    } else {
      resultMsg = '<i class="fa-solid fa-music"></i> Good effort! Explore his 10-year discography above to learn more.';
    }

    quizFeedback.innerHTML = resultMsg;
    quizFeedback.className = 'quiz-feedback correct';
    quizNextBtn.style.display = 'none';
    quizRestartBtn.style.display = 'inline-flex';
  }

  if (quizNextBtn) {
    quizNextBtn.addEventListener('click', () => {
      currentQIndex++;
      renderQuizQuestion();
    });
  }

  if (quizRestartBtn) {
    quizRestartBtn.addEventListener('click', () => {
      currentQIndex = 0;
      quizScore = 0;
      if (quizScoreEl) quizScoreEl.textContent = 0;
      renderQuizQuestion();
    });
  }

  renderQuizQuestion();


  // --------------------------------------------------------------------------
  // 8. AMBIENT BACKGROUND PARTICLES (CANVAS)
  // --------------------------------------------------------------------------
  const canvas = document.getElementById('particleCanvas');
  if (canvas) {
    const ctx = canvas.getContext('2d');
    let width = canvas.width = window.innerWidth;
    let height = canvas.height = window.innerHeight;

    window.addEventListener('resize', () => {
      width = canvas.width = window.innerWidth;
      height = canvas.height = window.innerHeight;
    });

    const musicNotes = ['♪', '♫', '♬', '♩', '✦'];
    const particles = [];

    for (let i = 0; i < 28; i++) {
      particles.push({
        x: Math.random() * width,
        y: Math.random() * height,
        symbol: musicNotes[Math.floor(Math.random() * musicNotes.length)],
        size: Math.random() * 14 + 10,
        speedY: Math.random() * 0.4 + 0.15,
        speedX: (Math.random() - 0.5) * 0.3,
        opacity: Math.random() * 0.45 + 0.15
      });
    }

    function animateParticles() {
      ctx.clearRect(0, 0, width, height);

      const style = getComputedStyle(document.documentElement);
      const primaryColor = style.getPropertyValue('--primary').trim() || '#f59e0b';

      ctx.fillStyle = primaryColor;

      particles.forEach(p => {
        ctx.globalAlpha = p.opacity;
        ctx.font = `${p.size}px serif`;
        ctx.fillText(p.symbol, p.x, p.y);

        p.y -= p.speedY;
        p.x += p.speedX;

        if (p.y < -20) {
          p.y = height + 20;
          p.x = Math.random() * width;
        }
        if (p.x < -20) p.x = width + 20;
        if (p.x > width + 20) p.x = -20;
      });

      requestAnimationFrame(animateParticles);
    }

    animateParticles();
  }


  // --------------------------------------------------------------------------
  // 9. MOBILE APP BOTTOM TAB BAR SCROLL-SPY
  // --------------------------------------------------------------------------
  const appNavItems = document.querySelectorAll('.app-nav-item');
  if (appNavItems.length > 0 && 'IntersectionObserver' in window) {
    const setActiveTab = (sectionId) => {
      appNavItems.forEach(item => {
        item.classList.toggle('active', item.getAttribute('data-section') === sectionId);
      });
    };

    appNavItems.forEach(item => {
      item.addEventListener('click', () => {
        setActiveTab(item.getAttribute('data-section'));
      });
    });

    const sectionObserver = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          setActiveTab(entry.target.id);
        }
      });
    }, { rootMargin: '-35% 0px -50% 0px', threshold: 0.01 });

    ['hero', 'timeline', 'discography', 'spotify', 'awards'].forEach(id => {
      const el = document.getElementById(id);
      if (el) sectionObserver.observe(el);
    });
  }

});
