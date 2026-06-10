const questions = [
  {
    type: "multi",
    q: 'CSS-də "cascading" (şəlalə) nə deməkdir?',
    opts: [
      "Üslubların yuxarıdan aşağıya bir-birinin üzərinə tətbiq edilməsi",
      "Animasiyaların hərəkəti",
      "HTML elementlərinin sıralanması",
      "Şəkillərin yüklənmə sürəti",
    ],
    answer: 0,
    explain:
      "Cascading — üslubların mənbəyə, spesifiklik və sıraya görə birləşdirilməsidir.",
  },

  {
    type: "multi",
    q: "display: flex; yazıldıqda konteynerin birbaşa uşaqları nə olur?",
    opts: ["Block element", "Flex item", "Inline element", "Grid item"],
    answer: 1,
    explain:
      "Flex konteynerinin birbaşa uşaqları flex item (çevik element) olur.",
  },

  {
    type: "multi",
    q: "CSS-də specificity hansı sıra ilə düzülür — yüksəkdən aşağıya?",
    opts: [
      "element → class → id → inline",
      "inline → id → class → element",
      "class → id → element → inline",
      "id → element → inline → class",
    ],
    answer: 1,
    explain: "Spesifiklik: inline > id > class > element.",
  },

  {
    type: "multi",
    q: "position: absolute; olan element hansı elementə görə yerləşir?",
    opts: [
      "Həmişə body-yə görə",
      "Yaxın ata elementinə görə (positioned ata)",
      "Həmişə viewport-a görə",
      "Öz qardaşına görə",
    ],
    answer: 1,
    explain:
      "Absolute element, position dəyəri static olmayan ən yaxın ata elementinə görə yerləşir.",
  },

  {
    type: "multi",
    q: "box-sizing: border-box; nə edir?",
    opts: [
      "Yalnız border-ı hesaba qatır",
      "Padding və border-ı ümumi ölçüyə daxil edir",
      "Elementi gizlədir",
      "Margin-i sıfıra endirər",
    ],
    answer: 1,
    explain:
      'border-box ilə padding+border ümumi ölçüyə daxil edilir, element "şişmir".',
  },

  {
    type: "multi",
    q: "z-index işləməsi üçün element hansı xüsusiyyətə malik olmalıdır?",
    opts: [
      "display: flex olmalıdır",
      "position dəyəri static-dən fərqli olmalıdır",
      "Hər hansı animasiya olmalıdır",
      "overflow: hidden olmalıdır",
    ],
    answer: 1,
    explain: "z-index yalnız position: static olmayan elementlərə təsir edir.",
  },

  {
    type: "multi",
    q: "CSS Grid-də fr vahidi nəyi bildirir?",
    opts: [
      "Piksel dəyəri",
      "Boş məkanın payı (fraction)",
      "Font ölçüsü",
      "Faiz dəyəri",
    ],
    answer: 1,
    explain:
      "fr — grid konteynerindəki mövcud boş məkanın mütənasib payını göstərir.",
  },

  {
    type: "multi",
    q: ":nth-child(2n+1) seçicisi nəyi seçir?",
    opts: [
      "Cüt uşaqları",
      "Tək saylı uşaqları (1, 3, 5...)",
      "Yalnız 3-cü uşağı",
      "Hər 2-ci uşağı",
    ],
    answer: 1,
    explain: "2n+1 → 1, 3, 5, 7... — tək saylı uşaqları seçir.",
  },

  {
    type: "multi",
    q: "CSS transition shorthand-ın düzgün yazılışı hansıdır?",
    opts: [
      "transition: color 0.3s ease 0s;",
      "transition: 0.3s color ease;",
      "transition: ease color 0.3s;",
      "transition: color ease;",
    ],
    answer: 0,
    explain: "Düzgün sıra: property | duration | timing-function | delay.",
  },

  {
    type: "multi",
    q: "CSS custom property (dəyişən) necə elan edilir?",
    opts: ["$renk: red;", "@renk: red;", "--renk: red;", "var-renk: red;"],
    answer: 2,
    explain: "CSS custom property -- prefiksi ilə elan edilir: --renk: red;",
  },

  {
    type: "multi",
    q: "CSS-də transparent açar sözü nə edir?",
    opts: [
      "color: none;",
      "color: transparent;",
      "color: clear;",
      "color: empty;",
    ],
    answer: 1,
    explain: "transparent — tam şəffaf rəngi bildirir.",
  },

  {
    type: "multi",
    q: "CSS Grid-də grid-template-areas istifadəsi nə verir?",
    opts: [
      "Animasiya tərtibi",
      "Ad verilmiş ərazilərlə vizual layout planı",
      "Rəng dəyişkənliyi",
      "Responsive font ölçüsü",
    ],
    answer: 1,
    explain:
      "grid-template-areas adlandırılmış ərazilərlə vizual layout xəritəsi çəkməyə imkan verir.",
  },

  // OPEN
  {
    type: "open",
    q: "margin: 10px 20px 30px 40px; yazıldıqda hər tərəfin dəyəri nə olur? (Yuxarı, Sağ, Aşağı, Sol)",
    hint: "TRBL qaydası: yuxarı → sağ → aşağı → sol",
    modelAnswer: "Yuxarı: 10px | Sağ: 20px | Aşağı: 30px | Sol: 40px",
  },

  {
    type: "open",
    q: "CSS Flexbox-da justify-content və align-items arasındakı fərq nədir?",
    hint: "Əsas ox (main axis) və çarpaz ox (cross axis)",
    modelAnswer:
      "justify-content əsas oxu (default: üfüqi), align-items çarpaz oxu (default: şaquli) idarə edir.",
  },

  {
    type: "open",
    q: "CSS-də pseudo-element ilə pseudo-class arasında fərq nədir?",
    hint: "::before, ::after vs :hover, :focus",
    modelAnswer:
      "Pseudo-class elementlə əlaqəli vəziyyəti (:hover), pseudo-element isə əlavə vizual hissə (::before) yaradır.",
  },

  {
    type: "open",
    q: "CSS-də em və rem vahidlərinin fərqini izah edin.",
    hint: "Ata element font-size vs kök element font-size",
    modelAnswer:
      "em — ata elementin font-size-ına, rem — kök (html) elementin font-size-ına görə hesablanır.",
  },

  {
    type: "open",
    q: "CSS @media query nədir? Nümunə yazın.",
    hint: "@media (max-width: 768px) { ... }",
    modelAnswer:
      "Media query ekran ölçüsünə görə fərqli üslub tətbiq etməyə imkan verir. Nümunə: @media (max-width:768px) { body { font-size:14px; } }",
  },

  {
    type: "open",
    q: "CSS-də display: none; ilə visibility: hidden; arasındakı fərq nədir?",
    hint: "Elementin tutduğu yerə diqqət et.",
    modelAnswer:
      "display:none elementi sənəd axınından tam çıxarır və yer tutmur. visibility:hidden isə elementi görünməz edir, amma səhifədəki yeri qalır.",
  },

  {
    type: "open",
    q: "CSS-də transform: translate(), scale() və rotate() funksiyalarının fərqini izah edin.",
    hint: "Mövqenin dəyişməsi, ölçünün dəyişməsi və fırlatma",
    modelAnswer:
      "translate() elementi hərəkət etdirir, scale() ölçüsünü böyüdür və ya kiçildir, rotate() isə elementi müəyyən bucaq altında fırladır.",
  },

  // BOOL
  {
    type: "bool",
    q: "CSS-də visibility: hidden; olan element sənəd axınında yer tutur?",
    answer: true,
    explain:
      "DOĞRU. visibility:hidden elementi gizlədir amma yeri qalır. display:none isə tamamilə çıxarır.",
  },

  {
    type: "bool",
    q: "CSS-də inline elementlərə width və height vermək mümkündür?",
    answer: false,
    explain:
      "YANLIŞ. Inline elementlər (span, a) width/height qəbul etmir. Bunun üçün display:inline-block lazımdır.",
  },

  {
    type: "bool",
    q: "position: fixed; olan element scroll zamanı ekranda sabit qalır?",
    answer: true,
    explain:
      "DOĞRU. fixed elementi viewport-a görə yerləşir və scroll-da hərəkət etmir.",
  },

  {
    type: "bool",
    q: "CSS Grid yalnız iki ölçülü (2D) layout üçün nəzərdə tutulub?",
    answer: true,
    explain:
      "DOĞRU. Grid həm sütun, həm sıra ilə (2D) işləyir. Flexbox isə bir istiqamətdə (1D) işləyir.",
  },

  {
    type: "bool",
    q: "CSS-də !important istifadəsi həmişə tövsiyə olunur?",
    answer: false,
    explain:
      "YANLIŞ. !important kaskadı pozur, kodu çətinləşdirir; yalnız məcburi hallarda istifadə edilməlidir.",
  },

  {
    type: "bool",
    q: "CSS animasiyasında animation-fill-mode: forwards; yazıldıqda animasiya bitdikdən sonra son kadrın üslubu saxlanılır?",
    answer: true,
    explain:
      "DOĞRU. forwards — animasiya bitdikdən sonra son keyframe vəziyyətini saxlayır.",
  },
];

let current = 0;
let answers = new Array(questions.length).fill(null);
let checked = new Array(questions.length).fill(false);

function buildDots() {
  const nav = document.getElementById("dotNav");
  nav.innerHTML = "";
  questions.forEach((_, i) => {
    const d = document.createElement("button");
    d.className = "dot" + (i === 0 ? " active" : "");
    d.textContent = i + 1;
    d.onclick = () => goTo(i);
    d.id = "dot" + i;
    nav.appendChild(d);
  });
}

function buildQuestions() {
  const card = document.getElementById("quizCard");
  card.innerHTML = "";
  questions.forEach((q, i) => {
    const block = document.createElement("div");
    block.className = "question-block" + (i === 0 ? " active" : "");
    block.id = "q" + i;
    block.innerHTML = renderQuestion(q, i);
    card.appendChild(block);
  });
}

function renderQuestion(q, i) {
  const typeMap = {
    multi: ["badge-multi", "⬡ Variantlı"],
    open: ["badge-open", "✎ Açıq tip"],
    bool: ["badge-bool", "◉ Bəli / Xeyr"],
  };
  const [cls, lbl] = typeMap[q.type];
  const isLast = i === questions.length - 1;

  let body = "";
  if (q.type === "multi") {
    body =
      '<div class="options">' +
      q.opts
        .map(
          (o, j) =>
            `<button class="option-btn" id="opt${i}_${j}" onclick="selectOpt(${i},${j})">
          <span class="opt-label">${String.fromCharCode(65 + j)}</span>
          <span>${o}</span>
        </button>`,
        )
        .join("") +
      "</div>";
  } else if (q.type === "open") {
    body = `<textarea class="open-input" id="open${i}" placeholder="Cavabınızı burada yazın..." oninput="onOpenInput(${i})"></textarea>
            <div class="open-hint">💡 İpucu: ${q.hint}</div>`;
  } else {
    body = `<div class="bool-options">
      <button class="bool-btn yes-btn" id="boolT${i}" onclick="selectBool(${i}, true)">✓ &nbsp;Bəli</button>
      <button class="bool-btn no-btn"  id="boolF${i}" onclick="selectBool(${i}, false)">✗ &nbsp;Xeyr</button>
    </div>`;
  }

  return `
    <div class="card">
      <div class="card-top">
        <span class="q-type-badge ${cls}">${lbl}</span>
        <span class="q-number">Sual ${i + 1} / ${questions.length}</span>
      </div>
      <div class="q-text">${q.q}</div>
      ${body}
      <div class="feedback" id="fb${i}"></div>
    </div>
    <div class="nav-row">
      <button class="nav-btn" onclick="goTo(${i - 1})" ${i === 0 ? "disabled" : ""}>← Əvvəlki</button>
      <button class="check-btn" id="checkBtn${i}" onclick="handleCheck(${i})">${isLast ? "✓ Bitir" : "✓ Yoxla"}</button>
      <button class="nav-btn" onclick="goTo(${i + 1})" ${isLast ? "disabled" : ""}>Növbəti →</button>
    </div>`;
}

function selectOpt(qi, oi) {
  if (checked[qi]) return;
  answers[qi] = oi;
  for (let j = 0; j < questions[qi].opts.length; j++) {
    const b = document.getElementById("opt" + qi + "_" + j);
    b.classList.toggle("selected", j === oi);
  }
  markDotAnswered(qi);
}

function selectBool(qi, val) {
  if (checked[qi]) return;
  answers[qi] = val;
  const btnT = document.getElementById("boolT" + qi);
  const btnF = document.getElementById("boolF" + qi);
  // Clear classes
  btnT.className = "bool-btn yes-btn";
  btnF.className = "bool-btn no-btn";
  if (val === true) btnT.classList.add("sel-yes");
  if (val === false) btnF.classList.add("sel-no");
  markDotAnswered(qi);
}

function onOpenInput(qi) {
  const v = document.getElementById("open" + qi).value.trim();
  answers[qi] = v.length > 0 ? v : null;
  markDotAnswered(qi);
}

function markDotAnswered(qi) {
  const d = document.getElementById("dot" + qi);
  if (!d.classList.contains("active")) d.classList.add("answered");
}

function handleCheck(qi) {
  // Check if at least one question has been answered
  const anyAnswered = answers.some((a) => a !== null);
  if (!anyAnswered) {
    shake(document.getElementById("checkBtn" + qi));
    return;
  }

  // Check all answered-but-not-yet-checked questions
  questions.forEach((q, i) => {
    if (!checked[i] && answers[i] !== null) {
      checkAnswerSilent(i);
    }
  });

  // Update all check button labels
  questions.forEach((_, i) => {
    const btn = document.getElementById("checkBtn" + i);
    if (btn)
      btn.textContent =
        i === questions.length - 1 ? "📊 Nəticəyə bax" : "→ Növbəti";
  });

  // Show results
  showResults();
}

// Checks a single question without changing button labels (used by handleCheck)
function checkAnswerSilent(qi) {
  const q = questions[qi];
  const fb = document.getElementById("fb" + qi);

  if (q.type === "multi") {
    if (answers[qi] === null) return;
    checked[qi] = true;
    const correct = q.answer;
    for (let j = 0; j < q.opts.length; j++) {
      const b = document.getElementById("opt" + qi + "_" + j);
      b.onclick = null;
      if (j === correct) b.classList.add("correct");
      else if (j === answers[qi]) b.classList.add("wrong");
      b.classList.remove("selected");
    }
    const ok = answers[qi] === correct;
    fb.className = "feedback show " + (ok ? "correct-fb" : "wrong-fb");
    fb.textContent = (ok ? "✓ Düzgün! " : "✗ Yanlış. ") + q.explain;
  } else if (q.type === "bool") {
    if (answers[qi] === null) return;
    checked[qi] = true;
    const correct = q.answer;
    const ok = answers[qi] === correct;
    const btnT = document.getElementById("boolT" + qi);
    const btnF = document.getElementById("boolF" + qi);
    btnT.onclick = null;
    btnF.onclick = null;
    btnT.className = "bool-btn yes-btn";
    btnF.className = "bool-btn no-btn";
    if (answers[qi] === true)
      btnT.classList.add(ok ? "sel-yes" : "sel-yes wrong-ans");
    if (answers[qi] === false)
      btnF.classList.add(ok ? "sel-no" : "sel-no wrong-ans");
    if (correct === true) btnT.classList.add("reveal-correct");
    if (correct === false) btnF.classList.add("reveal-correct");
    fb.className = "feedback show " + (ok ? "correct-fb" : "wrong-fb");
    fb.textContent = (ok ? "✓ Düzgün! " : "✗ Yanlış. ") + q.explain;
  } else {
    checked[qi] = true;
    fb.className = "feedback show info-fb";
    fb.innerHTML = "📝 Nümunə cavab: <strong>" + q.modelAnswer + "</strong>";
  }

  document.getElementById("dot" + qi).classList.add("answered");
}

function shake(el) {
  el.style.animation = "none";
  el.offsetHeight;
  el.style.animation = "shakebtn 0.3s ease";
  setTimeout(() => (el.style.animation = ""), 350);
}

function goTo(i) {
  if (i < 0 || i >= questions.length) return;
  document.getElementById("q" + current).classList.remove("active");
  document.getElementById("dot" + current).classList.remove("active");
  current = i;
  document.getElementById("q" + current).classList.add("active");
  const dot = document.getElementById("dot" + current);
  dot.classList.add("active");
  updateProgress();
}

function updateProgress() {
  document.getElementById("progCount").textContent =
    current + 1 + " / " + questions.length;
  document.getElementById("progFill").style.width =
    ((current + 1) / questions.length) * 100 + "%";
}

function showResults() {
  document.getElementById("quizCard").style.display = "none";
  document.getElementById("dotNav").style.display = "none";
  document.querySelector(".progress-wrap").style.display = "none";

  const total = questions.length;
  const autoScore = questions.reduce((acc, q, i) => {
    if (!checked[i]) return acc;
    if (q.type === "multi") return acc + (answers[i] === q.answer ? 1 : 0);
    if (q.type === "bool") return acc + (answers[i] === q.answer ? 1 : 0);
    return acc + (answers[i] && answers[i].length > 0 ? 1 : 0);
  }, 0);

  const wrongC = questions.reduce((a, q, i) => {
    if (!checked[i] || q.type === "open") return a;
    return a + (answers[i] !== q.answer ? 1 : 0);
  }, 0);
  const skipC = checked.filter((c) => !c).length;

  document.getElementById("scoreNum").textContent = autoScore;
  document.getElementById("correctCount").textContent = autoScore;
  document.getElementById("wrongCount").textContent = wrongC;
  document.getElementById("skipCount").textContent = skipC;

  const pct = (autoScore / total) * 100;
  const circ = 339.3;
  setTimeout(() => {
    const c = document.getElementById("scoreCircle");
    c.style.transition = "stroke-dashoffset 1.2s ease";
    c.style.strokeDashoffset = circ - (pct / 100) * circ;
  }, 100);

  let title, sub;
  if (pct >= 88) {
    title = "🏆 Əla!";
    sub = "CSS üzrə mükəmməl bilik!";
  } else if (pct >= 70) {
    title = "👍 Yaxşı!";
    sub = "CSS-i yaxşı bilirsən.";
  } else if (pct >= 50) {
    title = "📚 Orta";
    sub = "Bəzi mövzuları dərinləşdir.";
  } else {
    title = "💪 Çalış!";
    sub = "CSS-i daha çox məşq et.";
  }

  document.getElementById("resultTitle").textContent = title;
  document.getElementById("resultSub").textContent = sub;
  document.getElementById("resultsScreen").classList.add("show");
}

function restartQuiz() {
  current = 0;
  answers = new Array(questions.length).fill(null);
  checked = new Array(questions.length).fill(false);
  document.getElementById("resultsScreen").classList.remove("show");
  document.getElementById("quizCard").style.display = "";
  document.getElementById("dotNav").style.display = "";
  document.querySelector(".progress-wrap").style.display = "";
  buildDots();
  buildQuestions();
  updateProgress();
}

buildDots();
buildQuestions();
updateProgress();
