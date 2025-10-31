document.addEventListener('DOMContentLoaded', function () {
  /* ===== Palavras ===== */
  var words = [
    // First round (30)
    'father','mother','brother','sister','grandmother','grandfather','cousin','adult',
    'child','teenager','elder','hair','skin','eyes','aunt','uncle','bathroom','bedroom',
    'kitchen','living room','family','nickname','routine','breakfast','floor','clothes',
    'toys','shower','morning','afternoon',
    // Second round (20 novas, sem repetir)
    'evening','sport','sing','read','write','watch','listen','draw','balloon','helicopter',
    'board game','boat','lorry','plane','robot','train','beach','countryside','mountains','city'
  ];

  /* ===== UI ===== */
  var grid = document.getElementById('wordGrid');
  var speedInput = document.getElementById('speed');
  var speedValue = document.getElementById('speedValue');
  var themeToggle = document.getElementById('themeToggle');
  var langToggle = document.getElementById('langToggle');
  var title = document.getElementById('pageTitle');
  var description = document.getElementById('pageDescription');
  var speedLabel = document.getElementById('speedLabel');
  var voiceSelect = document.getElementById('voiceSelect');

  var currentLang = 'en';
  var englishVoice = null;

  // Título gradiente só se suportado
  try {
    if (window.CSS && (CSS.supports('-webkit-background-clip:text') || CSS.supports('background-clip:text'))) {
      title.classList.add('fancy-title');
    }
  } catch (e) {}

  /* ===== Traduções ===== */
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

  /* ===== Vozes: apenas femininas en-US / en-GB ===== */
  var FEMALE_US = ['aria','jenny','jessa','zira','michelle','samantha','victoria','google us english','natalie','luna'];
  var FEMALE_GB = ['sonia','hazel','libby','serena','kate','google uk english female'];
  var MALE_COMMON = ['guy','daniel','alex','george','christopher','david','brian','ryan','michael','stephen'];
  function norm(s){ return (s||'').toLowerCase(); }

  function listEnglishFemaleVoices() {
    var voices = window.speechSynthesis.getVoices() || [];
    var out = [];
    for (var i = 0; i < voices.length; i++) {
      var v = voices[i];
      var lang = norm(v.lang);
      if (!(lang.startsWith('en-us') || lang.startsWith('en-gb'))) continue;

      var name = norm(v.name);
      var voiceURI = norm(v.voiceURI);

      // Evita nomes masculinos comuns
      var maleHit = MALE_COMMON.some(m => name.includes(m));
      if (maleHit) continue;

      var isUS = lang.startsWith('en-us');
      var isGB = lang.startsWith('en-gb');

      var allowUS = FEMALE_US.some(f => name.includes(f) || voiceURI.includes(f));
      var allowGB = FEMALE_GB.some(f => name.includes(f) || voiceURI.includes(f));

      if ((isUS && allowUS) || (isGB && allowGB) || name.includes('female') || voiceURI.includes('female')) {
        out.push(v);
      }
    }
    out.sort((a,b)=> (a.lang||'').localeCompare(b.lang||'') || (a.name||'').localeCompare(b.name||''));
    return out;
  }

  function populateVoiceSelect() {
    if (!voiceSelect) return;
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
    enFemales.forEach(v => {
      var o = document.createElement('option');
      o.value = v.name;
      o.textContent = v.name + ' (' + v.lang + ')';
      voiceSelect.appendChild(o);
    });

    var saved = localStorage.getItem('sb_voice');
    if (saved && [...voiceSelect.options].some(o => o.value === saved)) {
      voiceSelect.value = saved;
    }
    selectEnglishVoice();
  }

  function selectEnglishVoice() {
    var all = window.speechSynthesis.getVoices() || [];
    var want = (voiceSelect && !voiceSelect.disabled) ? voiceSelect.value : '';
    englishVoice = null;

    if (want) englishVoice = all.find(v => v.name === want) || null;

    if (!englishVoice) {
      var fem = listEnglishFemaleVoices();
      englishVoice = fem.find(v => norm(v.lang).startsWith('en-us')) ||
                     fem.find(v => norm(v.lang).startsWith('en-gb')) ||
                     fem[0] || null;
    }

    if (englishVoice && voiceSelect && !voiceSelect.disabled && voiceSelect.value !== englishVoice.name) {
      if ([...voiceSelect.options].some(o => o.value === englishVoice.name)) {
        voiceSelect.value = englishVoice.name;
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

  /* ===== Eventos UI ===== */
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

    document.querySelectorAll('.btn-say').forEach(btn => btn.textContent = langSet.say);
    document.querySelectorAll('.btn-spell').forEach(btn => btn.textContent = langSet.spell);
  });

  if (voiceSelect) voiceSelect.addEventListener('change', function () {
    localStorage.setItem('sb_voice', voiceSelect.value);
    selectEnglishVoice();
  });

  /* ===== Falar ===== */
  function speak(text, rate) {
    rate = rate || 1;
    window.speechSynthesis.cancel();
    var utter = new SpeechSynthesisUtterance(text);

    selectEnglishVoice();

    // SEMPRE força EN com a voz feminina selecionada (sem checkbox na UI)
    if (englishVoice) {
      utter.voice = englishVoice;
      utter.lang = englishVoice.lang || 'en-US';
    } else {
      utter.lang = 'en-US';
    }

    utter.rate = rate;
    window.speechSynthesis.speak(utter);
  }

  /* ===== Cards ===== */
  words.forEach(function(word){
    var card = document.createElement('div');
    card.className = 'word-card';

    var label = document.createElement('div');
    label.className = 'word-label';
    label.textContent = word;

    var btnSay = document.createElement('button');
    btnSay.className = 'btn-say';
    btnSay.setAttribute('aria-label', 'Say word');
    btnSay.textContent = translations.en.say;
    btnSay.onclick = function () { speak(word); };

    var btnSpell = document.createElement('button');
    btnSpell.className = 'btn-spell';
    btnSpell.setAttribute('aria-label', 'Spell word');
    btnSpell.textContent = translations.en.spell;
    btnSpell.onclick = function () {
      var letters = word.replace(/ /g, '').split('').join(', ');
      var rate = parseFloat(speedInput.value);
      speak(letters, rate);
    };

    card.appendChild(label);
    card.appendChild(btnSay);
    card.appendChild(btnSpell);
    grid.appendChild(card);
  });
});
