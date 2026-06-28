// Hadas's Math Game - JavaScript Logic

// 1. Math Game Configuration
const LEVELS = [
  { phrase: "כל הכבוד", label: "שלב 1: התחלה מעולה! 🌟" },
  { phrase: "חופשה נעימה", label: "שלב 2: חופש נעים ומלא כיף! ☀️" }
];

// Stage 1 History Slides
const LESSON_SLIDES = [
  {
    title: "הָרוֹעֶה הַקָּטָן מִמִּצְרַיִם 🐏",
    text: "בְּמִצְרַיִם הָעַתִּיקָה, רוֹעֵה צֹאן קָטָן הָיָה צָרִיךְ לִסְפֹּר אֶת הַכְּבָשִׂים שֶׁלּוֹ בִּמְהִירוּת כְּדֵי שֶׁלֹּא יֹאבְדוּ. בִּמְקוֹם לִסְפֹּר אַחַת-אַחַת, הוּא סִדֵּר אוֹתָן בִּקְבוּצוֹת שֶׁל 5 כְּבָשִׂים בְּכָל מִכְלָאָה. הוּא גִּילָה שֶׁאִם יֵשׁ לוֹ 4 מִכְלָאוֹת, יֵשׁ לוֹ <span style=\"direction: ltr; display: inline-block;\">4 × 5 = 20</span> כְּבָשִׂים! הַכֶּפֶל עָזַר לוֹ לִשְׁמֹר עֲלֵיהֶן בְּקַלּוּת מִפְּנֵי זְאֵבִים.",
    illustration: `
      <svg class="illustration-svg" viewBox="0 0 200 120" style="width: 100%; max-height: 180px;">
        <!-- Pyramid -->
        <polygon points="50,110 90,40 130,110" fill="#e2c58a" stroke="#3f3d56" stroke-width="2.5"/>
        <polygon points="90,40 130,110 110,110" fill="#cfa968" opacity="0.7"/>
        <polygon points="120,110 145,70 170,110" fill="#e2c58a" stroke="#3f3d56" stroke-width="2"/>
        <!-- Sun -->
        <circle cx="160" cy="30" r="12" fill="#fee440"/>
        <!-- Cute Sheep -->
        <rect x="18" y="88" width="22" height="15" rx="5" fill="#ffffff" stroke="#3f3d56" stroke-width="2"/>
        <circle cx="38" cy="88" r="5" fill="#3f3d56"/>
        <circle cx="23" cy="85" r="4" fill="#ffffff"/>
        <circle cx="30" cy="85" r="4" fill="#ffffff"/>
        <rect x="21" y="103" width="3" height="6" fill="#3f3d56"/>
        <rect x="33" y="103" width="3" height="6" fill="#3f3d56"/>
      </svg>
    `
  },
  {
    title: "תְּמָרִים מְתוּקִים בְּבָבֶל 🌴",
    text: "בְּבָבֶל הָעַתִּיקָה, יְלָדִים אָהֲבוּ מְאֹד לֶאֳכֹל תְּמָרִים מְתוּקִים. יַלְדָּה אַחַת קְטַנָּה קִבְּלָה 12 תְּמָרִים וְרָצְתָה לְחַלֵּק אוֹתָם שָׁוֶה בְּשָׁוֶה לָהּ וּלְשְׁנֵי חֲבֵרֶיהָ (סַךְ הַכֹּל 3 יְלָדִים). הִיא עָשְׂתָה חִלּוּק: <span style=\"direction: ltr; display: inline-block;\">12 ÷ 3 = 4</span>. כָּל אֶחָד מֵהֶם קִבֵּל בְּדִיּוּק 4 תְּמָרִים טְעִימִים וְאַף אֶחָד לֹא רָב!",
    illustration: `
      <svg class="illustration-svg" viewBox="0 0 200 120" style="width: 100%; max-height: 180px;">
        <!-- Palm tree -->
        <rect x="95" y="40" width="10" height="70" rx="2" fill="#d4a373" stroke="#3f3d56" stroke-width="2.5"/>
        <path d="M100 40 C70 30 50 50 50 50 C50 50 70 20 100 40 Z" fill="#80ed99" stroke="#3f3d56" stroke-width="2"/>
        <path d="M100 40 C130 30 150 50 150 50 C150 50 130 20 100 40 Z" fill="#80ed99" stroke="#3f3d56" stroke-width="2"/>
        <path d="M100 40 C100 10 80 10 80 10 C80 10 95 10 100 40 Z" fill="#80ed99" stroke="#3f3d56" stroke-width="2"/>
        <path d="M100 40 C100 10 120 10 120 10 C120 10 105 10 100 40 Z" fill="#80ed99" stroke="#3f3d56" stroke-width="2"/>
        <!-- Sweet Dates on Ground -->
        <ellipse cx="60" cy="103" rx="8" ry="5" fill="#a06040" stroke="#3f3d56" stroke-width="1.5"/>
        <ellipse cx="72" cy="105" rx="8" ry="5" fill="#a06040" stroke="#3f3d56" stroke-width="1.5"/>
        <ellipse cx="130" cy="104" rx="8" ry="5" fill="#a06040" stroke="#3f3d56" stroke-width="1.5"/>
        <ellipse cx="142" cy="102" rx="8" ry="5" fill="#a06040" stroke="#3f3d56" stroke-width="1.5"/>
      </svg>
    `
  },
  {
    title: "אַבְנֵי הַמִּשְׂחָק בְּרוֹמָא 🎲",
    text: "יְלָדִים בְּרוֹמָא הָעַתִּיקָה שִׂחֲקוּ בְּמִשְׂחַק לוּחַ עִם אַבְנֵי סְפִירָה קְטַנּוֹת שֶׁנִּקְרְאוּ 'קַלְקוּלִי'. כְּדֵי לִבְנוֹת לוּחַ מִשְׂחָק מְרֻבָּע שֶׁל 3 שׁוּרוֹת עִם 3 אֲבָנִים בְּכָל שׁוּרָה, הֵם הָיוּ צְרִיכִים לְחַשֵּׁב <span style=\"direction: ltr; display: inline-block;\">3 × 3 = 9</span> אֲבָנִים. הַמִּלָּה 'קַלְקוּלֵיטוֹר' (מַחְשְׁבוֹן) מַגִּיעָה בְּדִיּוּק מֵהַמִּלָּה הָרוֹמִית שֶׁל אַבְנֵי הַסְּפִירָה הַלָּלוּ!",
    illustration: `
      <svg class="illustration-svg" viewBox="0 0 200 120" style="width: 100%; max-height: 180px;">
        <!-- Roman Pillars -->
        <rect x="30" y="30" width="12" height="70" fill="#e2e8f0" stroke="#3f3d56" stroke-width="2"/>
        <rect x="26" y="26" width="20" height="5" fill="#cbd5e0" stroke="#3f3d56" stroke-width="2"/>
        <rect x="28" y="99" width="16" height="5" fill="#cbd5e0" stroke="#3f3d56" stroke-width="2"/>
        <!-- Grid of Pebbles (Calculi) -->
        <circle cx="100" cy="50" r="7" fill="#ff6b8b" stroke="#3f3d56" stroke-width="1.5"/>
        <circle cx="120" cy="50" r="7" fill="#00bbf9" stroke="#3f3d56" stroke-width="1.5"/>
        <circle cx="140" cy="50" r="7" fill="#fee440" stroke="#3f3d56" stroke-width="1.5"/>
        <circle cx="100" cy="70" r="7" fill="#00bbf9" stroke="#3f3d56" stroke-width="1.5"/>
        <circle cx="120" cy="70" r="7" fill="#fee440" stroke="#3f3d56" stroke-width="1.5"/>
        <circle cx="140" cy="70" r="7" fill="#ff6b8b" stroke="#3f3d56" stroke-width="1.5"/>
        <circle cx="100" cy="90" r="7" fill="#fee440" stroke="#3f3d56" stroke-width="1.5"/>
        <circle cx="120" cy="90" r="7" fill="#ff6b8b" stroke="#3f3d56" stroke-width="1.5"/>
        <circle cx="140" cy="90" r="7" fill="#00bbf9" stroke="#3f3d56" stroke-width="1.5"/>
      </svg>
    `
  },
  {
    title: "מוּכָנִים לַחִידוֹן? 🧠",
    text: "לָמַדְנוּ כֵּיצַד יְלָדִים בֶּעָבָר הִשְׁתַּמְּשׁוּ בְּחֶשְׁבּוֹן בְּחַיֵּי הַיּוֹם-יוֹם. כָּעֵת, נַעֲבֹר לְחִידוֹן קָצָר וְנִרְאֶה מָה אַתֶּם זוֹכְרִים מֵהַמַּסָּע בַּזְּמַן! בַּחֲרוּ אֶת הַתְּשׁוּבָה הַנְּכוֹנָה בְּכָל שְׁאֵלָה.",
    illustration: `
      <svg class="illustration-svg" viewBox="0 0 200 120" style="width: 100%; max-height: 180px;">
        <!-- Brain / Question mark -->
        <circle cx="100" cy="55" r="32" fill="#e8dbfc" stroke="#9b5de5" stroke-width="2.5"/>
        <text x="100" y="65" font-family="system-ui" font-size="42" font-weight="900" fill="#9b5de5" text-anchor="middle" dominant-baseline="middle">?</text>
      </svg>
    `
  }
];

// Stage 3 Trivia Questions
const TRIVIA_QUESTIONS = [
  {
    question: "כֵּיצַד סָפַר הָרוֹעֶה הַקָּטָן בְּמִצְרַיִם הָעַתִּיקָה אֶת הַכְּבָשִׂים שֶׁלּוֹ בִּמְהִירוּת?",
    answers: [
      "הוּא סָפַר אוֹתָן אַחַת-אַחַת כָּל שָׁעָה",
      "הוּא שָׁאַל אֶת חֲבֵרָיו הָרוֹעִים כַּמָּה יֵשׁ",
      "הוּא חִילֵק אוֹתָן לְמִכְלָאוֹת (קְבוּצוֹת) שֶׁל 5",
      "הוּא נֶעֱזַר בְּמַחְשֵׁבוֹן אֵלֶקְטְרוֹנִי נַיָּד"
    ],
    correctAnswerIndex: 2,
    cheer: "נָכוֹן מְאֹד! חֲלוּקָה לִקְבוּצוֹת שֶׁל 5 עָזְרָה לוֹ לְחַשֵּׁב בְּכֶפֶל בִּמְהִירוּת!"
  },
  {
    question: "מֵאֵיזוֹ מִלָּה רוֹמִית לְ'אַבְנֵי סְפִירָה קְטַנּוֹת' מַגִּיעָה הַמִּלָּה 'קַלְקוּלֵיטוֹר' (מַחְשְׁבוֹן)?",
    answers: [
      "פִּיצָה",
      "קַלְקוּלִי",
      "דּוֹמִינוֹ",
      "רוֹמָא"
    ],
    correctAnswerIndex: 1,
    cheer: "מְעֻלֶּה! אַבְנֵי קַלְקוּלִי הֵן הַמָּקוֹר לְמִלַּת קַלְקוּלֵיטוֹר שֶׁל יָמֵינוּ!"
  },
  {
    question: "אִם לְיַלְדָּה בְּבָבֶל הָיוּ 12 תְּמָרִים וְהִיא חִילְּקָה אוֹתָם שָׁוֶה בְּשָׁוֶה בֵּינָהּ לְבֵין שְׁנֵי חֲבֵרֶיהָ (3 יְלָדִים סַךְ הַכֹּל), כַּמָּה תְּמָרִים קִיבֵּל כָּל אֶחָד?",
    answers: [
      "כָּל יֶלֶד קִיבֵּל 3 תְּמָרִים מְתוּקִים",
      "כָּל יֶלֶד קִיבֵּל 4 תְּמָרִים מְתוּקִים",
      "כָּל יֶלֶד קִיבֵּל 6 תְּמָרִים מְתוּקִים",
      "אַף תָּמָר, הִיא אָכְלָה אֶת כֻּלָּם בְּעַצְמָהּ!"
    ],
    correctAnswerIndex: 1,
    cheer: "בְּדִיּוּק! 12 לְחַלֵּק לְ-3 נוֹתֵן בְּדִיּוּק 4 תְּמָרִים לְכָל אֶחָד!"
  }
];

// Hebrew Letter to Target Numbers map (products of 1-10)
const LETTER_TO_NUMBER = {
  'א': 6,  'ב': 8,  'ג': 9,  'ד': 10, 'ה': 12, 'ו': 14, 'ז': 15, 'ח': 16, 'ט': 18, 'י': 20,
  'כ': 21, 'ך': 21, 'ל': 24, 'מ': 25, 'ם': 25, 'נ': 27, 'ן': 27, 'ס': 28, 'ע': 30,
  'פ': 32, 'ף': 32, 'צ': 35, 'ץ': 35, 'ק': 36, 'ר': 40, 'ש': 45, 'ת': 50
};

// Cheering text in Hebrew based on character state (fully vocalized)
const CHEERING_PHRASES = {
  welcome: [
    "הֵיי כִּיתָה בּ'1! בּוֹאוּ נִפְתֹּר אֶת הַתַּרְגִּיל כְּדֵי לְגַלּוֹת אֶת הָאוֹת!",
    "אֵיזֶה שָׁלָב יָפֶה! לִחְצוּ עַל בּוּעַת הַתְּשׁוּבָה הַנְּכוֹנָה.",
    "אַתֶּם מוּכָנִים לָאֶתְגָּר? הִנֵּה תַּרְגִּיל מְעַנְיֵין!"
  ],
  correct: [
    "כָּל הַכָּבוֹד, כִּיתָה בּ'1! פְּתַרְתֶּם נָכוֹן! 🎉",
    "מְעֻלֶּה! הָאוֹת טָסָה לְתוֹך הַמִּשְׁפָּט! ✨",
    "אַתֶּם פָּשׁוּט אֲלוּפִים בְּחֶשְׁבּוֹן! 🌟",
    "מַדְהִים! תְּשׁוּבָה מְדֻיֶּקֶת! 💖"
  ],
  wrong: [
    "לֹא נוֹרָא, כִּיתָה בּ'1! נַסּוּ שׁוּב, אֲנִי יוֹדֵעַ שֶׁאַתֶּם יְכוֹלִים! 💪",
    "כִּמְעַט! בִּדְקוּ שׁוּב בְּטַבְלַת הַקּוֹד הַסּוֹדִי בַּצַּד וְנַסּוּ שׁוּב. 😊",
    "אוּפְס! נַסּוּ לְחַשֵּׁב עוֹד פַּעַם בְּנַחַת, אַתֶּם תַּצְלִיחוּ! 👍"
  ]
};

// 2. State Variables
let gameState = {
  selectedCharacter: 'star',
  currentLevelIndex: 0,
  stars: 0,
  phraseState: [], // Array representing current phrase slot elements
  activeSlotIndex: null,
  currentQuestion: null,
  currentDistractors: [],
  starsEarnedForCurrentSlot: 1, // Becomes 0 if they get it wrong
  isMuted: false,
  
  // Multi-stage states
  currentStage: 'welcome', // welcome, stage1, stage2, stage3, victory
  currentSlideIndex: 0,
  currentTriviaQuestionIndex: 0,
  triviaScore: 0
};

// 3. Audio System (Web Audio API Synthesizer)
let audioCtx = null;

function initAudio() {
  if (!audioCtx) {
    audioCtx = new (window.AudioContext || window.webkitAudioContext)();
  }
}

function playTone(freqStart, freqEnd, type, duration, delay = 0) {
  if (gameState.isMuted) return;
  try {
    initAudio();
    if (audioCtx.state === 'suspended') {
      audioCtx.resume();
    }
    
    const osc = audioCtx.createOscillator();
    const gainNode = audioCtx.createGain();
    
    osc.type = type;
    osc.frequency.setValueAtTime(freqStart, audioCtx.currentTime + delay);
    if (freqEnd && freqStart !== freqEnd) {
      osc.frequency.exponentialRampToValueAtTime(freqEnd, audioCtx.currentTime + delay + duration);
    }
    
    gainNode.gain.setValueAtTime(0.15, audioCtx.currentTime + delay);
    gainNode.gain.exponentialRampToValueAtTime(0.0001, audioCtx.currentTime + delay + duration);
    
    osc.connect(gainNode);
    gainNode.connect(audioCtx.destination);
    
    osc.start(audioCtx.currentTime + delay);
    osc.stop(audioCtx.currentTime + delay + duration);
  } catch (e) {
    console.error("Audio playback error:", e);
  }
}

function playBubbleSound() {
  playTone(200, 750, 'sine', 0.1);
}

function playWrongSound() {
  playTone(150, 90, 'triangle', 0.25);
}

function playSuccessSound() {
  const t = 0.08;
  playTone(523.25, 523.25, 'sine', 0.12, 0);       // C5
  playTone(659.25, 659.25, 'sine', 0.12, t);       // E5
  playTone(783.99, 783.99, 'sine', 0.12, t * 2);   // G5
  playTone(1046.50, 1046.50, 'sine', 0.25, t * 3); // C6
}

function playLevelUpSound() {
  const t = 0.12;
  playTone(392.00, 392.00, 'triangle', 0.15, 0);     // G4
  playTone(523.25, 523.25, 'triangle', 0.15, t);     // C5
  playTone(659.25, 659.25, 'triangle', 0.15, t * 2); // E5
  playTone(783.99, 783.99, 'triangle', 0.15, t * 3); // G5
  playTone(1046.50, 1046.50, 'sine', 0.4, t * 4);    // C6
}

// 4. Confetti Particle System (Canvas)
const canvas = document.getElementById('confetti-canvas');
const ctx = canvas.getContext('2d');
let confettiActive = false;
let confettiParticles = [];

function resizeCanvas() {
  canvas.width = window.innerWidth;
  canvas.height = window.innerHeight;
}
window.addEventListener('resize', resizeCanvas);
resizeCanvas();

class ConfettiParticle {
  constructor() {
    this.x = Math.random() * canvas.width;
    this.y = Math.random() * -canvas.height;
    this.size = Math.random() * 8 + 6;
    this.color = ['#ff6b8b', '#9b5de5', '#00bbf9', '#00f5d4', '#fee440'][Math.floor(Math.random() * 5)];
    this.speedX = Math.random() * 3 - 1.5;
    this.speedY = Math.random() * 4 + 3;
    this.rotation = Math.random() * 360;
    this.rotationSpeed = Math.random() * 4 - 2;
  }
  
  update() {
    this.x += this.speedX;
    this.y += this.speedY;
    this.rotation += this.rotationSpeed;
    if (this.y > canvas.height) {
      this.y = -20;
      this.x = Math.random() * canvas.width;
    }
  }
  
  draw() {
    ctx.save();
    ctx.translate(this.x, this.y);
    ctx.rotate(this.rotation * Math.PI / 180);
    ctx.fillStyle = this.color;
    ctx.fillRect(-this.size/2, -this.size/2, this.size, this.size);
    ctx.restore();
  }
}

function startConfetti() {
  confettiActive = true;
  confettiParticles = [];
  for (let i = 0; i < 120; i++) {
    confettiParticles.push(new ConfettiParticle());
  }
  animateConfetti();
}

function stopConfetti() {
  confettiActive = false;
  ctx.clearRect(0, 0, canvas.width, canvas.height);
}

function animateConfetti() {
  if (!confettiActive) return;
  ctx.clearRect(0, 0, canvas.width, canvas.height);
  confettiParticles.forEach(p => {
    p.update();
    p.draw();
  });
  requestAnimationFrame(animateConfetti);
}

// 5. Math Question Logic
function generateQuestionForNumber(N) {
  const options = [];
  
  // Find multiplication factor options (A * B = N, A,B in 2..10)
  for (let a = 2; a <= 10; a++) {
    for (let b = 2; b <= 10; b++) {
      if (a * b === N) {
        options.push({ a, b, op: '×', ans: N });
      }
    }
  }
  
  // Find division options (A / B = N, meaning A = N * B)
  // B is divisor, keeping dividend A <= 100
  for (let b = 2; b <= 10; b++) {
    const a = N * b;
    if (a <= 100) {
      options.push({ a, b, op: '÷', ans: N });
    }
  }
  
  // Fallbacks if no options found (e.g. for numbers like 6 where 1*6 is only option)
  if (options.length === 0) {
    // Multiplication with 1
    options.push({ a: 1, b: N, op: '×', ans: N });
    options.push({ a: N, b: 1, op: '×', ans: N });
    // Simple division
    options.push({ a: N * 2, b: 2, op: '÷', ans: N });
  }
  
  // Return random choice from options
  return options[Math.floor(Math.random() * options.length)];
}

function generateAnswers(correctAnswer) {
  const answers = new Set([correctAnswer]);
  
  // Intelligently generate close distractors
  const offsets = [-2, 2, -1, 1, -5, 5, -3, 3, -10, 10];
  const shuffledOffsets = offsets.sort(() => Math.random() - 0.5);
  
  for (let offset of shuffledOffsets) {
    const val = correctAnswer + offset;
    // Keep answers within reasonable bounds and positive
    if (val > 0 && val <= 110 && val !== correctAnswer) {
      answers.add(val);
    }
    if (answers.size === 4) break;
  }
  
  // General random fallback if we don't have 4 options
  while (answers.size < 4) {
    const val = Math.floor(Math.random() * 20) + 1;
    if (val !== correctAnswer) {
      answers.add(val);
    }
  }
  
  // Return shuffled array
  return Array.from(answers).sort(() => Math.random() - 0.5);
}

// 6. UI Helpers & Particle Effects
function createSparklesAtElements(fromEl, toEl) {
  const fromRect = fromEl.getBoundingClientRect();
  const toRect = toEl.getBoundingClientRect();
  
  const startX = fromRect.left + fromRect.width / 2;
  const startY = fromRect.top + fromRect.height / 2;
  const endX = toRect.left + toRect.width / 2;
  const endY = toRect.top + toRect.height / 2;
  
  for (let i = 0; i < 10; i++) {
    setTimeout(() => {
      const p = document.createElement('div');
      p.className = 'sparkle-particle';
      p.innerText = ['⭐', '✨', '🎈'][Math.floor(Math.random() * 3)];
      p.style.left = startX + 'px';
      p.style.top = startY + 'px';
      
      const tx = (endX - startX) + (Math.random() - 0.5) * 50;
      const ty = (endY - startY) + (Math.random() - 0.5) * 50;
      
      p.style.setProperty('--tx', `${tx}px`);
      p.style.setProperty('--ty', `${ty}px`);
      
      document.body.appendChild(p);
      
      setTimeout(() => p.remove(), 800);
    }, i * 30);
  }
}

// Flash the corresponding row in the sidebar table when solved
function flashSidebarRow(letter) {
  // Clear any existing flashes/active states
  document.querySelectorAll('.code-row').forEach(row => {
    row.classList.remove('active', 'success-flash');
  });
  
  // Find matching row
  const row = Array.from(document.querySelectorAll('.code-row')).find(r => {
    const rLetter = r.getAttribute('data-letter');
    return rLetter === letter || 
           (letter === 'ך' && rLetter === 'כ') ||
           (letter === 'ם' && rLetter === 'מ') ||
           (letter === 'ן' && rLetter === 'נ') ||
           (letter === 'ף' && rLetter === 'פ') ||
           (letter === 'ץ' && rLetter === 'צ');
  });
  
  if (row) {
    row.classList.add('success-flash');
    row.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
    
    // Remove the flash class after 1.5 seconds
    setTimeout(() => {
      row.classList.remove('success-flash');
    }, 1500);
  }
}

// Get the HTML of the selected helper character SVG
function getHelperSvgHTML() {
  const selectedCard = document.querySelector(`.char-card[data-char="${gameState.selectedCharacter}"]`);
  if (selectedCard) {
    const svg = selectedCard.querySelector('svg').cloneNode(true);
    // Add custom sizing classes
    svg.classList.remove('char-avatar');
    svg.classList.add('helper-hud-avatar');
    // Wrap it
    return svg.outerHTML;
  }
  return '';
}

// Update Helper speech bubble with animated bouncy text
function cheer(type) {
  const pool = CHEERING_PHRASES[type];
  const phrase = pool[Math.floor(Math.random() * pool.length)];
  const speechBubble = document.getElementById('helper-speech');
  speechBubble.innerText = phrase;
  
  // Re-trigger float anim on HUD
  const hud = document.querySelector('.helper-hud');
  hud.style.animation = 'none';
  hud.offsetHeight; // Trigger reflow
  hud.style.animation = 'float 4s ease-in-out infinite';
}

// 7. Core Game Actions
function loadLevel(levelIndex) {
  gameState.currentLevelIndex = levelIndex;
  const currentLevel = LEVELS[levelIndex];
  
  document.getElementById('level-indicator').innerText = `שלב 3: פענוח הקוד - חלק ${levelIndex + 1} מתוך ${LEVELS.length}`;
  
  // Set up phraseState: parse letters and spaces
  gameState.phraseState = [];
  let idCounter = 0;
  
  for (let char of currentLevel.phrase) {
    if (char === ' ') {
      gameState.phraseState.push({ isSpace: true, id: idCounter++ });
    } else {
      const num = LETTER_TO_NUMBER[char] || 10;
      gameState.phraseState.push({
        isSpace: false,
        char: char,
        num: num,
        isSolved: false,
        id: idCounter++
      });
    }
  }
  
  renderPhraseBoard();
  
  // Automatically select the first unsolved slot as active
  selectFirstUnsolvedSlot();
  cheer('welcome');
}

function selectFirstUnsolvedSlot() {
  const unsolved = gameState.phraseState.find(item => !item.isSpace && !item.isSolved);
  if (unsolved) {
    setActiveSlot(unsolved.id);
  }
}

function setActiveSlot(slotId) {
  gameState.activeSlotIndex = slotId;
  gameState.starsEarnedForCurrentSlot = 1;
  
  const slot = gameState.phraseState.find(item => item.id === slotId);
  if (!slot || slot.isSpace || slot.isSolved) return;
  
  // Highlight active slot in UI
  document.querySelectorAll('.letter-slot').forEach(el => {
    const elId = parseInt(el.getAttribute('data-id'));
    if (elId === slotId) {
      el.classList.add('active');
    } else {
      el.classList.remove('active');
    }
  });
  
  // Generate question for target number
  gameState.currentQuestion = generateQuestionForNumber(slot.num);
  gameState.currentDistractors = generateAnswers(slot.num);
  
  // Render question card
  const qDisp = document.getElementById('question-display');
  qDisp.innerHTML = `
    <span class="operand">${gameState.currentQuestion.a}</span>
    <span class="operand">${gameState.currentQuestion.op}</span>
    <span class="operand">${gameState.currentQuestion.b}</span>
    <span class="operand">=</span>
    <span class="operand">?</span>
  `;
  
  // Render bubbles
  const ansContainer = document.getElementById('answers-container');
  ansContainer.innerHTML = '';
  gameState.currentDistractors.forEach(ans => {
    const btn = document.createElement('button');
    btn.className = 'answer-bubble';
    btn.innerText = ans;
    btn.addEventListener('click', () => handleAnswerChoice(ans, btn));
    ansContainer.appendChild(btn);
  });
  
  // Clear any active/flash rows in the code table when loading a slot
  document.querySelectorAll('.code-row').forEach(row => {
    row.classList.remove('active', 'success-flash');
  });
  
  // Collapse hint panel on loading a new question
  resetHint();
}

function handleAnswerChoice(choice, buttonElement) {
  const currentSlot = gameState.phraseState.find(item => item.id === gameState.activeSlotIndex);
  if (!currentSlot) return;
  
  if (choice === gameState.currentQuestion.ans) {
    // CORRECT ANSWER
    playSuccessSound();
    buttonElement.classList.add('correct');
    
    // Disable all bubbles to avoid double clicking
    document.querySelectorAll('.answer-bubble').forEach(btn => btn.disabled = true);
    
    // Add stars
    if (gameState.starsEarnedForCurrentSlot > 0) {
      gameState.stars += 1;
      document.getElementById('star-count').innerText = gameState.stars;
    }
    
    // Solve slot
    currentSlot.isSolved = true;
    
    // Sparkle effect
    const targetSlotEl = document.querySelector(`.letter-slot[data-id="${gameState.activeSlotIndex}"]`);
    if (targetSlotEl) {
      createSparklesAtElements(buttonElement, targetSlotEl);
    }
    
    // Highlight and flash the corresponding row in the sidebar table as feedback
    flashSidebarRow(currentSlot.char);
    
    cheer('correct');
    
    setTimeout(() => {
      renderPhraseBoard();
      checkLevelCompletion();
    }, 850);
    
  } else {
    // WRONG ANSWER
    playWrongSound();
    buttonElement.classList.add('wrong');
    buttonElement.disabled = true; // disable wrong answer
    
    gameState.starsEarnedForCurrentSlot = 0; // Lost star opportunity for this turn
    cheer('wrong');
  }
}

function checkLevelCompletion() {
  const isLevelComplete = gameState.phraseState.every(item => item.isSpace || item.isSolved);
  
  if (isLevelComplete) {
    playLevelUpSound();
    startConfetti();
    
    // Show celebration modal
    const currentPhrase = LEVELS[gameState.currentLevelIndex].phrase;
    document.getElementById('celebration-phrase-text').innerHTML = `פִּעְנַחְתֶּם אֶת הַמִּשְׁפָּט הַסּוֹדִי: <br><strong style="font-size: 2rem; color: var(--primary-purple); display: inline-block; margin-top: 10px;">"${currentPhrase}"</strong>`;
    
    // Render selected character in modal
    const modalCharContainer = document.getElementById('celebration-char-container');
    modalCharContainer.innerHTML = getHelperSvgHTML();
    
    // Toggle button text on the last level
    const nextBtn = document.getElementById('next-level-btn');
    if (gameState.currentLevelIndex === LEVELS.length - 1) {
      nextBtn.innerText = "לסיום המשחק! 🏆";
    } else {
      nextBtn.innerText = "לשלב הבא! 🌟";
    }
    
    document.getElementById('celebration-modal').classList.add('active');
  } else {
    // Go to next unsolved slot
    selectFirstUnsolvedSlot();
  }
}

function nextLevel() {
  stopConfetti();
  document.getElementById('celebration-modal').classList.remove('active');
  
  if (gameState.currentLevelIndex === LEVELS.length - 1) {
    // Stage 3 complete! Go to final victory
    showFinalVictory();
  } else {
    // Load next level of Stage 3
    loadLevel(gameState.currentLevelIndex + 1);
  }
}

function restartGame() {
  stopConfetti();
  document.getElementById('final-win-modal').classList.remove('active');
  document.getElementById('stage1-screen').classList.remove('active');
  document.getElementById('play-screen').classList.remove('active');
  document.getElementById('stage3-screen').classList.remove('active');
  document.getElementById('cipher-welcome-modal').classList.remove('active');
  document.getElementById('teacher-thankyou-modal').classList.remove('active');
  document.getElementById('welcome-screen').classList.add('active');
  
  gameState.stars = 0;
  document.getElementById('star-count').innerText = 0;
  gameState.currentLevelIndex = 0;
  gameState.currentStage = 'welcome';
  gameState.currentSlideIndex = 0;
  gameState.currentTriviaQuestionIndex = 0;
  gameState.triviaScore = 0;
}

// 8. DOM Rendering functions
function renderPhraseBoard() {
  const board = document.getElementById('phrase-board');
  board.innerHTML = '';
  
  // Split the slots into words using the isSpace parameter
  let currentWord = [];
  const words = [];
  
  gameState.phraseState.forEach(slot => {
    if (slot.isSpace) {
      if (currentWord.length > 0) {
        words.push(currentWord);
        currentWord = [];
      }
    } else {
      currentWord.push(slot);
    }
  });
  if (currentWord.length > 0) {
    words.push(currentWord);
  }
  
  // Render each word container
  words.forEach((wordSlots, wordIndex) => {
    const wordEl = document.createElement('div');
    wordEl.className = 'word-container';
    
    wordSlots.forEach(slot => {
      const slotEl = document.createElement('div');
      slotEl.className = 'letter-slot';
      slotEl.setAttribute('data-id', slot.id);
      if (slot.isSolved) slotEl.classList.add('solved');
      if (slot.id === gameState.activeSlotIndex) slotEl.classList.add('active');
      
      const box = document.createElement('div');
      box.className = 'slot-box';
      box.innerText = slot.isSolved ? slot.char : '?';
      
      const num = document.createElement('div');
      num.className = 'slot-number';
      // Only show the number below the slot if it is solved
      if (slot.isSolved) {
        num.innerText = slot.num;
        num.style.visibility = 'visible';
      } else {
        num.innerText = '';
        num.style.visibility = 'hidden'; // Keep height for layout spacing
      }
      
      slotEl.appendChild(box);
      slotEl.appendChild(num);
      
      // Let player click on any unsolved slot to solve it!
      slotEl.addEventListener('click', () => {
        if (!slot.isSolved) {
          playBubbleSound();
          setActiveSlot(slot.id);
        }
      });
      
      wordEl.appendChild(slotEl);
    });
    
    board.appendChild(wordEl);
  });
}

function renderSidebarCodeTable() {
  const tbody = document.getElementById('code-table-body');
  tbody.innerHTML = '';
  
  // Create rows for each letter
  Object.keys(LETTER_TO_NUMBER).forEach(letter => {
    // Avoid double listing final letters to keep it clean in the table
    if (['ך', 'ם', 'ן', 'ף', 'ץ'].includes(letter)) return;
    
    const num = LETTER_TO_NUMBER[letter];
    const row = document.createElement('div');
    row.className = 'code-row';
    row.setAttribute('data-letter', letter);
    
    row.innerHTML = `
      <span class="code-letter">${letter}</span>
      <span class="code-equal">=</span>
      <span class="code-number">${num}</span>
    `;
    tbody.appendChild(row);
  });
}

// Hint visual representation panel toggle and render
function toggleHint() {
  const panel = document.getElementById('hint-visual-panel');
  const btn = document.getElementById('hint-toggle-btn');
  if (!panel || !btn) return;
  
  const isActive = panel.classList.toggle('active');
  btn.classList.toggle('active', isActive);
  btn.innerText = isActive ? '🙈 הַסְתֵּר רֶמֶז' : '💡 צְרִיכִים רֶמֶז?';
  
  if (isActive) {
    renderHintVisuals();
  }
}

function renderHintVisuals() {
  const panel = document.getElementById('hint-visual-panel');
  if (!panel) return;
  panel.innerHTML = '';
  
  const q = gameState.currentQuestion;
  if (!q) return;
  
  const title = document.createElement('div');
  title.style.fontWeight = '700';
  title.style.fontSize = '1.1rem';
  title.style.color = 'var(--text-dark)';
  title.style.marginBottom = '10px';
  
  const container = document.createElement('div');
  container.style.display = 'flex';
  container.style.flexDirection = 'column';
  container.style.gap = '8px';
  container.style.width = '100%';
  container.style.alignItems = 'center';
  
  if (q.op === '×') {
    // Multiplication: A groups of B items
    const a = q.a; // rows/groups
    const b = q.b; // items per group
    title.innerText = `${a} קְבוּצוֹת שֶׁל ${b} רִיבּוּעִים:`;
    
    for (let i = 0; i < a; i++) {
      const row = document.createElement('div');
      row.className = 'hint-group-row';
      
      const label = document.createElement('span');
      label.className = 'hint-group-label';
      label.innerText = `קְבוּצָה ${i+1}:`;
      row.appendChild(label);
      
      const blocks = document.createElement('div');
      blocks.className = 'hint-blocks-container';
      for (let j = 0; j < b; j++) {
        const block = document.createElement('div');
        block.className = 'hint-block';
        block.style.animationDelay = `${(i * b + j) * 0.02}s`;
        blocks.appendChild(block);
      }
      row.appendChild(blocks);
      container.appendChild(row);
    }
  } else if (q.op === '÷') {
    // Division: A items shared into B groups (rows). Each row gets A/B items.
    const total = q.a; // dividend (e.g. 25)
    const groups = q.b; // divisor (e.g. 5)
    const perGroup = total / groups; // items per group (e.g. 5)
    
    title.innerText = `${total} רִיבּוּעִים מְחֻלָּקִים ל-${groups} קְבוּצוֹת שָׁווֹת:`;
    
    for (let i = 0; i < groups; i++) {
      const row = document.createElement('div');
      row.className = 'hint-group-row';
      
      const label = document.createElement('span');
      label.className = 'hint-group-label';
      label.innerText = `קְבוּצָה ${i+1}:`;
      row.appendChild(label);
      
      const blocks = document.createElement('div');
      blocks.className = 'hint-blocks-container';
      for (let j = 0; j < perGroup; j++) {
        const block = document.createElement('div');
        block.className = 'hint-block';
        block.style.animationDelay = `${(i * perGroup + j) * 0.02}s`;
        blocks.appendChild(block);
      }
      row.appendChild(blocks);
      container.appendChild(row);
    }
  }
  
  panel.appendChild(title);
  panel.appendChild(container);
}

function resetHint() {
  const panel = document.getElementById('hint-visual-panel');
  const btn = document.getElementById('hint-toggle-btn');
  if (panel && btn) {
    panel.classList.remove('active');
    btn.classList.remove('active');
    btn.innerText = '💡 צְרִיכִים רֶמֶז?';
    panel.innerHTML = '';
  }
}

// Stage 1 slideshow renderer
function loadSlide(slideIndex) {
  gameState.currentSlideIndex = slideIndex;
  const slide = LESSON_SLIDES[slideIndex];
  
  document.getElementById('lesson-slide-title').innerText = slide.title;
  document.getElementById('lesson-slide-text').innerHTML = slide.text;
  document.getElementById('lesson-illustration-box').innerHTML = slide.illustration;
  
  // Render slide dots
  const dotsContainer = document.getElementById('slide-dots');
  dotsContainer.innerHTML = '';
  LESSON_SLIDES.forEach((_, idx) => {
    const dot = document.createElement('span');
    dot.className = `dot ${idx === slideIndex ? 'active' : ''}`;
    dot.addEventListener('click', () => {
      playBubbleSound();
      loadSlide(idx);
    });
    dotsContainer.appendChild(dot);
  });
  
  // Navigation button states
  const prevBtn = document.getElementById('lesson-prev-btn');
  const nextBtn = document.getElementById('lesson-next-btn');
  
  if (slideIndex === 0) {
    prevBtn.style.visibility = 'hidden';
  } else {
    prevBtn.style.visibility = 'visible';
  }
  
  if (slideIndex === LESSON_SLIDES.length - 1) {
    nextBtn.innerText = "לאתגר הטריוויה! 🎯";
  } else {
    nextBtn.innerText = "הַמְשֵׁךְ ⬅️";
  }
}

// Stage 2 Trivia screen logic
function startStage2() {
  document.getElementById('stage1-screen').classList.remove('active');
  document.getElementById('stage3-screen').classList.add('active'); // Trivia screen
  gameState.currentStage = 'stage2';
  
  // Load avatar in trivia HUD
  document.getElementById('trivia-helper-avatar-container').innerHTML = getHelperSvgHTML();
  
  loadTriviaQuestion(0);
}

function loadTriviaQuestion(questionIndex) {
  gameState.currentTriviaQuestionIndex = questionIndex;
  const q = TRIVIA_QUESTIONS[questionIndex];
  
  // Update progress bar
  const progressPercent = (questionIndex / TRIVIA_QUESTIONS.length) * 100;
  document.getElementById('trivia-progress-fill').style.width = `${progressPercent}%`;
  document.getElementById('trivia-progress-text').innerText = `שְׁאֵלָה ${questionIndex + 1} מִתּוֹךְ ${TRIVIA_QUESTIONS.length}`;
  
  // Question text
  document.getElementById('trivia-question-text').innerText = q.question;
  
  // Answers
  const container = document.getElementById('trivia-answers-container');
  container.innerHTML = '';
  
  q.answers.forEach((ans, idx) => {
    const btn = document.createElement('button');
    btn.className = 'answer-bubble';
    btn.innerText = ans;
    btn.addEventListener('click', () => handleTriviaAnswerChoice(idx, btn));
    container.appendChild(btn);
  });
  
  document.getElementById('trivia-helper-speech').innerText = "בּוֹאוּ נִרְאֶה מִי זוֹכֵר מָה לָמַדְנוּ בְּשִׁעוּר הַהִיסְטוֹרְיָה! בַּחֲרוּ אֶת הַתְּשׁוּבָה הַנְּכוֹנָה.";
}

function handleTriviaAnswerChoice(idx, btn) {
  const q = TRIVIA_QUESTIONS[gameState.currentTriviaQuestionIndex];
  
  if (idx === q.correctAnswerIndex) {
    // Correct answer
    playSuccessSound();
    btn.classList.add('correct');
    
    // Disable all options
    document.querySelectorAll('#trivia-answers-container .answer-bubble').forEach(b => b.disabled = true);
    
    // Cheer text
    document.getElementById('trivia-helper-speech').innerText = q.cheer;
    
    // Sparkles
    const helperAvatar = document.querySelector('#trivia-helper-avatar-container svg');
    if (helperAvatar) {
      createSparklesAtElements(btn, helperAvatar);
    }
    
    setTimeout(() => {
      if (gameState.currentTriviaQuestionIndex === TRIVIA_QUESTIONS.length - 1) {
        // Trivia complete! Transition to Stage 3 (Cipher Game)
        document.getElementById('trivia-progress-fill').style.width = '100%';
        startStage3();
      } else {
        loadTriviaQuestion(gameState.currentTriviaQuestionIndex + 1);
      }
    }, 2200);
  } else {
    // Wrong answer
    playWrongSound();
    btn.classList.add('wrong');
    btn.disabled = true; // Disable wrong choice
    
    document.getElementById('trivia-helper-speech').innerText = "כִּמְעַט! נַסּוּ לַחְשֹׁב שׁוּב עַל מָה שֶׁלָּמַדְנוּ בַּמַּסָּע בַּזְּמַן.";
  }
}

// Stage 3 Cipher Game screen logic
function startStage3() {
  document.getElementById('stage3-screen').classList.remove('active'); // Hide Trivia
  
  // Show welcome intro modal for Stage 3
  document.getElementById('cipher-welcome-modal').classList.add('active');
}

function showFinalVictory() {
  playLevelUpSound();
  startConfetti();
  document.getElementById('play-screen').classList.remove('active'); // Hide Math Game
  document.getElementById('final-win-modal').classList.add('active');
}

// 9. Initializations and Event Listeners
function initEventListeners() {
  // Sound Mute Toggle
  document.getElementById('mute-toggle').addEventListener('click', () => {
    gameState.isMuted = !gameState.isMuted;
    const btn = document.getElementById('mute-toggle');
    btn.innerText = gameState.isMuted ? '🔈' : '🔊';
    btn.setAttribute('aria-label', gameState.isMuted ? 'הפעל קול' : 'השתק קול');
    btn.setAttribute('title', gameState.isMuted ? 'הפעל קול' : 'השתק קול');
    
    // Play test click
    if (!gameState.isMuted) {
      initAudio();
      playBubbleSound();
    }
  });
  
  // Character Selection Card clicks
  document.querySelectorAll('.char-card').forEach(card => {
    card.addEventListener('click', () => {
      document.querySelectorAll('.char-card').forEach(c => c.classList.remove('selected'));
      card.classList.add('selected');
      gameState.selectedCharacter = card.getAttribute('data-char');
      playBubbleSound();
    });
  });
  
  // Start Game Button click (Transitions to Stage 1 Lesson instead of direct Stage 2)
  document.getElementById('start-game-btn').addEventListener('click', () => {
    playBubbleSound();
    initAudio();
    
    // Swap screen views
    document.getElementById('welcome-screen').classList.remove('active');
    document.getElementById('stage1-screen').classList.add('active');
    
    gameState.currentStage = 'stage1';
    loadSlide(0);
  });
  
  // Lesson Slide Back Button
  document.getElementById('lesson-prev-btn').addEventListener('click', () => {
    if (gameState.currentSlideIndex > 0) {
      playBubbleSound();
      loadSlide(gameState.currentSlideIndex - 1);
    }
  });
  
  // Lesson Slide Next Button
  document.getElementById('lesson-next-btn').addEventListener('click', () => {
    if (gameState.currentSlideIndex < LESSON_SLIDES.length - 1) {
      playBubbleSound();
      loadSlide(gameState.currentSlideIndex + 1);
    } else {
      // Last slide completed, transition to Stage 2 (Trivia Quiz)
      playBubbleSound();
      startStage2();
    }
  });
  
  // Celebration Next Level Button
  document.getElementById('next-level-btn').addEventListener('click', () => {
    playBubbleSound();
    nextLevel();
  });
  
  // Replay Game Button (Shows Teacher Michal Thank You Card)
  document.getElementById('replay-btn').addEventListener('click', () => {
    playBubbleSound();
    document.getElementById('final-win-modal').classList.remove('active');
    document.getElementById('teacher-thankyou-modal').classList.add('active');
  });
  
  // Replay from Thank You Card Button
  document.getElementById('replay-from-thankyou-btn').addEventListener('click', () => {
    playBubbleSound();
    document.getElementById('teacher-thankyou-modal').classList.remove('active');
    restartGame();
  });
  
  // Hint Toggle Button
  document.getElementById('hint-toggle-btn').addEventListener('click', () => {
    playBubbleSound();
    toggleHint();
  });
  
  // Stage 3 Cipher Welcome Start Button
  document.getElementById('start-cipher-btn').addEventListener('click', () => {
    playBubbleSound();
    document.getElementById('cipher-welcome-modal').classList.remove('active');
    document.getElementById('play-screen').classList.add('active'); // Show Cipher Game
    gameState.currentStage = 'stage3';
    
    // Load avatar in math HUD
    document.getElementById('helper-avatar-container').innerHTML = getHelperSvgHTML();
    
    // Render sidebar
    renderSidebarCodeTable();
    
    // Load first level
    loadLevel(0);
  });
  
}

// Load application
document.addEventListener('DOMContentLoaded', () => {
  initEventListeners();
});
