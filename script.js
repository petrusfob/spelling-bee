document.addEventListener('DOMContentLoaded', function () {
  var words = [
  // (30) primeira rodada
  'father','mother','brother','sister','grandmother','grandfather','cousin','adult',
  'child','teenager','elder','hair','skin','eyes','aunt','uncle','bathroom','bedroom',
  'kitchen','living room','family','nickname','routine','breakfast','floor','clothes',
  'toys','shower','morning','afternoon',

  // (20) novas da segunda rodada (sem repetir)
  'evening','sport','sing','read','write','watch','listen','draw','balloon','helicopter',
  'board game','boat','lorry','plane','robot','train','beach','countryside','mountains','city'
];

  var grid = document.getElementById('wordGrid');
  var speedInput = document.getElementById('speed');
  var speedValue = document.getElementById('speedValue');
  var themeToggle = document.getElementById('themeToggle');
  var langToggle = document.getElementById('langToggle');
  var title = document.getElementById('pageTitle');
  var description = document.getElementById('pageDescription');
  var speedLabel = document.getElementById('speedLabel');
  var voiceSelect = document.getElementById('voiceSelect');
  var forceEN = document.getElementById('forceEN');

  var currentLang = 'en';
  var englishVoice = null;

  //API ALERT
  function isProblematicBrowser() {
  const ua = navigator.userAgent;
  const isSafari = /^((?!chrome|android).)*safari/i.test(ua);
  const isOpera = ua.includes('OPR/') || ua.includes('Opera');
  // Opera GX se identifica como OPR também
  return isSafari || isOpera;
}

function maybeShowNotice() {
  const notice = document.getElementById('envNotice');
  const dismiss = document.getElementById('dismissNotice');
  if (!notice) return;

  const hasENVoices = (window.speechSynthesis.getVoices() || [])
    .some(v => v.lang && v.lang.toLowerCase().startsWith('en'));
  
  // Mostra aviso se for Safari/Opera OU se não houver vozes EN
  if (isProblematicBrowser() || !hasENVoices) {
    notice.hidden = false;
  }

  if (dismiss) dismiss.addEventListener('click', () => notice.hidden = true);
}

// Depois de carregar as vozes:
ensureVoicesReady().then(() => {
  populateVoiceSelect();
  maybeShowNotice();
});


  // enable gradient title only if supported
  try {
    if (window.CSS && (CSS.supports('-webkit-background-clip:text') || CSS.supports('background-clip:text'))) {
      title.classList.add('fancy-title');
    }
  } catch (e) {}

  var translations = {
    'en': {
      title: 'Spelling Bee – First Round',
      desc: 'Click a button to hear the pronunciation or the spelling of each word.',
      speed: '🔈 Spelling speed:',
      say: '🔊 Say',
      spell: '🅰️ Spell',
      themeDark: '🌙 Dark Mode',
      themeLight: '☀️ Light Mode',
      lang: '🌐 Language: EN'
    },
    'pt': {
      title: 'Soletrando – Primeira Rodada',
      desc: 'Clique em um botão para ouvir a pronúncia ou para soletrar cada palavra.',
      speed: '🔈 Velocidade da soletração:',
      say: '🔊 Falar',
      spell: '🅰️ Soletrar',
      themeDark: '🌙 Tema Escuro',
      themeLight: '☀️ Tema Claro',
      lang: '🌐 Idioma: PT-BR'
    }
  };

  function listEnglishVoices() {
    var voices = window.speechSynthesis.getVoices() || [];
    var en = voices.filter(function (v) {
      return v.lang && v.lang.toLowerCase().indexOf('en') === 0;
    });
    en.sort(function (a, b) {
      var la = a.lang || '', lb = b.lang || '';
      var na = a.name || '', nb = b.name || '';
      return la.localeCompare(lb) || na.localeCompare(nb);
    });
    return en;
  }

  function populateVoiceSelect() {
    if (!voiceSelect) return;
    var enVoices = listEnglishVoices();
    voiceSelect.innerHTML = '';

    if (enVoices.length === 0) {
      var opt0 = document.createElement('option');
      opt0.textContent = 'No English voice found';
      opt0.disabled = true;
      opt0.selected = true;
      voiceSelect.appendChild(opt0);
      voiceSelect.disabled = true;
      englishVoice = null;
      return;
    }

    voiceSelect.disabled = false;
    for (var i = 0; i < enVoices.length; i++) {
      var v = enVoices[i];
      var opt = document.createElement('option');
      opt.value = v.name;
      opt.textContent = v.name + ' (' + v.lang + ')';
      voiceSelect.appendChild(opt);
    }

    var saved = localStorage.getItem('sb_voice');
    if (saved) {
      for (var j = 0; j < voiceSelect.options.length; j++) {
        if (voiceSelect.options[j].value === saved) {
          voiceSelect.value = saved;
          break;
        }
      }
    }
    selectEnglishVoice();
  }

  function selectEnglishVoice() {
    var all = window.speechSynthesis.getVoices() || [];
    var want = (voiceSelect && !voiceSelect.disabled) ? voiceSelect.value : '';
    englishVoice = null;

    if (want) {
      for (var i = 0; i < all.length; i++) {
        if (all[i].name === want) { englishVoice = all[i]; break; }
      }
    }
    if (!englishVoice) {
      var prefs = ['en-US','en-GB','en-CA','en-AU'];
      for (var p = 0; p < prefs.length && !englishVoice; p++) {
        for (var k = 0; k < all.length; k++) {
          var v = all[k];
          if (v.lang && v.lang.toLowerCase().indexOf(prefs[p].toLowerCase()) === 0) {
            englishVoice = v; break;
          }
        }
      }
    }
    if (!englishVoice) {
      for (var m = 0; m < all.length; m++) {
        var vv = all[m];
        if (vv.lang && vv.lang.toLowerCase().indexOf('en') === 0) { englishVoice = vv; break; }
      }
    }
    if (englishVoice && voiceSelect && !voiceSelect.disabled) {
      for (var z = 0; z < voiceSelect.options.length; z++) {
        if (voiceSelect.options[z].value === englishVoice.name) {
          voiceSelect.value = englishVoice.name; break;
        }
      }
    }
  }

  function ensureVoicesReady(timeout) {
    timeout = timeout || 4000;
    var start = Date.now();
    return new Promise(function (resolve) {
      (function waitVoices() {
        if ((window.speechSynthesis.getVoices() || []).length > 0 || Date.now() - start > timeout) {
          resolve();
        } else {
          setTimeout(waitVoices, 100);
        }
      })();
    });
  }

  window.speechSynthesis.onvoiceschanged = function () {
    populateVoiceSelect();
  };

  ensureVoicesReady().then(populateVoiceSelect);

  speedInput.addEventListener('input', function () {
    speedValue.textContent = speedInput.value + 'x';
  });

  themeToggle.addEventListener('click', function () {
    document.body.classList.toggle('dark');
    var langSet = translations[currentLang];
    themeToggle.textContent = document.body.classList.contains('dark') ? langSet.themeLight : langSet.themeDark;
  });

  langToggle.addEventListener('click', function () {
    currentLang = (currentLang === 'en') ? 'pt' : 'en';
    var langSet = translations[currentLang];
    title.textContent = langSet.title;
    description.textContent = langSet.desc;
    speedLabel.textContent = langSet.speed;
    themeToggle.textContent = document.body.classList.contains('dark') ? langSet.themeLight : langSet.themeDark;
    langToggle.textContent = langSet.lang;

    var sayBtns = document.querySelectorAll('.btn-say');
    for (var i = 0; i < sayBtns.length; i++) sayBtns[i].textContent = langSet.say;
    var spellBtns = document.querySelectorAll('.btn-spell');
    for (var j = 0; j < spellBtns.length; j++) spellBtns[j].textContent = langSet.spell;
  });

  if (voiceSelect) voiceSelect.addEventListener('change', function () {
    localStorage.setItem('sb_voice', voiceSelect.value);
    selectEnglishVoice();
  });
  if (forceEN) forceEN.addEventListener('change', function () {
    localStorage.setItem('sb_force_en', forceEN.checked ? '1' : '0');
  });
  if (forceEN) forceEN.checked = localStorage.getItem('sb_force_en') !== '0';

  function speak(text, rate) {
    rate = rate || 1;
    window.speechSynthesis.cancel();
    var utter = new SpeechSynthesisUtterance(text);

    selectEnglishVoice();
    if (forceEN && forceEN.checked) {
      if (englishVoice) {
        utter.voice = englishVoice;
        utter.lang = englishVoice.lang || 'en-US';
      } else {
        utter.lang = 'en-US';
      }
    } else {
      if (englishVoice) utter.voice = englishVoice;
      utter.lang = 'en-US';
    }

    utter.rate = rate;
    window.speechSynthesis.speak(utter);
  }

  // Build cards
  for (var i = 0; i < words.length; i++) {
    var word = words[i];
    var card = document.createElement('div');
    card.className = 'word-card';

    var label = document.createElement('div');
    label.className = 'word-label';
    label.textContent = word;

    var btnSay = document.createElement('button');
    btnSay.className = 'btn-say';
    btnSay.setAttribute('aria-label', 'Say word');
    btnSay.textContent = translations.en.say;
    btnSay.onclick = (function (w) { return function () { speak(w); }; })(word);

    var btnSpell = document.createElement('button');
    btnSpell.className = 'btn-spell';
    btnSpell.setAttribute('aria-label', 'Spell word');
    btnSpell.textContent = translations.en.spell;
    btnSpell.onclick = (function (w) {
      return function () {
        var letters = w.replace(/ /g, '').split('').join(', ');
        var rate = parseFloat(speedInput.value);
        speak(letters, rate);
      };
    })(word);

    card.appendChild(label);
    card.appendChild(btnSay);
    card.appendChild(btnSpell);
    grid.appendChild(card);
  }
});
