'use strict';

const TOTAL_QUESTIONS = 10;
const TIMER_SECONDS   = 20;
const MAX_SCORE       = TOTAL_QUESTIONS * 10; // 글자만 맞추면 10점 × 10문제 = 100점

const state = {
  questions:     [],
  currentIndex:  0,
  score:         0,
  timerInterval: null,
  timeLeft:      TIMER_SECONDS,
  answered:      false,
  choices:       [],
  correctIndex:  -1,
  flipped:       false, // 사진을 봤는지 여부
  level:         1,     // 현재 선택된 단계
  breedsPool:    [],    // 현재 단계의 견종 풀
};

const screens = {
  welcome: document.getElementById('screen-welcome'),
  quiz:    document.getElementById('screen-quiz'),
  end:     document.getElementById('screen-end'),
};

const $ = id => document.getElementById(id);

// ── Screen management ─────────────────────
function showScreen(name) {
  Object.values(screens).forEach(s => s.classList.remove('active'));
  screens[name].classList.add('active');
}

// ── Fisher-Yates shuffle ──────────────────
function shuffle(arr) {
  const a = [...arr];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

const DECK_KEY     = 'dog_quiz_deck';
const DECK_VER_KEY = 'dog_quiz_deck_ver';

// 단계별 견종 수 계산 (25종씩 증가, 6단계)
function getBreedsForLevel(level) {
  const count = level * 25; // 1단계=25, 2단계=50, ..., 6단계=150
  return BREEDS.slice(0, Math.min(count, 150));
}

function buildQuestions() {
  const breedsForLevel = getBreedsForLevel(state.level);
  state.breedsPool = breedsForLevel;
  
  let deck;
  try {
    const ver  = parseInt(localStorage.getItem(DECK_VER_KEY), 10);
    const raw  = JSON.parse(localStorage.getItem(DECK_KEY));
    const valid = ver === breedsForLevel.length &&
      Array.isArray(raw) && raw.length > 0 &&
      raw.every(i => Number.isInteger(i) && i >= 0 && i < breedsForLevel.length);
    deck = valid ? raw : shuffle(breedsForLevel.map((_, i) => i));
  } catch (_) {
    deck = shuffle(breedsForLevel.map((_, i) => i));
  }

  const indices = [];
  while (indices.length < TOTAL_QUESTIONS) {
    if (deck.length === 0) deck = shuffle(breedsForLevel.map((_, i) => i));
    indices.push(deck.shift());
  }

  localStorage.setItem(DECK_KEY, JSON.stringify(deck));
  localStorage.setItem(DECK_VER_KEY, String(breedsForLevel.length));
  state.questions = indices.map(i => breedsForLevel[i]);
}

function generateChoices(correctBreed) {
  const pool = shuffle(state.breedsPool.filter(b => b !== correctBreed));
  const all  = shuffle([correctBreed, ...pool.slice(0, 3)]);
  return { choices: all, correctIndex: all.indexOf(correctBreed) };
}

// ── Timer ─────────────────────────────────
function startTimer() {
  state.timeLeft = TIMER_SECONDS;
  renderTimer();
  state.timerInterval = setInterval(() => {
    state.timeLeft--;
    renderTimer();
    if (state.timeLeft <= 0) { stopTimer(); handleAnswer(null); }
  }, 1000);
}

function stopTimer() {
  clearInterval(state.timerInterval);
  state.timerInterval = null;
}

function renderTimer() {
  const pct   = (state.timeLeft / TIMER_SECONDS) * 100;
  const bar   = $('timer-bar');
  const label = document.querySelector('.timer-label');
  bar.style.width              = pct + '%';
  $('timer-count').textContent = state.timeLeft;
  const urgent = state.timeLeft <= 5;
  bar.classList.toggle('urgent', urgent);
  label.classList.toggle('urgent', urgent);
}

// ── 음향 ─────────────────────────────────
const sfx = {
  bark:  new Audio('audio/bark.mp3'),
  growl: new Audio('audio/growl.mp3'),
};
sfx.bark.volume  = 0.85;
sfx.growl.volume = 0.80;
sfx.bark.load();
sfx.growl.load();

function playCorrect() {
  try { sfx.bark.currentTime = 0;  sfx.bark.play().catch(() => {}); } catch (_) {}
}

function playCorrectSound() {
  // Web Audio API로 정답 소리 생성
  try {
    const audioContext = new (window.AudioContext || window.webkitAudioContext)();
    const oscillator = audioContext.createOscillator();
    const gainNode = audioContext.createGain();
    
    oscillator.connect(gainNode);
    gainNode.connect(audioContext.destination);
    
    // 정답 소리: 두 개의 상승 음 (띠링~)
    oscillator.frequency.setValueAtTime(523.25, audioContext.currentTime); // C5
    oscillator.frequency.setValueAtTime(659.25, audioContext.currentTime + 0.1); // E5
    
    gainNode.gain.setValueAtTime(0.3, audioContext.currentTime);
    gainNode.gain.exponentialRampToValueAtTime(0.01, audioContext.currentTime + 0.3);
    
    oscillator.start(audioContext.currentTime);
    oscillator.stop(audioContext.currentTime + 0.3);
  } catch (_) {}
}

function playWrong() {
  try { sfx.growl.currentTime = 0; sfx.growl.play().catch(() => {}); } catch (_) {}
}

// ── 폭죽 confetti ─────────────────────────
function launchConfetti() {
  const canvas = $('confetti-canvas');
  const ctx    = canvas.getContext('2d');
  canvas.width  = window.innerWidth;
  canvas.height = window.innerHeight;
  canvas.style.display = 'block';

  const COLORS = ['#FF6B6B','#FFD93D','#6BCB77','#4ECDC4','#FF85A1','#A8D8EA','#FFB347','#B39DDB'];
  const particles = Array.from({ length: 150 }, () => ({
    x:     Math.random() * canvas.width,
    y:    -Math.random() * canvas.height * 0.5,
    w:     Math.random() * 13 + 6,
    h:     Math.random() * 7  + 4,
    color: COLORS[Math.floor(Math.random() * COLORS.length)],
    rot:   Math.random() * 360,
    rotV:  (Math.random() - 0.5) * 9,
    vy:    Math.random() * 3.5 + 2,
    vx:    (Math.random() - 0.5) * 2.5,
    opacity: 1,
  }));

  const start = Date.now(); let raf;
  (function draw() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    const e = Date.now() - start; let alive = false;
    for (const p of particles) {
      p.y += p.vy; p.x += p.vx; p.rot += p.rotV;
      if (e > 1800) p.opacity -= 0.022;
      if (p.opacity <= 0) continue;
      alive = true;
      ctx.save(); ctx.globalAlpha = p.opacity;
      ctx.translate(p.x, p.y); ctx.rotate(p.rot * Math.PI / 180);
      ctx.fillStyle = p.color; ctx.beginPath();
      if (p.w > 14) ctx.arc(0, 0, p.h / 2, 0, Math.PI * 2);
      else ctx.rect(-p.w / 2, -p.h / 2, p.w, p.h);
      ctx.fill(); ctx.restore();
    }
    if (alive && e < 3200) raf = requestAnimationFrame(draw);
    else { canvas.style.display = 'none'; cancelAnimationFrame(raf); }
  })();
}

// ── 사진 글로우 ───────────────────────────
function glowPhoto(type) {
  const back = document.querySelector('.flip-card-back');
  back.classList.remove('glow-correct', 'glow-wrong');
  void back.offsetWidth;
  back.classList.add(type === 'correct' ? 'glow-correct' : 'glow-wrong');
}

// ── 카드 뒤집기 ───────────────────────────
function flipCard() {
  if (state.answered || state.flipped) return;
  state.flipped = true;
  $('flip-card-inner').classList.add('flipped');
}

// ── Image fetching ────────────────────────
function fetchWikiImage(wikiTitle) {
  const url = 'https://en.wikipedia.org/w/api.php?action=query&titles=' +
    encodeURIComponent(wikiTitle) +
    '&prop=pageimages&format=json&pithumbsize=800&origin=*';
  return fetch(url).then(r => r.json()).then(data => {
    const page = Object.values(data.query.pages)[0];
    if (!page.thumbnail) throw new Error('no image');
    return page.thumbnail.source;
  });
}

function fetchDogCeoImage(apiPath) {
  return fetch('https://dog.ceo/api/breed/' + apiPath + '/images/random')
    .then(r => r.json()).then(d => {
      if (d.status !== 'success') throw new Error('no image');
      return d.message;
    });
}

function fetchImage(breed) {
  const timeout = ms => new Promise((_, r) => setTimeout(() => r(new Error('timeout')), ms));
  return Promise.race([fetchWikiImage(breed.wikiTitle), timeout(7000)])
    .catch(() => fetchDogCeoImage(breed.apiPath));
}

function showImage(src) {
  const img = $('dog-photo');
  img.onload  = () => { $('loading-spinner').classList.add('hidden'); img.classList.add('loaded'); };
  img.onerror = showFallback;
  img.src = src;
}

function showFallback() {
  $('loading-spinner').classList.add('hidden');
  $('dog-photo').classList.remove('loaded');
  $('photo-fallback').classList.add('visible');
}

function resetPhoto() {
  const img = $('dog-photo');
  img.src = ''; img.classList.remove('loaded');
  document.querySelector('.flip-card-back').classList.remove('glow-correct', 'glow-wrong');
  $('loading-spinner').classList.remove('hidden');
  $('photo-fallback').classList.remove('visible');
}

// ── Buttons ───────────────────────────────
function enableButtons()  { document.querySelectorAll('.btn-answer').forEach(b => { b.disabled = false; }); }
function disableButtons() { document.querySelectorAll('.btn-answer').forEach(b => { b.disabled = true;  }); }

// ── 견종 정보 카드 ─────────────────────────
function showBreedInfo(breed, type, onNext) {
  const badge = $('info-badge');
  if (type === 'correct') {
    badge.textContent = '✅ 정답!';
    badge.className   = 'info-badge correct';
  } else if (type === 'timeout') {
    badge.textContent = '⏰ 시간 초과! 정답은:';
    badge.className   = 'info-badge timeout';
  } else {
    badge.textContent = '❌ 틀렸어요! 정답은:';
    badge.className   = 'info-badge wrong';
  }

  $('info-breed-name').textContent  = breed.korean;
  $('info-breed-en').textContent    = breed.english;
  $('info-description').innerHTML = breed.description;
  $('breed-info-sheet').classList.add('visible');
  
  // 영어 단어 클릭 리스너 연결
  setTimeout(() => attachVocabListeners(), 100);

  $('info-next-btn').onclick = () => {
    $('breed-info-sheet').classList.remove('visible');
    onNext();
  };
}

// ── Load a question ───────────────────────
function loadQuestion(index) {
  state.answered = false;
  state.flipped  = false;

  const breed = state.questions[index];
  const { choices, correctIndex } = generateChoices(breed);
  state.choices      = choices;
  state.correctIndex = correctIndex;

  // 헤더 업데이트
  $('q-current').textContent = index + 1;
  $('q-total').textContent   = TOTAL_QUESTIONS;
  $('score').textContent     = state.score;

  // 카드 앞면으로 초기화 (즉시, 애니메이션 없이)
  const inner = $('flip-card-inner');
  inner.style.transition = 'none';
  inner.classList.remove('flipped');
  void inner.offsetWidth; // reflow
  inner.style.transition = '';

  // 힌트 텍스트 표시 (HTML 태그 렌더링)
  $('clue-content').innerHTML = breed.description;
  
  // 영어 단어 클릭 리스너 연결
  setTimeout(() => attachVocabListeners(), 100);

  // 선택지 버튼 (즉시 활성화 — 글자만 보고 바로 답할 수 있음)
  document.querySelectorAll('.btn-answer').forEach((btn, i) => {
    btn.disabled  = false;
    btn.className = 'btn-answer';
    btn.innerHTML =
      `<span>${choices[i].english}</span><br>` +
      `<span style="font-size:0.7rem;font-weight:400;opacity:0.6">${choices[i].english}</span>`;
  });

  // 백그라운드에서 사진 로딩 시작 (뒤집을 때 바로 나오도록)
  resetPhoto();
  fetchImage(breed).then(showImage).catch(showFallback);

  startTimer();
}

// ── Handle answer ─────────────────────────
function handleAnswer(selectedBtn) {
  if (state.answered) return;
  state.answered = true;
  stopTimer();
  disableButtons();

  const wasFlipped   = state.flipped; // 답하기 전 사진을 봤는지 기록
  const btns         = document.querySelectorAll('.btn-answer');
  const ci           = state.correctIndex;
  const correctBreed = state.questions[state.currentIndex];

  // 아직 안 뒤집었으면 자동으로 뒤집어 사진 공개
  if (!state.flipped) {
    state.flipped = true;
    setTimeout(() => $('flip-card-inner').classList.add('flipped'), 180);
  }

  if (selectedBtn !== null) {
    const idx = parseInt(selectedBtn.dataset.index, 10);

    if (idx === ci) {
      // ── 정답 ──────────────────────────────
      const points = wasFlipped ? 5 : 10; // 글자만 = 10점, 사진 봄 = 5점
      state.score += points;
      $('score').textContent = state.score;
      btns[ci].classList.add('correct');
      
      // 견종 영어 발음 재생
      speakWord(correctBreed.english);
      
      // 정답 소리 재생
      playCorrectSound();
      
      setTimeout(() => { glowPhoto('correct'); launchConfetti(); }, 220);
      setTimeout(() => showBreedInfo(correctBreed, 'correct', advance), 350);

    } else {
      // ── 오답 ──────────────────────────────
      selectedBtn.classList.add('wrong');
      btns[ci].classList.add('correct');
      playWrong();
      setTimeout(() => glowPhoto('wrong'), 220);
      setTimeout(() => showBreedInfo(correctBreed, 'wrong', advance), 750);
    }

  } else {
    // ── 타임오버 ───────────────────────────
    btns[ci].classList.add('correct');
    setTimeout(() => showBreedInfo(correctBreed, 'timeout', advance), 600);
  }
}

// ── Advance ───────────────────────────────
function advance() {
  state.currentIndex++;
  if (state.currentIndex < TOTAL_QUESTIONS) {
    loadQuestion(state.currentIndex);
  } else {
    showEndScreen();
  }
}

// ── Grade (최대 100점 기준) ────────────────
function getGrade(score) {
  if (score >= 100) return { emoji: '🏆', title: '강아지 마스터!', msg: '만점! 진짜 강아지 박사님이에요! 🎉' };
  if (score >= 75)  return { emoji: '🦮', title: '강아지 전문가',   msg: '대단해요! 거의 다 맞혔어요! 👏' };
  if (score >= 40)  return { emoji: '🐕', title: '강아지 팬',       msg: '잘했어요! 조금만 더 공부해봐요! 📚' };
  return               { emoji: '🐾', title: '강아지 입문자',   msg: '괜찮아요! 다시 도전해봐요! 💪' };
}

// ── End screen ────────────────────────────
function showEndScreen() {
  const grade = getGrade(state.score);
  const levelInfo = ['', '1단계 (25종)', '2단계 (50종)', '3단계 (75종)', '4단계 (100종)', '5단계 (125종)', '6단계 (150종)'];
  $('end-emoji').textContent     = grade.emoji;
  $('end-title').textContent     = grade.title;
  $('end-level').textContent     = levelInfo[state.level];
  $('end-score-val').textContent = state.score;
  $('end-message').textContent   = grade.msg;
  showScreen('end');
}

// ── Start / restart ───────────────────────
function startQuiz(level = 1) {
  $('breed-info-sheet').classList.remove('visible');
  state.level        = level;
  state.currentIndex = 0;
  state.score        = 0;
  state.answered     = false;
  state.flipped      = false;
  stopTimer();
  buildQuestions();
  showScreen('quiz');
  loadQuestion(0);
}

// ── Init ──────────────────────────────────
function clearStaleDeck() {
  try {
    const ver = parseInt(localStorage.getItem(DECK_VER_KEY), 10);
    if (ver !== BREEDS.length) {
      localStorage.removeItem(DECK_KEY);
      localStorage.setItem(DECK_VER_KEY, String(BREEDS.length));
    }
  } catch (_) {}
}

function initApp() {
  clearStaleDeck();
  
  // 단계 선택 버튼 (시작 화면)
  document.querySelectorAll('.btn-level').forEach(btn => {
    btn.addEventListener('click', () => {
      const level = parseInt(btn.dataset.level, 10);
      startQuiz(level);
    });
  });
  
  // 단계 선택 버튼 (결과 화면)
  document.querySelectorAll('.btn-level-end').forEach(btn => {
    btn.addEventListener('click', () => {
      const level = parseInt(btn.dataset.level, 10);
      startQuiz(level);
    });
  });
  
  // 처음으로 버튼
  $('btn-home').addEventListener('click', () => showScreen('welcome'));

  // 카드 탭 → 뒤집기
  $('flip-card').addEventListener('click', flipCard);

  // 선택지 버튼
  $('answer-grid').addEventListener('click', e => {
    const btn = e.target.closest('.btn-answer');
    if (btn && !btn.disabled) handleAnswer(btn);
  });

  // 영어 단어 기능 초기화
  initVocabulary();
}

// ── Vocabulary popup (영어 단어 발음 및 뜻) ──
function initVocabulary() {
  // 팝업 HTML 추가
  if (!$('vocab-popup')) {
    const popup = document.createElement('div');
    popup.id = 'vocab-popup';
    popup.className = 'vocab-popup';
    popup.innerHTML = `
      <div class="vocab-popup-content">
        <button class="vocab-close">×</button>
        <div class="vocab-word"></div>
        <div class="vocab-meaning"></div>
        <button class="vocab-speak">🔊 발음 듣기</button>
      </div>
    `;
    document.body.appendChild(popup);
    
    // 닫기 버튼
    popup.querySelector('.vocab-close').onclick = () => {
      popup.classList.remove('visible');
    };
    
    // 배경 클릭으로 닫기
    popup.onclick = (e) => {
      if (e.target === popup) popup.classList.remove('visible');
    };
  }
}

function showVocabPopup(word, meaning) {
  const popup = $('vocab-popup');
  popup.querySelector('.vocab-word').textContent = word;
  popup.querySelector('.vocab-meaning').textContent = meaning;
  
  // 발음 듣기 버튼
  const speakBtn = popup.querySelector('.vocab-speak');
  speakBtn.onclick = () => speakWord(word);
  
  popup.classList.add('visible');
  
  // 자동으로 발음 재생
  speakWord(word);
}

function speakWord(word) {
  // Web Speech API 사용
  if ('speechSynthesis' in window) {
    const utterance = new SpeechSynthesisUtterance(word);
    utterance.lang = 'en-US';
    utterance.rate = 0.8; // 천천히
    window.speechSynthesis.cancel(); // 이전 발음 중단
    window.speechSynthesis.speak(utterance);
  }
}

function attachVocabListeners() {
  // 모든 .vocab 요소에 클릭 이벤트 추가
  document.querySelectorAll('.vocab').forEach(elem => {
    elem.style.cursor = 'pointer';
    elem.onclick = (e) => {
      e.stopPropagation();
      const word = elem.dataset.word;
      const meaning = elem.dataset.meaning;
      showVocabPopup(word, meaning);
    };
  });
}

document.addEventListener('DOMContentLoaded', initApp);
