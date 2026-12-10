
document.addEventListener('DOMContentLoaded', function () {

  /* ========================================
     WORD LISTS BY GRADE
  ======================================== */

  var gradeWords = {

    // ===== 2ND GRADE =====

    2: [

      // First Round (30)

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

      // Second Round (20)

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

    // ===== 3RD GRADE =====

    3: [

      // Add words here

    ],

    // ===== 4TH GRADE =====

    4: [

      // Add words here

    ],

    // ===== 5TH GRADE =====

    5: [

      // Add words here

    ]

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
     UI ELEMENTS
  ======================================== */

  var homePage = document.getElementById('homePage');

  var practicePage = document.getElementById('practicePage');

  var gradeButtons = document.querySelectorAll('.grade-card');

  var backButton = document.getElementById('backButton');

  var grid = document.getElementById('wordGrid');

  var speedInput = document.getElementById('speed');

  var speedValue = document.getElementById('speedValue');

  var title = document.getElementById('pageTitle');

  var description = document.getElementById('pageDescription');

  var voiceSelect = document.getElementById('voiceSelect');

  var practiceControls = document.getElementById('practiceControls');

  var emptyMessage = document.getElementById('emptyMessage');

  /* ========================================
     CURRENT STATE
  ======================================== */

  var currentGrade = null;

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

    var voices = window.speechSynthesis.getVoices() || [];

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
        f => name.includes(f) || voiceURI.includes(f)
      );

      var allowGB = FEMALE_GB.some(
        f => name.includes(f) || voiceURI.includes(f)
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

      opt.textContent = 'No English female voice found';

      opt.disabled = true;

      opt.selected = true;

      voiceSelect.appendChild(opt);

      voiceSelect.disabled = true;

      englishVoice = null;

      return;

    }

    voiceSelect.disabled = false;

    enFemales.forEach(function (v) {

      var option = document.createElement('option');

      option.value = v.name;

      option.textContent = v.name + ' (' + v.lang + ')';

      voiceSelect.appendChild(option);

    });

    var saved = getSaved('sb_voice');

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

    var utter = new SpeechSynthesisUtterance(text);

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

      img.src =

        'images/' +

        word.toLowerCase().replace(/\s+/g, '-') +

        '.png';

      card.appendChild(img);

      /* Create Word Label */

      var label = document.createElement('div');

      label.className = 'word-label';

      label.textContent = word;

      label.lang = 'en';

      /* Create Say Button */

      var btnSay = document.createElement('button');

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

      var btnSpell = document.createElement('button');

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
     OPEN SELECTED GRADE
     DARK THEME
  ======================================== */

  function openGrade(grade) {

    currentGrade = grade;

    stopSpeech();

    var words = gradeWords[grade] || [];

    /* Update Page Title */

    title.textContent =
      'Spelling Bee – ' + gradeNames[grade];

    /* Hide Home Page */

    homePage.hidden = true;

    /* Show Practice Page */

    practicePage.hidden = false;

    /* Automatically Activate Dark Theme */

    document.body.classList.remove('home-active');

    /* Check Word List */

    if (words.length === 0) {

      grid.innerHTML = '';

      grid.hidden = true;

      practiceControls.hidden = true;

      description.hidden = true;

      emptyMessage.hidden = false;

    } else {

      grid.hidden = false;

      practiceControls.hidden = false;

      description.hidden = false;

      emptyMessage.hidden = true;

      renderWords(words);

    }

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

        '.grade-card[data-grade="' + previousGrade + '"]'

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
     BACK BUTTON
  ======================================== */

  backButton.addEventListener('click', goHome);

  /* ========================================
     SPELLING SPEED CONTROL
  ======================================== */

  speedInput.addEventListener('input', function () {

    speedValue.textContent = speedInput.value + 'x';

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

  goHome();

});
