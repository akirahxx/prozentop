/* ================================================
   ProzenTOP – script.js
   Alle interaktiven Funktionen
   ================================================ */

// ── Scroll Progress Bar ──────────────────────────
window.addEventListener('scroll', () => {
  const scrollTop  = window.scrollY;
  const docHeight  = document.documentElement.scrollHeight - window.innerHeight;
  const progress   = (scrollTop / docHeight) * 100;
  document.getElementById('progressBar').style.width = progress + '%';

  // Back to Top button
  const btn = document.getElementById('backToTop');
  if (btn) btn.classList.toggle('visible', scrollTop > 400);
});

// ── Back to Top ──────────────────────────────────
document.getElementById('backToTop')?.addEventListener('click', () => {
  window.scrollTo({ top: 0, behavior: 'smooth' });
});

// ── Hamburger Menu ───────────────────────────────
const hamburger = document.getElementById('hamburger');
const navLinks  = document.getElementById('navLinks');
hamburger?.addEventListener('click', () => {
  navLinks.classList.toggle('open');
  hamburger.classList.toggle('active');
});
// Close on link click (mobile)
navLinks?.querySelectorAll('.nav-link').forEach(l => {
  l.addEventListener('click', () => {
    navLinks.classList.remove('open');
    hamburger.classList.remove('active');
  });
});

// ── Active Nav Link on Scroll ────────────────────
const sections = document.querySelectorAll('section[id]');
const navLinksAll = document.querySelectorAll('.nav-link');
const observer = new IntersectionObserver((entries) => {
  entries.forEach(e => {
    if (e.isIntersecting) {
      navLinksAll.forEach(l => l.classList.remove('active'));
      const active = document.querySelector(`.nav-link[href="#${e.target.id}"]`);
      if (active) active.classList.add('active');
    }
  });
}, { rootMargin: '-40% 0px -50% 0px' });
sections.forEach(s => observer.observe(s));

// ── Scroll Fade-in ───────────────────────────────
const fadeObs = new IntersectionObserver((entries) => {
  entries.forEach(e => {
    if (e.isIntersecting) {
      e.target.classList.add('visible');
      fadeObs.unobserve(e.target);
    }
  });
}, { threshold: 0.1 });
document.querySelectorAll('.section').forEach(s => fadeObs.observe(s));

// ── Exercise Solution Toggle ─────────────────────
document.querySelectorAll('.btn-solution').forEach(btn => {
  btn.addEventListener('click', () => {
    const box = btn.nextElementSibling;
    const isOpen = box.classList.contains('open');
    box.classList.toggle('open');
    btn.textContent = isOpen ? '💡 Lösung anzeigen' : '🙈 Lösung verbergen';
  });
});

// ── Exercise Category Tabs ────────────────────────
document.querySelectorAll('.ex-cat-btn').forEach(btn => {
  btn.addEventListener('click', () => {
    const target = btn.dataset.target;
    document.querySelectorAll('.ex-cat-btn').forEach(b => b.classList.remove('active'));
    document.querySelectorAll('.ex-group').forEach(g => g.classList.remove('active'));
    btn.classList.add('active');
    document.getElementById(target)?.classList.add('active');
  });
});

// ── Calculator Tabs ──────────────────────────────
document.querySelectorAll('.calc-tab').forEach(tab => {
  tab.addEventListener('click', () => {
    const panel = tab.dataset.panel;
    document.querySelectorAll('.calc-tab').forEach(t => t.classList.remove('active'));
    document.querySelectorAll('.calc-panel').forEach(p => p.classList.remove('active'));
    tab.classList.add('active');
    document.getElementById(panel)?.classList.add('active');
  });
});

// ── Helper: Format Number ────────────────────────
function fmt(n) {
  if (isNaN(n) || !isFinite(n)) return '???';
  return parseFloat(n.toFixed(4)).toLocaleString('de-DE');
}

// ── Calculator 1: Prozentwert ────────────────────
function calcProzentwert() {
  const G = parseFloat(document.getElementById('pw-G').value);
  const p = parseFloat(document.getElementById('pw-p').value);
  const res = document.getElementById('pw-result');
  if (isNaN(G) || isNaN(p)) { alert('Bitte beide Felder ausfüllen!'); return; }
  const W = G * p / 100;
  res.classList.add('show');
  res.innerHTML = `
    <div class="result-label">Prozentwert (W)</div>
    <div class="result-value">${fmt(W)}</div>
    <div class="result-steps">
      <strong style="color:#4ade80">Rechenweg:</strong><br>
      Formel: <span>W = G × p ÷ 100</span><br>
      Einsetzen: <span>W = ${fmt(G)} × ${fmt(p)} ÷ 100</span><br>
      Ergebnis: <span>W = ${fmt(W)}</span>
    </div>`;
}

// ── Calculator 2: Prozentsatz ────────────────────
function calcProzentsatz() {
  const G = parseFloat(document.getElementById('ps-G').value);
  const W = parseFloat(document.getElementById('ps-W').value);
  const res = document.getElementById('ps-result');
  if (isNaN(G) || isNaN(W)) { alert('Bitte beide Felder ausfüllen!'); return; }
  if (G === 0) { alert('Der Grundwert darf nicht 0 sein!'); return; }
  const p = (W / G) * 100;
  res.classList.add('show');
  res.innerHTML = `
    <div class="result-label">Prozentsatz (p)</div>
    <div class="result-value">${fmt(p)} %</div>
    <div class="result-steps">
      <strong style="color:#4ade80">Rechenweg:</strong><br>
      Formel: <span>p = W ÷ G × 100</span><br>
      Einsetzen: <span>p = ${fmt(W)} ÷ ${fmt(G)} × 100</span><br>
      Ergebnis: <span>p = ${fmt(p)} %</span>
    </div>`;
}

// ── Calculator 3: Grundwert ──────────────────────
function calcGrundwert() {
  const W = parseFloat(document.getElementById('gw-W').value);
  const p = parseFloat(document.getElementById('gw-p').value);
  const res = document.getElementById('gw-result');
  if (isNaN(W) || isNaN(p)) { alert('Bitte beide Felder ausfüllen!'); return; }
  if (p === 0) { alert('Der Prozentsatz darf nicht 0 sein!'); return; }
  const G = (W * 100) / p;
  res.classList.add('show');
  res.innerHTML = `
    <div class="result-label">Grundwert (G)</div>
    <div class="result-value">${fmt(G)}</div>
    <div class="result-steps">
      <strong style="color:#4ade80">Rechenweg:</strong><br>
      Formel: <span>G = W × 100 ÷ p</span><br>
      Einsetzen: <span>G = ${fmt(W)} × 100 ÷ ${fmt(p)}</span><br>
      Ergebnis: <span>G = ${fmt(G)}</span>
    </div>`;
}

// ── Calculator 4: Rabatt ─────────────────────────
function calcRabatt() {
  const preis  = parseFloat(document.getElementById('r-preis').value);
  const rabatt = parseFloat(document.getElementById('r-rabatt').value);
  const res    = document.getElementById('r-result');
  if (isNaN(preis) || isNaN(rabatt)) { alert('Bitte beide Felder ausfüllen!'); return; }
  const ersparnis   = preis * rabatt / 100;
  const neuerPreis  = preis - ersparnis;
  res.classList.add('show');
  res.innerHTML = `
    <div class="result-label">Neue Preise</div>
    <div class="result-value">💰 ${fmt(neuerPreis)} €</div>
    <div class="result-steps">
      <strong style="color:#4ade80">Rechenweg:</strong><br>
      Ersparnis: <span>${fmt(preis)} × ${fmt(rabatt)} ÷ 100 = ${fmt(ersparnis)} €</span><br>
      Neuer Preis: <span>${fmt(preis)} − ${fmt(ersparnis)} = ${fmt(neuerPreis)} €</span><br>
      Du sparst: <span>${fmt(ersparnis)} € (${fmt(rabatt)}% Rabatt)</span>
    </div>`;
}

// ── Calculator 5: Mehrwertsteuer ─────────────────
function calcMwSt() {
  const betrag = parseFloat(document.getElementById('mwst-betrag').value);
  const satz   = parseFloat(document.getElementById('mwst-satz').value);
  const modus  = document.getElementById('mwst-modus').value;
  const res    = document.getElementById('mwst-result');
  if (isNaN(betrag) || isNaN(satz)) { alert('Bitte alle Felder ausfüllen!'); return; }
  let netto, mwstBetrag, brutto;
  if (modus === 'netto') {
    netto      = betrag;
    mwstBetrag = netto * satz / 100;
    brutto     = netto + mwstBetrag;
    res.classList.add('show');
    res.innerHTML = `
      <div class="result-label">Bruttobetrag (inkl. MwSt.)</div>
      <div class="result-value">🧾 ${fmt(brutto)} €</div>
      <div class="result-steps">
        <strong style="color:#4ade80">Rechenweg:</strong><br>
        Nettobetrag: <span>${fmt(netto)} €</span><br>
        MwSt. (${fmt(satz)}%): <span>${fmt(netto)} × ${fmt(satz)} ÷ 100 = ${fmt(mwstBetrag)} €</span><br>
        Bruttobetrag: <span>${fmt(netto)} + ${fmt(mwstBetrag)} = ${fmt(brutto)} €</span>
      </div>`;
  } else {
    brutto     = betrag;
    netto      = brutto / (1 + satz / 100);
    mwstBetrag = brutto - netto;
    res.classList.add('show');
    res.innerHTML = `
      <div class="result-label">Nettobetrag (ohne MwSt.)</div>
      <div class="result-value">🧾 ${fmt(netto)} €</div>
      <div class="result-steps">
        <strong style="color:#4ade80">Rechenweg:</strong><br>
        Bruttobetrag: <span>${fmt(brutto)} €</span><br>
        Faktor: <span>1 + ${fmt(satz)} ÷ 100 = ${fmt(1 + satz/100)}</span><br>
        Nettobetrag: <span>${fmt(brutto)} ÷ ${fmt(1 + satz/100)} = ${fmt(netto)} €</span><br>
        Enthaltene MwSt.: <span>${fmt(mwstBetrag)} €</span>
      </div>`;
  }
}

// ── Calculator 6: Prozentuale Veränderung ────────
function calcVeraenderung() {
  const alt = parseFloat(document.getElementById('v-alt').value);
  const neu = parseFloat(document.getElementById('v-neu').value);
  const res = document.getElementById('v-result');
  if (isNaN(alt) || isNaN(neu)) { alert('Bitte beide Felder ausfüllen!'); return; }
  if (alt === 0) { alert('Der alte Wert darf nicht 0 sein!'); return; }
  const diff  = neu - alt;
  const p     = (diff / alt) * 100;
  const emoji = p > 0 ? '📈' : p < 0 ? '📉' : '➡️';
  const richtung = p > 0 ? 'Erhöhung' : p < 0 ? 'Senkung' : 'Keine Veränderung';
  res.classList.add('show');
  res.innerHTML = `
    <div class="result-label">${emoji} Prozentuale ${richtung}</div>
    <div class="result-value" style="color:${p>0?'#f87171':p<0?'#4ade80':'#94a3b8'}">${p > 0 ? '+' : ''}${fmt(p)} %</div>
    <div class="result-steps">
      <strong style="color:#4ade80">Rechenweg:</strong><br>
      Differenz: <span>${fmt(neu)} − ${fmt(alt)} = ${fmt(diff)}</span><br>
      Formel: <span>p = (Neu − Alt) ÷ Alt × 100</span><br>
      Einsetzen: <span>p = ${fmt(diff)} ÷ ${fmt(alt)} × 100 = ${fmt(p)} %</span>
    </div>`;
}

// ── QUIZ SYSTEM ──────────────────────────────────
const quizData = {
  leicht: {
    title: 'Klasse 5–6 (Leicht) 🟢',
    questions: [
      {
        q: 'Was sind 50% von 200 Euro?',
        opts: ['50 Euro', '100 Euro', '150 Euro', '25 Euro'],
        correct: 1,
        exp: '50% bedeutet die Hälfte. Die Hälfte von 200 € ist 100 €. Rechnung: 200 ÷ 100 × 50 = 100 €'
      },
      {
        q: 'Wie viel Prozent ist 30 von 100?',
        opts: ['3 %', '10 %', '30 %', '300 %'],
        correct: 2,
        exp: 'Wenn der Grundwert 100 ist, entspricht die Zahl direkt dem Prozentsatz! 30 von 100 = 30 %.'
      },
      {
        q: 'Was sind 10% von 80?',
        opts: ['8', '10', '18', '80'],
        correct: 0,
        exp: '10% sind immer 1/10 (ein Zehntel) des Wertes. 80 ÷ 10 = 8. Oder: 80 ÷ 100 × 10 = 8.'
      },
      {
        q: 'Ein T-Shirt kostet 20 Euro und wird um 10% reduziert. Wie viel spart man?',
        opts: ['1 Euro', '2 Euro', '5 Euro', '10 Euro'],
        correct: 1,
        exp: '10% von 20 € = 20 ÷ 100 × 10 = 2 €. Man spart also 2 Euro. Der neue Preis wäre 18 €.'
      },
      {
        q: 'Was sind 100% von 450?',
        opts: ['4,5', '45', '450', '4500'],
        correct: 2,
        exp: '100% eines Wertes ist immer der Wert selbst. 100% von 450 = 450. "Alles" = 100%!'
      },
      {
        q: 'Von 100 Schülern sind 45 Mädchen. Wie viel Prozent sind Mädchen?',
        opts: ['4,5 %', '45 %', '55 %', '100 %'],
        correct: 1,
        exp: 'Da der Grundwert 100 ist, ist der Prozentsatz gleich der Anzahl: 45 von 100 = 45 %.'
      }
    ]
  },
  mittel: {
    title: 'Klasse 7–8 (Mittel) 🔵',
    questions: [
      {
        q: 'Ein Pullover kostet 40 Euro. Er wird um 25% reduziert. Wie viel Euro spart man?',
        opts: ['5 Euro', '10 Euro', '15 Euro', '25 Euro'],
        correct: 1,
        exp: '25% von 40 € = 40 ÷ 100 × 25 = 10 €. Man spart 10 Euro! Der neue Preis wäre 30 €.'
      },
      {
        q: 'Was sind 15% von 60?',
        opts: ['6', '9', '12', '15'],
        correct: 1,
        exp: '15% von 60 = 60 ÷ 100 × 15 = 9. Tipp: 10% von 60 = 6, und 5% von 60 = 3. Also 6 + 3 = 9. ✓'
      },
      {
        q: 'Von 400 Schülern fahren 240 mit dem Fahrrad. Wie viel Prozent ist das?',
        opts: ['40 %', '50 %', '60 %', '70 %'],
        correct: 2,
        exp: 'Prozentsatz = Prozentwert ÷ Grundwert × 100 = 240 ÷ 400 × 100 = 60 %.'
      },
      {
        q: 'Nach 20% Rabatt kostet ein Artikel 80 Euro. Was war der Originalpreis?',
        opts: ['90 Euro', '96 Euro', '100 Euro', '104 Euro'],
        correct: 2,
        exp: 'Nach 20% Rabatt sind noch 80% übrig. Grundwert = 80 ÷ 80 × 100 = 100 €. Der Originalpreis war 100 €!'
      },
      {
        q: 'Ein Preis steigt von 80 Euro auf 100 Euro. Um wie viel Prozent ist er gestiegen?',
        opts: ['15 %', '20 %', '25 %', '30 %'],
        correct: 2,
        exp: 'Veränderung = (Neu − Alt) ÷ Alt × 100 = (100 − 80) ÷ 80 × 100 = 20 ÷ 80 × 100 = 25 %.'
      },
      {
        q: 'Was sind 35% von 200?',
        opts: ['35', '60', '70', '75'],
        correct: 2,
        exp: '35% von 200 = 200 ÷ 100 × 35 = 70. Oder: 10% = 20, also 30% = 60, und 5% = 10, ergibt 70. ✓'
      }
    ]
  },
  schwer: {
    title: 'Klasse 9–10 (Anspruchsvoll) 🟣',
    questions: [
      {
        q: 'Ein Produkt kostet 119 Euro inkl. 19% MwSt. Wie hoch ist der Nettopreis?',
        opts: ['95,20 Euro', '99 Euro', '100 Euro', '102,50 Euro'],
        correct: 2,
        exp: 'Brutto = Netto × 1,19. Also: Netto = 119 ÷ 1,19 = 100 €. Der Nettopreis beträgt genau 100 Euro.'
      },
      {
        q: 'Ein Preis sinkt um 20%, dann steigt er um 20%. Was passiert?',
        opts: ['Er ist gleich wie vorher', 'Er ist 4% höher', 'Er ist 4% niedriger', 'Er ist 2% niedriger'],
        correct: 2,
        exp: 'Beispiel: 100 € → −20% = 80 € → +20% von 80 = 16 € → 96 €. Das sind 4% weniger! Eine klassische Falle!'
      },
      {
        q: 'Von einer Klasse haben 75% die Prüfung bestanden. Das waren 18 Schüler. Wie groß ist die Klasse?',
        opts: ['20 Schüler', '22 Schüler', '24 Schüler', '27 Schüler'],
        correct: 2,
        exp: 'Grundwert = Prozentwert × 100 ÷ Prozentsatz = 18 × 100 ÷ 75 = 24 Schüler. Die Klasse hat 24 Kinder.'
      },
      {
        q: 'Kapital von 2000 Euro bei 5% Zinsen p.a. Wie viel Zinsen fallen in einem Jahr an?',
        opts: ['50 Euro', '100 Euro', '200 Euro', '500 Euro'],
        correct: 1,
        exp: 'Zinsen = Kapital × Zinssatz ÷ 100 = 2000 × 5 ÷ 100 = 100 €. Das Endkapital beträgt 2100 €.'
      },
      {
        q: 'Eine Jacke kostet nach 15% Rabatt 85 Euro. Was war der Originalpreis?',
        opts: ['97,75 Euro', '100 Euro', '102,50 Euro', '115 Euro'],
        correct: 1,
        exp: 'Nach 15% Rabatt sind noch 85% übrig. Grundwert = 85 ÷ 85 × 100 = 100 €. Der Originalpreis war 100 €.'
      },
      {
        q: 'Lena hat 120 € und gibt 30% aus. Dann bekommt sie 20% des verbleibenden Betrags dazu. Wie viel hat sie jetzt?',
        opts: ['96 Euro', '100,80 Euro', '101,60 Euro', '102 Euro'],
        correct: 1,
        exp: '1. Schritt: 120 − 30% = 120 − 36 = 84 €. 2. Schritt: 84 + 20% von 84 = 84 + 16,80 = 100,80 €.'
      }
    ]
  }
};

let quizState = {
  level: 'leicht',
  current: 0,
  score: 0,
  answered: false,
  questions: []
};

function initQuiz(level) {
  quizState.level     = level;
  quizState.current   = 0;
  quizState.score     = 0;
  quizState.answered  = false;
  quizState.questions = [...quizData[level].questions];
  renderQuestion();
}

function renderQuestion() {
  const container = document.getElementById('quizContainer');
  if (!container) return;
  const q     = quizState.questions;
  const idx   = quizState.current;
  const total = q.length;

  if (idx >= total) { renderResult(); return; }

  const current = q[idx];
  const pct = ((idx) / total) * 100;

  container.innerHTML = `
    <div class="quiz-progress">
      <div class="quiz-progress-bar"><div class="quiz-progress-fill" style="width:${pct}%"></div></div>
      <span class="quiz-counter">Frage ${idx+1} / ${total}</span>
      <span class="quiz-score-display">⭐ ${quizState.score}</span>
    </div>
    <div class="quiz-question">${current.q}</div>
    <div class="quiz-options" id="quizOptions">
      ${current.opts.map((o, i) => `
        <button class="quiz-option" data-idx="${i}" onclick="checkAnswer(${i})">
          <span class="option-icon">${['🅐','🅑','🅒','🅓'][i]}</span> ${o}
        </button>`).join('')}
    </div>
    <div class="quiz-explanation" id="quizExp">
      <p><strong>💡 Erklärung:</strong> ${current.exp}</p>
    </div>
    <button class="quiz-next-btn" id="quizNextBtn" onclick="nextQuestion()">
      ${idx + 1 < total ? 'Nächste Frage →' : '🏁 Ergebnis anzeigen'}
    </button>`;
}

function checkAnswer(idx) {
  if (quizState.answered) return;
  quizState.answered = true;
  const current   = quizState.questions[quizState.current];
  const options   = document.querySelectorAll('.quiz-option');
  const expDiv    = document.getElementById('quizExp');
  const nextBtn   = document.getElementById('quizNextBtn');

  options.forEach((opt, i) => {
    opt.disabled = true;
    if (i === current.correct) opt.classList.add('correct');
    else if (i === idx && i !== current.correct) opt.classList.add('wrong');
  });

  if (idx === current.correct) quizState.score++;
  expDiv?.classList.add('show');
  nextBtn?.classList.add('show');
}

function nextQuestion() {
  quizState.current++;
  quizState.answered = false;
  renderQuestion();
}

function renderResult() {
  const container = document.getElementById('quizContainer');
  const total = quizState.questions.length;
  const score = quizState.score;
  const pct   = Math.round((score / total) * 100);
  let emoji, msg;
  if (pct >= 90)      { emoji = '🏆'; msg = 'Ausgezeichnet! Du bist ein Prozent-Profi!'; }
  else if (pct >= 70) { emoji = '🎉'; msg = 'Sehr gut! Du hast das Thema gut im Griff.'; }
  else if (pct >= 50) { emoji = '👍'; msg = 'Gut gemacht! Mit etwas Übung wird es noch besser.'; }
  else                { emoji = '💪'; msg = 'Nicht aufgeben! Schau dir die Erklärungen nochmal an.'; }

  container.innerHTML = `
    <div class="quiz-result show">
      <div class="result-emoji">${emoji}</div>
      <div class="score-big">${score}/${total}</div>
      <h3>${pct}% richtig</h3>
      <p>${msg}</p>
      <button class="quiz-restart-btn" onclick="initQuiz('${quizState.level}')">🔄 Nochmal versuchen</button>
      <button class="quiz-restart-btn" style="background:#334155;margin-left:.5rem" onclick="switchLevel()">
        🔀 Level wechseln
      </button>
    </div>`;
}

function switchLevel() {
  const levels = ['leicht','mittel','schwer'];
  const next   = levels[(levels.indexOf(quizState.level) + 1) % levels.length];
  document.querySelectorAll('.tab-btn').forEach(t => {
    t.classList.toggle('active', t.dataset.level === next);
  });
  initQuiz(next);
}

// Quiz level tab clicks
document.querySelectorAll('.tab-btn').forEach(btn => {
  btn.addEventListener('click', () => {
    document.querySelectorAll('.tab-btn').forEach(t => t.classList.remove('active'));
    btn.classList.add('active');
    initQuiz(btn.dataset.level);
  });
});

// ── DOMContentLoaded ─────────────────────────────
document.addEventListener('DOMContentLoaded', () => {
  // Activate first exercise category
  document.querySelector('.ex-cat-btn')?.click();
  // Activate first calc tab
  document.querySelector('.calc-tab')?.click();
  // Start quiz on default level
  initQuiz('leicht');
  // Make start section visible immediately
  document.getElementById('start')?.classList.add('visible');
  document.getElementById('quiz')?.classList.add('visible');
  document.getElementById('rechner')?.classList.add('visible');
});
