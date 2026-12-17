/* Module Companion — hash-routed single page app. Data from data.js */
(function () {
  "use strict";
  var D = window.MODULE_DATA;
  var app = document.getElementById("app");

  document.title = D.module.title;
  document.getElementById("brandTitle").textContent = D.module.title;
  document.getElementById("brandSub").textContent = D.module.semester + " · Exam revision";
  if (D.module.accent) document.documentElement.style.setProperty("--accent", D.module.accent);

  var menuBtn = document.getElementById("menuBtn"), nav = document.getElementById("mainNav");
  menuBtn.addEventListener("click", function () {
    var open = nav.classList.toggle("open");
    menuBtn.setAttribute("aria-expanded", open);
  });
  nav.addEventListener("click", function () { nav.classList.remove("open"); });

  function esc(s) {
    return String(s == null ? "" : s).replace(/[&<>"']/g, function (c) {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c];
    });
  }
  function topicById(id) { return D.topics.filter(function (t) { return t.id === id; })[0]; }
  function shuffle(a) {
    a = a.slice();
    for (var i = a.length - 1; i > 0; i--) {
      var j = Math.floor(Math.random() * (i + 1)), t = a[i]; a[i] = a[j]; a[j] = t;
    }
    return a;
  }
  function setNav(key) {
    nav.querySelectorAll("a").forEach(function (a) {
      a.classList.toggle("active", a.getAttribute("data-nav") === key);
    });
  }
  function topicCard(t) {
    return '<a class="card" href="#/topic/' + t.id + '">' +
      '<span class="num">TOPIC ' + esc(t.number) + '</span>' +
      "<h3>" + esc(t.title) + "</h3><p>" + esc(t.summary) + "</p>" +
      '<div class="chips">' + t.keyTerms.map(function (k) { return '<span class="chip">' + esc(k) + "</span>"; }).join("") + "</div></a>";
  }

  /* ---------------- HOME ---------------- */
  function viewHome() {
    setNav("home");
    var totalQ = D.questions.length + (D.caseQuestions || []).length;
    app.innerHTML =
      '<section class="hero">' +
        '<p class="eyebrow">' + esc(D.module.semester) + " · Course companion</p>" +
        "<h1>" + esc(D.module.title) + "</h1>" +
        '<p class="tagline">' + esc(D.module.tagline) + "</p>" +
        '<p class="intro">' + esc(D.module.intro) +
          (D.module.professor ? " <strong>Your professor: " + esc(D.module.professor) + ".</strong>" : "") + "</p>" +
        '<div class="stats">' +
          '<div class="stat"><b>' + D.topics.length + "</b><span>revision topics</span></div>" +
          '<div class="stat"><b>' + D.cases.length + "</b><span>Moroccan cases</span></div>" +
          '<div class="stat"><b>' + totalQ + "</b><span>practice questions</span></div>" +
          '<div class="stat"><b>' + D.glossary.length + "</b><span>key terms</span></div>" +
        "</div>" +
      "</section>" +
      '<h2 class="section-title">How to use this companion</h2>' +
      '<div class="steps">' +
        '<div class="step"><span class="n">01</span><p><strong>Choose a topic.</strong> Read the key ideas and terms, then try the recall prompt before revealing the model answer.</p></div>' +
        '<div class="step"><span class="n">02</span><p><strong>Apply it.</strong> Work through a Moroccan case and compare your analysis with the model reasoning.</p></div>' +
        '<div class="step"><span class="n">03</span><p><strong>Test yourself.</strong> Take a topic quiz or the mixed quiz. Read every explanation, then retry the ones you missed.</p></div>' +
        '<div class="step"><span class="n">04</span><p><strong>Look it up.</strong> Search the glossary for any term, and check the reading list for the source behind an idea.</p></div>' +
      "</div>" +
      '<h2 class="section-title">Topic revision</h2>' +
      '<p class="section-sub">Start with the topic you are studying in class — or the one your quiz says to revisit.</p>' +
      '<div class="grid">' + D.topics.map(topicCard).join("") + "</div>" +
      '<h2 class="section-title">Ready to test yourself?</h2>' +
      '<p class="section-sub">Mixed revision, per-topic quizzes and Moroccan cases — with explanations.</p>' +
      '<a class="btn" href="#/practice">Open the practice room</a>';
  }

  /* ---------------- TOPICS LIST ---------------- */
  function viewTopics() {
    setNav("topics");
    app.innerHTML =
      '<p class="eyebrow">Topic revision · ' + D.topics.length + " topics</p>" +
      '<h1 class="sans" style="font-size:30px;margin:0 0 6px">All topics</h1>' +
      '<p class="section-sub">Each topic: lecture notes, a self-check recall prompt, key ideas and key terms.</p>' +
      '<div class="grid">' + D.topics.map(topicCard).join("") + "</div>";
  }

  /* ---------------- TOPIC PAGE ---------------- */
  function viewTopic(id, tab) {
    setNav("topics");
    var t = topicById(id);
    if (!t) { app.innerHTML = '<p class="empty">Topic not found. <a href="#/topics">Back to topics</a></p>'; return; }
    tab = tab || "notes";
    var idx = D.topics.indexOf(t);
    var prev = D.topics[idx - 1], next = D.topics[idx + 1];

    var body = "";
    if (tab === "notes") {
      body = t.lectureNotes.map(function (b) {
        return '<div class="note-block"><h3>' + esc(b.heading) + "</h3><p>" + esc(b.body) + "</p>" +
          (b.example ? '<div class="example">' + esc(b.example) + "</div>" : "") + "</div>";
      }).join("");
    } else if (tab === "check") {
      body =
        '<div class="reveal" id="recallBox"><h3 class="sans" style="margin-top:0">Recall prompt</h3>' +
        "<p>" + esc(t.recall.prompt) + "</p>" +
        '<button class="btn" id="revealBtn">Reveal model answer</button>' +
        '<div class="answer"><strong>Model answer</strong><p>' + esc(t.recall.answer) + "</p></div></div>" +
        '<p>Then test this topic in the practice room:</p>' +
        '<a class="btn ghost" href="#/practice/topic/' + t.id + '">Quiz: ' + esc(t.shortTitle) + "</a>";
    } else {
      body = (t.furtherReading || []).map(function (r) {
        return '<div class="note-block"><h3>' + esc(r.title) + "</h3><p>" + esc(r.note) + "</p></div>";
      }).join("") || '<p class="empty">No further reading listed yet.</p>';
    }

    app.innerHTML =
      '<a class="back" href="#/topics">← All topics</a>' +
      '<div class="topic-head"><p class="eyebrow" style="margin-top:14px">Topic ' + esc(t.number) + "</p>" +
      "<h1>" + esc(t.title) + '</h1><p class="summary">' + esc(t.summary) + "</p></div>" +
      '<div class="boxes">' +
        '<div class="box ideas"><h3>Key ideas</h3><ul>' +
          t.keyIdeas.map(function (k) { return "<li>" + esc(k) + "</li>"; }).join("") + "</ul></div>" +
        '<div class="box"><h3>Key terms</h3><div class="chips">' +
          t.keyTerms.map(function (k) {
            return '<a class="chip" href="#/resources?q=' + encodeURIComponent(k) + '">' + esc(k) + "</a>";
          }).join("") + "</div></div>" +
      "</div>" +
      '<div class="tabs" role="tablist">' +
        ["notes|Lecture notes", "check|Self-check", "reading|Further reading"].map(function (s) {
          var p = s.split("|");
          return '<button class="tab' + (tab === p[0] ? " active" : "") + '" data-tab="' + p[0] + '">' + p[1] + "</button>";
        }).join("") +
      "</div>" + body +
      '<div class="pager">' +
        (prev ? '<a href="#/topic/' + prev.id + '">← ' + esc(prev.shortTitle) + "</a>" : "<span></span>") +
        (next ? '<a href="#/topic/' + next.id + '">' + esc(next.shortTitle) + " →</a>" : "<span></span>") +
      "</div>";

    app.querySelectorAll(".tab").forEach(function (b) {
      b.addEventListener("click", function () { viewTopic(id, b.getAttribute("data-tab")); });
    });
    var rb = document.getElementById("revealBtn");
    if (rb) rb.addEventListener("click", function () {
      document.getElementById("recallBox").classList.add("shown");
      rb.style.display = "none";
    });
  }

  /* ---------------- CASES ---------------- */
  function viewCases() {
    setNav("cases");
    app.innerHTML =
      '<p class="eyebrow">Moroccan case studies · ' + D.cases.length + "</p>" +
      '<h1 class="sans" style="font-size:30px;margin:0 0 6px">Apply it in Morocco</h1>' +
      '<p class="section-sub">Real-life scenarios. Analyse first, then reveal the model reasoning.</p>' +
      '<div class="grid">' + D.cases.map(function (c) {
        var t = topicById(c.topicId);
        return '<a class="card" href="#/case/' + c.id + '"><span class="num">' +
          esc(t ? t.shortTitle.toUpperCase() : "CASE") + "</span><h3>" + esc(c.title) + "</h3><p>" +
          esc(c.scenario.slice(0, 130)) + "…</p></a>";
      }).join("") + "</div>";
  }
  function viewCase(id) {
    setNav("cases");
    var c = D.cases.filter(function (x) { return x.id === id; })[0];
    if (!c) { app.innerHTML = '<p class="empty">Case not found.</p>'; return; }
    var t = topicById(c.topicId);
    app.innerHTML =
      '<a class="back" href="#/cases">← All cases</a>' +
      '<div class="topic-head"><p class="eyebrow" style="margin-top:14px">Moroccan case study</p>' +
      "<h1>" + esc(c.title) + "</h1></div>" +
      '<div class="note-block"><h3>The scenario</h3><p>' + esc(c.scenario) + "</p></div>" +
      '<div class="reveal" id="caseBox"><h3 class="sans" style="margin-top:0">Your analysis</h3>' +
      "<p><strong>" + esc(c.question) + "</strong></p>" +
      "<p>Say your answer out loud first: name the concept, point to the evidence, explain what it supports.</p>" +
      '<button class="btn" id="caseReveal">Reveal model analysis</button>' +
      '<div class="answer"><strong>Model analysis</strong><p>' + esc(c.analysis) + "</p></div></div>" +
      (t ? '<p>Linked topic: <a href="#/topic/' + t.id + '">' + esc(t.title) + "</a></p>" : "");
    document.getElementById("caseReveal").addEventListener("click", function () {
      document.getElementById("caseBox").classList.add("shown");
      this.style.display = "none";
    });
  }

  /* ---------------- PRACTICE ROOM ---------------- */
  function quizSets() {
    var sets = [];
    sets.push({ id: "mixed", label: "Mixed revision · " + Math.min(10, D.questions.length) + " questions",
      questions: function () { return shuffle(D.questions).slice(0, 10); } });
    if ((D.caseQuestions || []).length) {
      sets.push({ id: "cases", label: "Moroccan cases · " + D.caseQuestions.length + " questions",
        questions: function () { return shuffle(D.caseQuestions); } });
    }
    sets.push({ id: "complete", label: "Complete practice · " + D.questions.length + " questions",
      questions: function () { return shuffle(D.questions); } });
    D.topics.forEach(function (t) {
      var qs = D.questions.filter(function (q) { return q.topicId === t.id; });
      if (qs.length) sets.push({ id: "topic/" + t.id, label: t.shortTitle + " · " + qs.length + " questions",
        questions: function () { return shuffle(qs); } });
    });
    return sets;
  }

  function viewPractice(preselect) {
    setNav("practice");
    var sets = quizSets();
    app.innerHTML =
      '<p class="eyebrow">Practice room</p>' +
      '<h1 class="sans" style="font-size:30px;margin:0 0 6px">Test yourself</h1>' +
      '<p class="section-sub">Choose a question set. You get an explanation after every answer, and you can retry the ones you miss.</p>' +
      '<label class="sans" style="font-weight:700;font-size:14px" for="setPicker">Choose a question set</label>' +
      '<select class="set-picker" id="setPicker">' +
        sets.map(function (s) {
          return '<option value="' + s.id + '"' + (s.id === preselect ? " selected" : "") + ">" + esc(s.label) + "</option>";
        }).join("") +
      "</select>" +
      '<div id="quizArea"></div>';

    var picker = document.getElementById("setPicker");
    function start() {
      var set = sets.filter(function (s) { return s.id === picker.value; })[0] || sets[0];
      runQuiz(set.questions(), set.label);
    }
    picker.addEventListener("change", start);
    start();
  }

  function runQuiz(questions, label) {
    var area = document.getElementById("quizArea");
    var i = 0, score = 0, missed = [];
    if (!questions.length) { area.innerHTML = '<p class="empty">No questions in this set yet.</p>'; return; }

    function render() {
      if (i >= questions.length) return renderResult();
      var q = questions[i];
      var t = q.topicId ? topicById(q.topicId) : null;
      area.innerHTML =
        '<div class="quiz-bar"><div class="progress"><i style="width:' + Math.round(i / questions.length * 100) + '%"></i></div>' +
        '<span class="score">Question ' + (i + 1) + " / " + questions.length + " · Score " + score + "</span></div>" +
        '<div class="q-card"><p class="q-meta">' + esc(label) + (t ? " · " + esc(t.shortTitle) : "") + "</p>" +
        '<p class="q-text">' + esc(q.q) + "</p>" +
        '<div class="options">' + q.options.map(function (o, n) {
          return '<button class="option" data-n="' + n + '">' + esc(o) + "</button>";
        }).join("") + "</div>" +
        '<div class="explain" id="explain"></div>' +
        '<div class="quiz-actions"><button class="btn" id="nextBtn" disabled>' +
          (i === questions.length - 1 ? "See result" : "Next question") + "</button></div></div>";

      var answered = false;
      area.querySelectorAll(".option").forEach(function (btn) {
        btn.addEventListener("click", function () {
          if (answered) return;
          answered = true;
          var n = Number(btn.getAttribute("data-n"));
          var correct = n === q.answer;
          if (correct) score++; else missed.push(q);
          area.querySelectorAll(".option").forEach(function (b, m) {
            b.disabled = true;
            if (m === q.answer) b.classList.add("correct");
            else if (m === n) b.classList.add("wrong");
          });
          var ex = document.getElementById("explain");
          ex.className = "explain show " + (correct ? "good" : "bad");
          ex.innerHTML = "<strong>" + (correct ? "Correct. " : "Not quite. ") + "</strong>" + esc(q.explanation);
          document.getElementById("nextBtn").disabled = false;
        });
      });
      document.getElementById("nextBtn").addEventListener("click", function () { i++; render(); });
    }

    function renderResult() {
      var pct = Math.round(score / questions.length * 100);
      area.innerHTML =
        '<div class="q-card" style="text-align:center">' +
        '<p class="q-meta">' + esc(label) + " · finished</p>" +
        '<p class="result-big">' + score + " / " + questions.length + "</p>" +
        "<p>" + (pct >= 80 ? "Strong. Keep it warm with the mixed quiz." :
                 pct >= 50 ? "Good base. Retry the missed ones, then re-read those topics." :
                             "This is the map of what to revise. Retry the missed questions now.") + "</p>" +
        '<div class="quiz-actions" style="justify-content:center">' +
          (missed.length ? '<button class="btn" id="retryBtn">Retry missed (' + missed.length + ")</button>" : "") +
          '<button class="btn ghost" id="againBtn">Restart set</button>' +
          '<a class="btn ghost" href="#/topics">Revise topics</a>' +
        "</div></div>";
      var retry = document.getElementById("retryBtn");
      if (retry) retry.addEventListener("click", function () { runQuiz(shuffle(missed), label + " · retry"); });
      document.getElementById("againBtn").addEventListener("click", function () { runQuiz(shuffle(questions), label); });
    }
    render();
  }

  /* ---------------- RESOURCES / GLOSSARY ---------------- */
  function viewResources(initialQuery) {
    setNav("resources");
    app.innerHTML =
      '<p class="eyebrow">Reading &amp; key terms</p>' +
      '<h1 class="sans" style="font-size:30px;margin:0 0 6px">Glossary</h1>' +
      '<p class="section-sub">Search a term or topic. Link every term to a Moroccan example — that is how you remember it in the exam.</p>' +
      '<input class="search" id="glossSearch" type="search" placeholder="Search terms or topics…" value="' + esc(initialQuery || "") + '">' +
      '<div id="glossList"></div>' +
      '<h2 class="section-title">Core references</h2>' +
      (D.references || []).map(function (r) {
        return '<div class="note-block"><h3>' + esc(r.title) + "</h3><p>" + esc(r.note) + "</p></div>";
      }).join("");

    var input = document.getElementById("glossSearch"), list = document.getElementById("glossList");
    function render() {
      var q = input.value.trim().toLowerCase();
      var hits = D.glossary.filter(function (g) {
        var t = topicById(g.topicId);
        return !q || g.term.toLowerCase().indexOf(q) > -1 ||
          g.definition.toLowerCase().indexOf(q) > -1 ||
          (t && t.shortTitle.toLowerCase().indexOf(q) > -1);
      });
      list.innerHTML = hits.length ? hits.map(function (g) {
        var t = topicById(g.topicId);
        return '<div class="term"><h3>' + esc(g.term) + "</h3>" +
          '<p class="def">' + esc(g.definition) + "</p>" +
          (g.example ? '<p class="ex">' + esc(g.example) + "</p>" : "") +
          (t ? '<p style="margin:8px 0 0"><a href="#/topic/' + t.id + '">Topic: ' + esc(t.shortTitle) + "</a></p>" : "") +
          "</div>";
      }).join("") : '<p class="empty">No term matches “' + esc(input.value) + '”. Try another word.</p>';
    }
    input.addEventListener("input", render);
    render();
  }

  /* ---------------- ROUTER ---------------- */
  function route() {
    var hash = location.hash.replace(/^#/, "") || "/";
    var parts = hash.split("?")[0].split("/").filter(Boolean);
    window.scrollTo(0, 0);
    if (!parts.length) return viewHome();
    if (parts[0] === "topics") return viewTopics();
    if (parts[0] === "topic") return viewTopic(decodeURIComponent(parts[1] || ""));
    if (parts[0] === "cases") return viewCases();
    if (parts[0] === "case") return viewCase(decodeURIComponent(parts[1] || ""));
    if (parts[0] === "practice") {
      return viewPractice(parts[1] === "topic" ? "topic/" + decodeURIComponent(parts[2] || "") : null);
    }
    if (parts[0] === "resources") {
      var q = "";
      var m = hash.match(/[?&]q=([^&]+)/);
      if (m) q = decodeURIComponent(m[1]);
      return viewResources(q);
    }
    viewHome();
  }
  window.addEventListener("hashchange", route);
  route();
})();
