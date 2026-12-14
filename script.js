document.addEventListener('DOMContentLoaded', function () {

  /* ========================================
     TEACHER SETTINGS
     ROUND UNLOCK CONTROL

     1 = Only Round 1
     2 = Rounds 1 and 2
     3 = All Rounds
  ======================================== */

  var unlockedRounds = {

    2: 1, // 2nd Grade
    3: 1, // 3rd Grade
    4: 1, // 4th Grade
    5: 1  // 5th Grade

  };

  /* ========================================
     WORD LISTS BY GRADE AND ROUND
  ======================================== */

  var gradeWords = {

    // ========================================
    // 2ND GRADE
    // ========================================

    2: {

      // ===== ROUND 1 =====

      1: [
        'father',
        'mother',
        'brother',
        'sister',
        'grandmother',
        'grandfather',
        'cousin',
        'adult',
        'child',
        'teenager',
        'elder',
        'hair',
        'skin',
        'eyes',
        'aunt',
        'uncle',
        'bathroom',
        'bedroom',
        'kitchen',
        'living room',
        'family',
        'nickname',
        'routine',
        'breakfast',
        'floor',
        'clothes',
        'toys',
        'shower',
        'morning',
        'afternoon'
      ],

      // ===== ROUND 2 =====

      2: [
        'father',
        'mother',
        'brother',
        'sister',
        'grandmother',
        'grandfather',
        'cousin',
        'adult',
        'child',
        'teenager',
        'elder',
        'hair',
        'skin',
        'eyes',
        'aunt',
        'uncle',
        'bathroom',
        'bedroom',
        'kitchen',
        'living room',
        'family',
        'nickname',
        'routine',
        'breakfast',
        'floor',
        'clothes',
        'toys',
        'shower',
        'morning',
        'afternoon',
        'evening',
        'sport',
        'sing',
        'read',
        'write',
        'watch',
        'listen',
        'draw',
        'balloon',
        'helicopter',
        'board game',
        'boat',
        'lorry',
        'plane',
        'robot',
        'train',
        'beach',
        'countryside',
        'mountains',
        'city'
      ],

      // ===== ROUND 3 =====

      3: [
        'father',
        'mother',
        'brother',
        'sister',
        'grandmother',
        'grandfather',
        'cousin',
        'adult',
        'child',
        'teenager',
        'elder',
        'hair',
        'skin',
        'eyes',
        'aunt',
        'uncle',
        'bathroom',
        'bedroom',
        'kitchen',
        'room',
        'family',
        'nickname',
        'routine',
        'breakfast',
        'floor',
        'clothes',
        'toys',
        'shower',
        'morning',
        'afternoon',
        'evening',
        'sport',
        'sing',
        'read',
        'write',
        'watch',
        'listen',
        'draw',
        'balloon',
        'helicopter',
        'game',
        'boat',
        'lorry',
        'plane',
        'robot',
        'train',
        'beach',
        'countryside',
        'mountains',
        'city',
        'shark',
        'crab',
        'clam',
        'starfish',
        'turtle',
        'jellyfish',
        'octopus',
        'restaurant',
        'pharmacy',
        'supermarket',
        'toyshop',
        'bookshop',
        'bakery',
        'cuboid',
        'sphere',
        'cylinder',
        'cone',
        'pyramid',
        'cube',
        'park',
        'playground',
        'car',
        'bike',
        'bus',
        'train',
        'plane',
        'motorbike',
        'canoe',
        'hippo',
        'elephant'
      ]

    },

    // ========================================
    // 3RD GRADE
    // ========================================

    3: {

      // ===== ROUND 1 =====

      1: [
        'apple',
        'balloon',
        'cat',
        'dog',
        'elephant',
        'fish',
        'grapes',
        'house',
        'ice',
        'jump',
        'popcorn',
        'lion',
        'mouse',
        'night',
        'orange',
        'pig',
        'cake',
        'rain',
        'sun',
        'tree',
        'family',
        'nickname',
        'routine',
        'breakfast',
        'floor',
        'clothes',
        'toys',
        'shower',
        'morning',
        'afternoon'
      ],

      // ===== ROUND 2 =====

      2: [
        'circle',
        'candle',
        'table',
        'brush',
        'bear',
        'soccer',
        'theater',
        'singer',
        'wolf',
        'practice',
        'museum',
        'field',
        'chair',
        'wolf',
        'guitar',
        'tennis',
        'door',
        'bread',
        'artist',
        'penguin',
        'sofa',
        'bed',
        'corn',
        'gym',
        'kitchen'
      ],

      // ===== ROUND 3 =====

      3: [
        'swim',
        'fly',
        'forest',
        'fin',
        'ocean',
        'beak',
        'grassland',
        'tail',
        'tusks',
        'hair',
        'jump',
        'run',
        'parrot',
        'wings',
        'frog',
        'scales',
        'snake',
        'giraffe',
        'whale',
        'polar',
        'wolf',
        'body',
        'habitat',
        'desert',
        'mammal'
      ]

    },

    // ========================================
    // 4TH GRADE
    // ========================================

    4: {

      // ===== ROUND 1 =====

      1: [
        'street',
        'grocery',
        'clown',
        'road',
        'market',
        'astronaut',
        'square',
        'station',
        'interview',
        'playground',
        'library',
        'near',
        'right',
        'happy',
        'thursday',
        'monday',
        'yesterday',
        'tomorrow',
        'straight',
        'hair',
        'curly',
        'beard',
        'floor',
        'basement',
        'shoulder',
        'thin',
        'finger',
        'neck',
        'lift',
        'shower'
      ],

      // ===== ROUND 2 =====

      2: [
        'street',
        'grocery',
        'clown',
        'road',
        'market',
        'astronaut',
        'square',
        'station',
        'interview',
        'playground',
        'library',
        'near',
        'right',
        'happy',
        'thursday',
        'monday',
        'yesterday',
        'tomorrow',
        'straight',
        'hair',
        'curly',
        'beard',
        'floor',
        'basement',
        'shoulder',
        'thin',
        'finger',
        'neck',
        'lift',
        'shower',
        'moustache',
        'fair',
        'fat',
        'elevator',
        'downstairs',
        'upstairs',
        'lift',
        'always',
        'before',
        'weekend',
        'party',
        'thirsty',
        'hungry',
        'sugar',
        'bowl',
        'soup',
        'tea',
        'sandwich',
        'honey',
        'vegetable'
      ],

      // ===== ROUND 3 =====

      3: [
        'street',
        'grocery',
        'clown',
        'road',
        'market',
        'astronaut',
        'square',
        'station',
        'interview',
        'playground',
        'library',
        'near',
        'right',
        'happy',
        'thursday',
        'monday',
        'yesterday',
        'tomorrow',
        'straight',
        'hair',
        'curly',
        'beard',
        'floor',
        'basement',
        'shoulder',
        'thin',
        'finger',
        'neck',
        'lift',
        'shower',
        'moustache',
        'fair',
        'fat',
        'elevator',
        'downstairs',
        'upstairs',
        'lift',
        'always',
        'before',
        'weekend',
        'party',
        'thirsty',
        'hungry',
        'sugar',
        'bowl',
        'soup',
        'tea',
        'sandwich',
        'honey',
        'vegetable',
        'tooth',
        'ground',
        'internet',
        'gadgets',
        'routine',
        'appearance',
        'picnic',
        'butter',
        'piece',
        'snack',
        'beverage',
        'food',
        'portrait',
        'future',
        'clock',
        'protein',
        'carbohydrates',
        'human',
        'pictures',
        'recipe',
        'lemonade',
        'cheese',
        'volleyball',
        'museum',
        'mountain',
        'strawberry',
        'pencil',
        'table tennis',
        'wheelchair',
        'forest'
      ]

    },

    // ========================================
    // 5TH GRADE
    // ========================================

    5: {

      // ===== ROUND 1 =====

      1: [
        'angry',
        'aunt',
        'board',
        'book',
        'brother',
        'chair',
        'classroom',
        'cousin',
        'desk',
        'eraser',
        'family',
        'father',
        'happy',
        'hungry',
        'jump',
        'mother',
        'notebook',
        'pen',
        'pencil',
        'play',
        'read',
        'run',
        'sad',
        'school',
        'sister',
        'student',
        'teacher',
        'tired',
        'uncle',
        'write'
      ],

      // ===== ROUND 2 =====

      2: [
        'angry',
        'book',
        'classroom',
        'eraser',
        'happy',
        'mother',
        'pencil',
        'run',
        'sister',
        'tired',
        'board',
        'chair',
        'desk',
        'father',
        'jump',
        'pen',
        'read',
        'school',
        'teacher',
        'write',
        'aunt',
        'brother',
        'cousin',
        'family',
        'hungry',
        'notebook',
        'play',
        'sad',
        'student',
        'uncle',
        'continent',
        'island',
        'headache',
        'architect',
        'athlete',
        'scientist',
        'engineer',
        'match',
        'environment',
        'address',
        'neighborhood',
        'allergy',
        'nurse',
        'firefighter',
        'stadium',
        'competition',
        'broken',
        'challenge',
        'technology',
        'business'
      ],

      // ===== ROUND 3 =====

      3: [
        'angry',
        'book',
        'classroom',
        'eraser',
        'happy',
        'mother',
        'pencil',
        'run',
        'sister',
        'tired',
        'board',
        'chair',
        'desk',
        'father',
        'jump',
        'pen',
        'read',
        'allergy',
        'goalkeeper',
        'baker',
        'dentist',
        'hurt',
        'stomachache',
        'between',
        'rocket',
        'computers',
        'office',
        'school',
        'teacher',
        'write',
        'aunt',
        'brother',
        'cousin',
        'family',
        'hungry',
        'notebook',
        'play',
        'sad',
        'student',
        'uncle',
        'continent',
        'island',
        'headache',
        'architect',
        'medicine',
        'behind',
        'country',
        'tournament',
        'language',
        'astronaut',
        'tourist',
        'disappear',
        'machine',
        'factory',
        'athlete',
        'scientist',
        'engineer',
        'match',
        'environment',
        'address',
        'neighborhood',
        'allergy',
        'nurse',
        'firefighter',
        'stadium',
        'competition',
        'broken',
        'challenge',
        'technology',
        'business',
        'fever',
        'pilot',
        'dizzy',
        'compass',
        'cold',
        'corner',
        'champion',
        'score',
        'change',
        'surgeries'
      ]

    }

  };

  /* ========================================
     GRADE NAMES
  ======================================== */

  var gradeNames = {

    2: '2nd Grade',
    3: '3rd Grade',
    4: '4th Grade',
    5: '5th Grade'

  };

  /* ========================================
     ROUND NAMES
  ======================================== */

  var roundNames = {

    1: '1st Round',
    2: '2nd Round',
    3: '3rd Round'

  };

  /* ========================================
     UI ELEMENTS
  ======================================== */

  var homePage =
    document.getElementById('homePage');

  var practicePage =
    document.getElementById('practicePage');

  var gradeButtons =
    document.querySelectorAll('.grade-card');

  var roundButtons =
    document.querySelectorAll('.round-card');

  var backButton =
    document.getElementById('backButton');

  var grid =
    document.getElementById('wordGrid');

  var speedInput =
    document.getElementById('speed');

  var speedValue =
    document.getElementById('speedValue');

  var title =
    document.getElementById('pageTitle');

  var description =
    document.getElementById('pageDescription');

  var roundTitle =
    document.getElementById('roundTitle');

  var roundDescription =
    document.getElementById('roundDescription');

  var voiceSelect =
    document.getElementById('voiceSelect');

  var practiceControls =
    document.getElementById('practiceControls');

  var emptyMessage =
    document.getElementById('emptyMessage');

  /* ========================================
     CURRENT STATE
  ======================================== */

  var currentGrade = null;

  var currentRound = 1;

  var englishVoice = null;

  /* ========================================
     SAFE LOCAL STORAGE
  ======================================== */

  function getSaved(key) {

    try {

      return localStorage.getItem(key);

    } catch (e) {

      return null;

    }

  }

  function saveSetting(key, value) {

    try {

      localStorage.setItem(key, value);

    } catch (e) {}

  }

  /* ========================================
     ENGLISH FEMALE VOICES
  ======================================== */

  var FEMALE_US = [

    'aria',
    'jenny',
    'jessa',
    'zira',
    'michelle',
    'samantha',
    'victoria',
    'google us english',
    'natalie',
    'luna'

  ];

  var FEMALE_GB = [

    'sonia',
    'hazel',
    'libby',
    'serena',
    'kate',
    'google uk english female'

  ];

  var MALE_COMMON = [

    'guy',
    'daniel',
    'alex',
    'george',
    'christopher',
    'david',
    'brian',
    'ryan',
    'michael',
    'stephen'

  ];

  function norm(s) {

    return (s || '').toLowerCase();

  }

  /* ========================================
     LIST ENGLISH FEMALE VOICES
  ======================================== */

  function listEnglishFemaleVoices() {

    if (!('speechSynthesis' in window)) {

      return [];

    }

    var voices =
      window.speechSynthesis.getVoices() || [];

    var out = [];

    for (var i = 0; i < voices.length; i++) {

      var v = voices[i];

      var lang = norm(v.lang);

      if (
        !(
          lang.startsWith('en-us') ||
          lang.startsWith('en-gb')
        )
      ) continue;

      var name = norm(v.name);

      var voiceURI = norm(v.voiceURI);

      var maleHit = MALE_COMMON.some(
        m => name.includes(m)
      );

      if (maleHit) continue;

      var isUS = lang.startsWith('en-us');

      var isGB = lang.startsWith('en-gb');

      var allowUS = FEMALE_US.some(
        f => name.includes(f) ||
             voiceURI.includes(f)
      );

      var allowGB = FEMALE_GB.some(
        f => name.includes(f) ||
             voiceURI.includes(f)
      );

      if (
        (isUS && allowUS) ||
        (isGB && allowGB) ||
        name.includes('female') ||
        voiceURI.includes('female')
      ) {

        out.push(v);

      }

    }

    /* Prioritize American English */

    out.sort(function (a, b) {

      var priorityA =
        norm(a.lang).startsWith('en-us') ? 0 : 1;

      var priorityB =
        norm(b.lang).startsWith('en-us') ? 0 : 1;

      return priorityA - priorityB ||
        (a.name || '').localeCompare(b.name || '');

    });

    return out;

  }

  /* ========================================
     POPULATE VOICE SELECTION
  ======================================== */

  function populateVoiceSelect() {

    var enFemales = listEnglishFemaleVoices();

    voiceSelect.innerHTML = '';

    if (enFemales.length === 0) {

      var opt = document.createElement('option');

      opt.textContent =
        'No English female voice found';

      opt.disabled = true;

      opt.selected = true;

      voiceSelect.appendChild(opt);

      voiceSelect.disabled = true;

      englishVoice = null;

      return;

    }

    voiceSelect.disabled = false;

    enFemales.forEach(function (v) {

      var option =
        document.createElement('option');

      option.value = v.name;

      option.textContent =
        v.name + ' (' + v.lang + ')';

      voiceSelect.appendChild(option);

    });

    var saved = null;

    if (
      saved &&
      [...voiceSelect.options].some(
        option => option.value === saved
      )
    ) {

      voiceSelect.value = saved;

    }

    selectEnglishVoice();

  }

  /* ========================================
     SELECT ENGLISH VOICE
  ======================================== */

  function selectEnglishVoice() {

    var voices = listEnglishFemaleVoices();

    var wanted = voiceSelect.disabled
      ? ''
      : voiceSelect.value;

    englishVoice =

      voices.find(v => v.name === wanted) ||

      voices.find(
        v => norm(v.lang).startsWith('en-us')
      ) ||

      voices.find(
        v => norm(v.lang).startsWith('en-gb')
      ) ||

      null;

    if (englishVoice && !voiceSelect.disabled) {

      voiceSelect.value = englishVoice.name;

    }

  }

  /* ========================================
     WAIT FOR VOICES
  ======================================== */

  function ensureVoicesReady(timeout) {

    timeout = timeout || 4000;

    var start = Date.now();

    return new Promise(function (resolve) {

      (function waitVoices() {

        if (
          !('speechSynthesis' in window) ||
          window.speechSynthesis.getVoices().length > 0 ||
          Date.now() - start > timeout
        ) {

          resolve();

        } else {

          setTimeout(waitVoices, 100);

        }

      })();

    });

  }

  if ('speechSynthesis' in window) {

    window.speechSynthesis.onvoiceschanged =
      populateVoiceSelect;

  }

  ensureVoicesReady().then(populateVoiceSelect);

  /* ========================================
     SPEECH SYNTHESIS
  ======================================== */

  function speak(text, rate) {

    if (!('speechSynthesis' in window)) {

      alert(
        'Speech synthesis is not supported by this browser.'
      );

      return;

    }

    rate = rate || 1;

    window.speechSynthesis.cancel();

    var utter =
      new SpeechSynthesisUtterance(text);

    selectEnglishVoice();

    if (englishVoice) {

      utter.voice = englishVoice;

      utter.lang = englishVoice.lang || 'en-US';

    } else {

      utter.lang = 'en-US';

    }

    utter.rate = rate;

    window.speechSynthesis.speak(utter);

  }

  /* ========================================
     STOP SPEECH
  ======================================== */

  function stopSpeech() {

    if ('speechSynthesis' in window) {

      window.speechSynthesis.cancel();

    }

  }

  /* ========================================
     CREATE WORD CARDS
  ======================================== */

  function renderWords(words) {

    grid.innerHTML = '';

    words.forEach(function (word) {

      /* Create Card */

      var card = document.createElement('div');

      card.className = 'word-card';

      /* Create Illustration */

      var img = document.createElement('img');

      img.className = 'word-image';

      img.alt = 'Illustration of ' + word;

      img.loading = 'lazy';

      /* Hide Missing Illustrations */

      img.onerror = function () {

        img.remove();

      };

      /* Image Path */

      img.src = 'images/' +
        word.toLowerCase().replace(/\s+/g, '-') +
        '.webp';

      card.appendChild(img);

      /* Create Word Label */

      var label = document.createElement('div');

      label.className = 'word-label';

      label.textContent = word;

      label.lang = 'en';

      /* Create Say Button */

      var btnSay =
        document.createElement('button');

      btnSay.className = 'btn-say';

      btnSay.textContent = '🔊 Say';

      btnSay.setAttribute(
        'aria-label',
        'Say ' + word
      );

      btnSay.onclick = function () {

        speak(word);

      };

      /* Create Spell Button */

      var btnSpell =
        document.createElement('button');

      btnSpell.className = 'btn-spell';

      btnSpell.textContent = '🅰️ Spell';

      btnSpell.setAttribute(
        'aria-label',
        'Spell ' + word
      );

      btnSpell.onclick = function () {

        var letters = word

          .replace(/\s+/g, '')

          .split('')

          .join(', ');

        var rate = parseFloat(speedInput.value);

        speak(letters, rate);

      };

      /* Assemble Card */

      card.appendChild(label);

      card.appendChild(btnSay);

      card.appendChild(btnSpell);

      grid.appendChild(card);

    });

  }

  /* ========================================
     ROUND UNLOCK SYSTEM
  ======================================== */

  function isRoundUnlocked(grade, round) {

    var maxRound = unlockedRounds[grade] || 1;

    return round >= 1 &&
           round <= 3 &&
           round <= maxRound;

  }

  /* ========================================
     UPDATE ROUND BUTTONS
  ======================================== */

  function updateRoundButtons() {

    roundButtons.forEach(function (button) {

      var round = Number(button.dataset.round);

      var available =
        isRoundUnlocked(currentGrade, round);

      var selected =
        available && round === currentRound;

      var icon =
        button.querySelector('.round-icon');

      var status =
        button.querySelector('.round-status');

      /* Remove Previous States */

      button.classList.remove(
        'available',
        'locked',
        'selected'
      );

      /* Available Round */

      if (available) {

        button.classList.add('available');

        button.disabled = false;

        status.textContent = 'Available';

        icon.textContent =
          round === 3 ? '🏆' : '🔓';

      } else {

        /* Locked Round */

        button.classList.add('locked');

        button.disabled = true;

        status.textContent = 'Locked';

        icon.textContent = '🔒';

      }

      /* Selected Round */

      if (selected) {

        button.classList.add('selected');

      }

      button.setAttribute(
        'aria-pressed',
        selected ? 'true' : 'false'
      );

      button.setAttribute(
        'aria-label',
        roundNames[round] + ' - ' +
        (available ? 'Available' : 'Locked')
      );

    });

  }

  /* ========================================
     OPEN SELECTED ROUND
  ======================================== */

  function openRound(round) {

    /* Prevent Access to Locked Rounds */

    if (currentGrade === null) {

      return;

    }

    if (!isRoundUnlocked(currentGrade, round)) {

      return;

    }

    /* Update Current Round */

    currentRound = round;

    try {
      sessionStorage.setItem('sb_grade', currentGrade);
      sessionStorage.setItem('sb_round', currentRound);
    } catch (e) {}

    stopSpeech();

    /* Get Word List */

    var grade = gradeWords[currentGrade] || {};

    var words = grade[currentRound] || [];

    /* Update Round Title */

    roundTitle.textContent =
      roundNames[currentRound];

    /* Update Round Buttons */

    updateRoundButtons();

    /* Check Word List */

    if (words.length === 0) {

      grid.innerHTML = '';

      grid.hidden = true;

      practiceControls.hidden = true;

      roundDescription.hidden = true;

      emptyMessage.hidden = false;

    } else {

      grid.hidden = false;

      practiceControls.hidden = false;

      roundDescription.hidden = false;

      emptyMessage.hidden = true;

      renderWords(words);

    }

  }

  /* ========================================
     OPEN SELECTED GRADE
     DARK THEME
  ======================================== */

  function openGrade(grade) {

    if (!gradeWords[grade]) {

      return;

    }

    currentGrade = grade;

    currentRound = 1;

    stopSpeech();

    /* Update Page Title */

    title.textContent =
      'Spelling Bee – ' + gradeNames[grade];

    description.textContent =
      'Select your round and start practicing!';

    description.hidden = false;

    /* Hide Home Page */

    homePage.hidden = true;

    /* Show Practice Page */

    practicePage.hidden = false;

    /* Automatically Activate Dark Theme */

    document.body.classList.remove('home-active');

    /* Open First Round */

    openRound(1);

    window.scrollTo(0, 0);

    backButton.focus();

  }

  /* ========================================
     RETURN TO HOME
     YELLOW THEME
  ======================================== */

  function goHome() {

    stopSpeech();

    var previousGrade = currentGrade;

    currentGrade = null;

    currentRound = 1;

    try {
      sessionStorage.removeItem('sb_grade');
      sessionStorage.removeItem('sb_round');
    } catch (e) {}

    /* Hide Practice Page */

    practicePage.hidden = true;

    /* Show Home Page */

    homePage.hidden = false;

    /* Automatically Activate Yellow Theme */

    document.body.classList.add('home-active');

    /* Clear Word Cards */

    grid.innerHTML = '';

    window.scrollTo(0, 0);

    /* Restore Focus */

    if (previousGrade !== null) {

      var previousButton = document.querySelector(

        '.grade-card[data-grade="' +
        previousGrade + '"]'

      );

      if (previousButton) {

        previousButton.focus();

      }

    }

  }

  /* ========================================
     GRADE SELECTION
  ======================================== */

  gradeButtons.forEach(function (button) {

    button.addEventListener('click', function () {

      var grade = Number(button.dataset.grade);

      openGrade(grade);

    });

  });

  /* ========================================
     ROUND SELECTION
  ======================================== */

  roundButtons.forEach(function (button) {

    button.addEventListener('click', function () {

      var round = Number(button.dataset.round);

      openRound(round);

    });

  });

  /* ========================================
     BACK BUTTON
  ======================================== */

  backButton.addEventListener('click', goHome);

  /* ========================================
     SPELLING SPEED CONTROL
  ======================================== */

  speedInput.addEventListener('input', function () {

    speedValue.textContent =
      speedInput.value + 'x';

  });

  /* ========================================
     VOICE SELECTION
  ======================================== */

  voiceSelect.addEventListener('change', function () {

    saveSetting('sb_voice', voiceSelect.value);

    selectEnglishVoice();

  });

  /* ========================================
     INITIALIZE WEBSITE
  ======================================== */

  document.documentElement.lang = 'en';

  var savedGrade = null;
  var savedRound = 1;

  try {
    savedGrade = Number(
      sessionStorage.getItem('sb_grade')
    );

    savedRound = Number(
      sessionStorage.getItem('sb_round')
    ) || 1;
  } catch (e) {}

  if (gradeWords[savedGrade]) {

    openGrade(savedGrade);

    if (isRoundUnlocked(savedGrade, savedRound)) {
      openRound(savedRound);
    }

  } else {

    goHome();

  }

  /* ===== FIREBASE AND TEACHER ACCESS ===== */
  const firebaseConfig = {
    apiKey: 'AIzaSyCHZyHBto3_jkAmX4vOHg2agAb9Gg-TyC4',
    authDomain: 'jpi-spelling-bee.firebaseapp.com',
    projectId: 'jpi-spelling-bee',
    storageBucket: 'jpi-spelling-bee.firebasestorage.app',
    messagingSenderId: '456819219398',
    appId: '1:456819219398:web:0d22c4ab41f16b743070c7'
  };
  const sdk = 'https://www.gstatic.com/firebasejs/13.5.0/';
  const adminUID = 'bP7sLgaRhremJANxPKgdkxQWqbu1';
  const adminEmail = 'jpi.spellingbee@gmail.com.br';
  const $ = id => document.getElementById(id);
  const panel = $('teacherPanel'), overlay = $('teacherOverlay');
  const access = $('teacherAccessButton'), close = $('closeTeacherPanel');
  const login = $('teacherLogin'), dashboard = $('teacherDashboard');
  const form = $('teacherLoginForm'), username = $('teacherUsername');
  const password = $('teacherPassword'), loginButton = $('teacherLoginButton');
  const save = $('saveTeacherChanges'), logout = $('teacherLogout');
  const cards = document.querySelectorAll('.teacher-round-card');
  const grades = [2, 3, 4, 5];
  let app, dbApi, roundsRef, authApi, auth, ready = false, busy = false;
  let draft = {}, dirty = new Set(), authLoading;
  function message(id, text, error = false) {
    const el = $(id);
    el.textContent = text;
    el.hidden = !text;
    el.classList.toggle('error', error);
  }
  function renderTeacher() {
    cards.forEach(card => {
      const grade = Number(card.dataset.grade), round = Number(card.dataset.round);
      const available = round <= (draft[grade] || 1);
      card.classList.toggle('available', available);
      card.classList.toggle('locked', !available);
      card.setAttribute('aria-pressed', String(available));
      card.querySelector('.teacher-round-icon').textContent = available ? (round === 3 ? '🏆' : '🔓') : '🔒';
      card.querySelector('.teacher-round-status').textContent = available ? 'Available' : 'Locked';
      card.disabled = !ready || busy;
    });
    save.disabled = !ready || busy || !dirty.size;
    logout.disabled = busy;
  }
  function showAccount(user) {
    const allowed = user && user.uid === adminUID;
    login.hidden = !!allowed;
    dashboard.hidden = !allowed;
    dirty.clear();
    draft = {...unlockedRounds};
    renderTeacher();
    if (allowed && !ready) message('teacherSaveMessage', 'Waiting for Firebase connection...', true);
  }
  const appPromise = import(sdk + 'firebase-app.js').then(api => {
    app = api.initializeApp(firebaseConfig);
    return app;
  });
  function loadAuth() {
    if (!authLoading) authLoading = Promise.all([appPromise, import(sdk + 'firebase-auth.js')]).then(async ([a, api]) => {
      authApi = api;
      auth = api.initializeAuth(a, {persistence: api.inMemoryPersistence});
      api.onAuthStateChanged(auth, showAccount);
    }).catch(error => { authLoading = null; throw error; });
    return authLoading;
  }
  access.addEventListener('click', () => {
    panel.hidden = overlay.hidden = false;
    access.setAttribute('aria-expanded', 'true');
    homePage.inert = true;
    document.body.classList.add('teacher-panel-open');
    close.focus();
  });
  function closePanel() {
    panel.hidden = overlay.hidden = true;
    homePage.inert = false;
    access.setAttribute('aria-expanded', 'false');
    document.body.classList.remove('teacher-panel-open');
    password.value = '';
    access.focus();
  }
  close.addEventListener('click', closePanel);
  overlay.addEventListener('click', closePanel);
  document.addEventListener('keydown', event => {
    if (panel.hidden) return;
    if (event.key === 'Escape') closePanel();
    if (event.key === 'Tab') {
      const items = [...panel.querySelectorAll('button:not(:disabled), input:not(:disabled)')].filter(el => el.getClientRects().length);
      const first = items[0], last = items[items.length - 1];
      if (event.shiftKey && document.activeElement === first) { event.preventDefault(); last.focus(); }
      else if (!event.shiftKey && document.activeElement === last) { event.preventDefault(); first.focus(); }
    }
  });
  form.addEventListener('submit', async event => {
    event.preventDefault();
    if (loginButton.disabled) return;
    message('teacherLoginError', '');
    if (username.value.trim() !== 'admin') { message('teacherLoginError', 'Invalid username or password.', true); return; }
    loginButton.disabled = true;
    const secret = password.value;
    try {
      await loadAuth();
      const result = await authApi.signInWithEmailAndPassword(auth, adminEmail, secret);
      if (result.user.uid !== adminUID) { await authApi.signOut(auth); throw new Error('Unauthorized'); }
    } catch (error) {
      message('teacherLoginError', 'Unable to sign in. Check your credentials and connection.', true);
    } finally { password.value = ''; loginButton.disabled = false; }
  });
  cards.forEach(card => card.addEventListener('click', () => {
    if (!ready || busy || auth?.currentUser?.uid !== adminUID) return;
    const grade = Number(card.dataset.grade);
    draft[grade] = Number(card.dataset.round);
    if (draft[grade] === unlockedRounds[grade]) dirty.delete(grade); else dirty.add(grade);
    message('teacherSaveMessage', '');
    renderTeacher();
  }));
  save.addEventListener('click', async () => {
    if (!ready || busy || !dirty.size || auth?.currentUser?.uid !== adminUID) return;
    busy = true;
    renderTeacher();
    const changes = {};
    dirty.forEach(grade => { changes['grade' + grade] = draft[grade]; });
    try {
      await dbApi.updateDoc(roundsRef, changes);
      dirty.clear();
      message('teacherSaveMessage', 'Changes saved successfully!');
    } catch (error) { message('teacherSaveMessage', 'Could not save changes. Please try again.', true); }
    finally { busy = false; renderTeacher(); }
  });
  logout.addEventListener('click', async () => {
    if (busy || !auth) return;
    try { await authApi.signOut(auth); form.reset(); message('teacherSaveMessage', ''); }
    catch (error) { message('teacherSaveMessage', 'Logout failed. Please try again.', true); }
  });
  function syncFailure(error) {
    ready = false;
    renderTeacher();
    message('teacherSaveMessage', 'Firebase connection unavailable.', true);
    console.warn('Round synchronization:', error);
  }
  let restorePending = true;
  gradeButtons.forEach(button => button.addEventListener('click', () => { restorePending = false; }));
  backButton.addEventListener('click', () => { restorePending = false; });
  roundButtons.forEach(button => button.addEventListener('click', () => { restorePending = false; }));
  Promise.all([appPromise, import(sdk + 'firebase-firestore.js')]).then(([a, api]) => {
    dbApi = api;
    roundsRef = api.doc(api.getFirestore(a), 'settings', 'rounds');
    api.onSnapshot(roundsRef, {includeMetadataChanges: true}, snapshot => {
      if (snapshot.metadata.hasPendingWrites) return;
      if (snapshot.metadata.fromCache) { ready = false; renderTeacher(); return; }
      const data = snapshot.data();
      if (!data || !grades.every(g => Number.isInteger(data['grade' + g]) && data['grade' + g] >= 1 && data['grade' + g] <= 3)) { syncFailure('Invalid round settings'); return; }
      grades.forEach(g => {
        unlockedRounds[g] = data['grade' + g];
        if (!dirty.has(g)) draft[g] = unlockedRounds[g];
      });
      ready = true;
      if (currentGrade !== null) {
        if (restorePending && currentGrade === savedGrade && isRoundUnlocked(currentGrade, savedRound)) openRound(savedRound);
        else if (!isRoundUnlocked(currentGrade, currentRound)) openRound(1);
        else updateRoundButtons();
      }
      restorePending = false;
      renderTeacher();
      if ($('teacherSaveMessage').textContent === 'Waiting for Firebase connection...') message('teacherSaveMessage', '');
    }, syncFailure);
  }).catch(syncFailure);

});
