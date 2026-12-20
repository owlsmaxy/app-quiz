/* Atlas Learn: level-driven learning flow (Phase 1)
 *
 * Level (Settings) -> Home (your subjects and topics) -> Subject table of contents
 * -> Lesson -> Quiz. Everything reads from window.AtlasLearnContent.
 *
 * Your level, progress and bookmarks are saved in this browser (localStorage),
 * so they work without logging in.
 */
(function () {
  'use strict';

  const C = window.AtlasLearnContent;
  if (!C) return;

  const KEY = 'atlas-learn-flow-v1';
  const PASS_MARK = 0.6;

  /* ---------- helpers ---------- */
  const esc = value => String(value ?? '').replace(/[&<>"']/g, ch => (
    { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[ch]
  ));
  const rich = text => esc(text).replace(/\*\*(.+?)\*\*/g, '<strong>$1</strong>');
  const levelById = id => C.levels.find(level => level.id === id) || null;
  const subjectsFor = id => C.subjects[id] || [];

  /* ---------- saved data ---------- */
  const blank = () => ({ levelId: '', grade: '', done: {}, bookmarks: [], lastTopic: '' });

  function load() {
    try {
      const raw = JSON.parse(localStorage.getItem(KEY));
      if (raw && typeof raw === 'object') {
        const data = { ...blank(), ...raw };
        if (!data.done || typeof data.done !== 'object') data.done = {};
        if (!Array.isArray(data.bookmarks)) data.bookmarks = [];
        if (data.levelId && !levelById(data.levelId)) { data.levelId = ''; data.grade = ''; }
        return data;
      }
    } catch (error) { /* ignore broken saved data */ }
    return blank();
  }

  function save() {
    try { localStorage.setItem(KEY, JSON.stringify(store)); } catch (error) { /* storage may be blocked */ }
  }

  let store = load();
  let view = { name: 'home' };

  const currentLevel = () => levelById(store.levelId);
  const levelTopics = () => subjectsFor(store.levelId).flatMap(subject => subject.topics.map(topic => ({ subject, topic })));
  const isDone = id => Boolean(store.done[id]);

  function findTopic(topicId) {
    return levelTopics().find(item => item.topic.id === topicId) || null;
  }

  /* ---------- re-rendering ---------- */
  function scrollTop() {
    window.scrollTo(0, 0);
    const main = document.getElementById('main-content');
    if (main && typeof main.scrollTo === 'function') main.scrollTo(0, 0);
  }

  function rerender(toTop) {
    if (typeof window.render === 'function' && typeof activePage !== 'undefined' && activePage === 'home') window.render();
    if (toTop) scrollTop();
  }

  function toast(message) {
    if (typeof showToast === 'function') showToast(message);
  }

  function setLevel(levelId, grade) {
    const level = levelById(levelId);
    if (!level) return false;
    store.levelId = level.id;
    store.grade = level.grades.includes(grade) ? grade : level.grades[0];
    store.lastTopic = '';
    save();
    view = { name: 'home' };
    return true;
  }

  /* ---------- small pieces of markup ---------- */
  const topicMeta = topic => (topic.kind === 'little'
    ? `${topic.cards.length} pictures · ${topic.quiz.length} questions`
    : `${topic.sections.length} sections · ${topic.quiz.length} quiz questions${topic.minutes ? ` · ${topic.minutes} min` : ''}`);

  const bar = percent => `<div class="lf-bar" role="progressbar" aria-valuemin="0" aria-valuemax="100" aria-valuenow="${percent}"><span style="width:${percent}%"></span></div>`;

  function topicRow(subject, topic, index) {
    const done = isDone(topic.id);
    return `<li><button type="button" class="lf-topic ${done ? 'is-done' : ''}" data-lf="open-topic" data-subject="${esc(subject.id)}" data-topic="${esc(topic.id)}">
      <span class="lf-num">${index + 1}</span>
      <span class="lf-topic-text"><strong>${esc(topic.title)}</strong><small>${esc(topicMeta(topic))}</small></span>
      <span class="lf-status" aria-label="${done ? 'Completed' : 'Not completed'}">${done ? '✓' : '›'}</span>
    </button></li>`;
  }

  /* ---------- level picker ---------- */
  function pickerView() {
    const first = !currentLevel();
    return `<div class="lf">
      <section class="lf-hero"><div>
        <p class="lf-eyebrow">${first ? 'WELCOME TO ATLAS LEARN' : 'CHANGE LEVEL'}</p>
        <h1>${first ? 'Choose your level' : 'Which level do you study?'}</h1>
        <p class="lf-sub">Home will show only the subjects and topics for your level. You can change it any time in Settings.</p>
      </div></section>
      <div class="lf-level-grid">${C.levels.map(level => `
        <button type="button" class="lf-level ${level.id === store.levelId ? 'is-selected' : ''}" data-lf="pick-level" data-level="${esc(level.id)}">
          <span class="lf-level-icon">${level.icon}</span>
          <strong>${esc(level.label)}</strong>
          <small>${esc(level.grades[0])} – ${esc(level.grades[level.grades.length - 1])}</small>
          <em>${esc(level.blurb)}</em>
        </button>`).join('')}</div>
      ${first ? '' : '<p><button type="button" class="lf-btn lf-btn-ghost" data-lf="home">Cancel</button></p>'}
    </div>`;
  }

  /* ---------- home ---------- */
  function homeView() {
    const level = currentLevel();
    const subjects = subjectsFor(level.id);
    const topics = levelTopics();
    const done = topics.filter(item => isDone(item.topic.id)).length;
    const percent = topics.length ? Math.round((done * 100) / topics.length) : 0;
    const last = store.lastTopic ? findTopic(store.lastTopic) : null;
    const saved = store.bookmarks.map(findTopic).filter(Boolean);
    const name = (typeof state !== 'undefined' && state.profile && state.profile.signedIn && state.profile.name) ? state.profile.name : '';

    return `<div class="lf">
      <section class="lf-hero">
        <div>
          <p class="lf-eyebrow">${name ? `HELLO, ${esc(name.toUpperCase())}` : 'YOUR LEARNING SPACE'}</p>
          <h1>${level.icon} ${esc(level.label)}</h1>
          <p class="lf-sub">${esc(level.blurb)}</p>
        </div>
        <div class="lf-hero-actions">
          <label class="lf-grade"><span>Class / year</span>
            <select data-lf-select="grade" aria-label="Class or year">${level.grades.map(grade => `<option ${grade === store.grade ? 'selected' : ''}>${esc(grade)}</option>`).join('')}</select>
          </label>
          <button type="button" class="lf-btn lf-btn-ghost" data-lf="change-level">Change level</button>
        </div>
      </section>

      <section class="lf-progress">
        <div><strong>${done} of ${topics.length}</strong> topics completed</div>
        ${bar(percent)}
      </section>

      ${last ? `<button type="button" class="lf-continue" data-lf="open-topic" data-subject="${esc(last.subject.id)}" data-topic="${esc(last.topic.id)}">
        <span><small>CONTINUE LEARNING</small><strong>${esc(last.topic.title)}</strong><em>${esc(last.subject.name)}</em></span><span aria-hidden="true">→</span></button>` : ''}

      ${subjects.length ? subjects.map(subject => {
        const subjectDone = subject.topics.filter(topic => isDone(topic.id)).length;
        return `<section class="lf-subject">
          <header>
            <span class="lf-subject-icon" aria-hidden="true">${subject.icon}</span>
            <div><h2>${esc(subject.name)}</h2><p>${subjectDone} of ${subject.topics.length} topics done</p></div>
            <button type="button" class="lf-btn lf-btn-ghost lf-small" data-lf="open-subject" data-subject="${esc(subject.id)}">Table of contents</button>
          </header>
          <ol class="lf-topic-list">${subject.topics.map((topic, index) => topicRow(subject, topic, index)).join('')}</ol>
        </section>`;
      }).join('') : '<p class="lf-empty">No subjects for this level yet. More are coming soon.</p>'}

      ${saved.length ? `<section class="lf-subject"><header><span class="lf-subject-icon" aria-hidden="true">★</span><div><h2>Saved topics</h2><p>${saved.length} bookmarked</p></div></header>
        <ol class="lf-topic-list">${saved.map((item, index) => topicRow(item.subject, item.topic, index)).join('')}</ol></section>` : ''}

      <p class="lf-foot"><button type="button" class="lf-link" data-page="dashboard">Open my dashboard (streaks, goals and stats) →</button></p>
    </div>`;
  }

  /* ---------- subject table of contents ---------- */
  function subjectView() {
    const subject = subjectsFor(store.levelId).find(item => item.id === view.subject);
    if (!subject) { view = { name: 'home' }; return homeView(); }
    const level = currentLevel();
    const done = subject.topics.filter(topic => isDone(topic.id)).length;
    const percent = subject.topics.length ? Math.round((done * 100) / subject.topics.length) : 0;
    return `<div class="lf">
      <button type="button" class="lf-back" data-lf="home">← Back to Home</button>
      <section class="lf-hero"><div>
        <p class="lf-eyebrow">${esc(level.label.toUpperCase())} · TABLE OF CONTENTS</p>
        <h1>${subject.icon} ${esc(subject.name)}</h1>
        <p class="lf-sub">${esc(subject.description || '')}</p>
      </div></section>
      <section class="lf-progress"><div><strong>${done} of ${subject.topics.length}</strong> topics completed</div>${bar(percent)}</section>
      <ol class="lf-topic-list lf-toc">${subject.topics.map((topic, index) => topicRow(subject, topic, index)).join('')}</ol>
    </div>`;
  }

  /* ---------- lessons ---------- */
  function neighbours(subject, topic) {
    const index = subject.topics.findIndex(item => item.id === topic.id);
    return { prev: subject.topics[index - 1] || null, next: subject.topics[index + 1] || null };
  }

  function lessonActions(subject, topic) {
    const { prev, next } = neighbours(subject, topic);
    const done = isDone(topic.id);
    const bookmarked = store.bookmarks.includes(topic.id);
    return `<div class="lf-actions">
      <button type="button" class="lf-btn" data-lf="start-quiz" data-subject="${esc(subject.id)}" data-topic="${esc(topic.id)}">Take the quiz</button>
      <button type="button" class="lf-btn lf-btn-light" data-lf="toggle-complete" data-topic="${esc(topic.id)}">${done ? '✓ Completed (tap to undo)' : 'Mark as complete'}</button>
      <button type="button" class="lf-btn lf-btn-light" data-lf="toggle-bookmark" data-topic="${esc(topic.id)}">${bookmarked ? '★ Saved' : '☆ Save topic'}</button>
    </div>
    <div class="lf-pager">
      ${prev ? `<button type="button" class="lf-btn lf-btn-light" data-lf="open-topic" data-subject="${esc(subject.id)}" data-topic="${esc(prev.id)}">← ${esc(prev.title)}</button>` : '<span></span>'}
      ${next ? `<button type="button" class="lf-btn lf-btn-light" data-lf="open-topic" data-subject="${esc(subject.id)}" data-topic="${esc(next.id)}">${esc(next.title)} →</button>` : '<span></span>'}
    </div>`;
  }

  function lessonView(subject, topic) {
    const sections = topic.sections.map((section, index) => `
      <article class="lf-card lf-section" id="lf-sec-${index}">
        <h2>${index + 1}. ${esc(section.heading)}</h2>
        ${(section.body || []).map(paragraph => `<p>${rich(paragraph)}</p>`).join('')}
        ${section.example ? `<div class="lf-example"><strong>Example</strong><p>${rich(section.example)}</p></div>` : ''}
        ${(section.terms || []).length ? `<dl class="lf-terms">${section.terms.map(item => `<div><dt>${esc(item.term)}</dt><dd>${esc(item.meaning)}</dd></div>`).join('')}</dl>` : ''}
        ${section.check ? `<div class="lf-check" data-check="${index}">
          <p class="lf-check-title">Check your understanding</p>
          <p>${esc(section.check.q)}</p>
          <div class="lf-options">${section.check.options.map((option, optionIndex) =>
            `<button type="button" class="lf-option" data-lf="check" data-section="${index}" data-option="${optionIndex}">${esc(option)}</button>`).join('')}</div>
          <p class="lf-feedback" hidden></p>
        </div>` : ''}
      </article>`).join('');

    return `<div class="lf-sky">
      <button type="button" class="lf-back" data-lf="home">← Back to Home</button>
      <header class="lf-lesson-head">
        <p class="lf-eyebrow">${esc(subject.name.toUpperCase())} · TOPIC ${subject.topics.findIndex(item => item.id === topic.id) + 1}</p>
        <h1>${esc(topic.title)}</h1>
        <p class="lf-sub">${esc(topicMeta(topic))}</p>
      </header>
      <div class="lf-lesson">
        <nav class="lf-lesson-toc" aria-label="In this topic">
          <p>In this topic</p>
          ${topic.sections.map((section, index) => `<button type="button" data-lf="jump" data-target="lf-sec-${index}">${index + 1}. ${esc(section.heading)}</button>`).join('')}
          <button type="button" data-lf="jump" data-target="lf-summary">Summary</button>
          <button type="button" data-lf="jump" data-target="lf-end">Quiz</button>
        </nav>
        <div class="lf-lesson-body">
          ${sections}
          <article class="lf-card" id="lf-summary">
            <h2>Summary</h2>
            <ul>${topic.summary.map(point => `<li>${rich(point)}</li>`).join('')}</ul>
            ${(topic.tips || []).length ? `<div class="lf-example"><strong>Exam tips</strong><ul>${topic.tips.map(tip => `<li>${rich(tip)}</li>`).join('')}</ul></div>` : ''}
          </article>
          <article class="lf-card" id="lf-end">
            <h2>Ready to test yourself?</h2>
            <p>Answer ${topic.quiz.length} questions to finish this topic. You need ${Math.ceil(topic.quiz.length * PASS_MARK)} correct to pass.</p>
            ${lessonActions(subject, topic)}
          </article>
        </div>
      </div>
    </div>`;
  }

  /* Pre-Primary: one big picture card at a time */
  function littleView(subject, topic) {
    const step = Math.min(Math.max(view.step || 0, 0), topic.cards.length - 1);
    const card = topic.cards[step];
    const last = step === topic.cards.length - 1;
    return `<div class="lf-sky lf-little">
      <button type="button" class="lf-back" data-lf="home">← Back to Home</button>
      <p class="lf-eyebrow">${esc(subject.name.toUpperCase())} · ${esc(topic.title.toUpperCase())}</p>
      <article class="lf-card lf-bigcard">
        <div class="lf-big" aria-hidden="true">${card.emoji}</div>
        <h1 class="lf-word">${esc(card.word)}</h1>
        <p class="lf-say">${esc(card.say)}</p>
      </article>
      <div class="lf-dots" aria-hidden="true">${topic.cards.map((item, index) => `<span class="${index === step ? 'on' : ''}"></span>`).join('')}</div>
      <div class="lf-little-nav">
        <button type="button" class="lf-btn lf-btn-light lf-xl" data-lf="step" data-dir="-1" ${step === 0 ? 'disabled' : ''}>← Back</button>
        ${last
          ? `<button type="button" class="lf-btn lf-btn-fun lf-xl" data-lf="start-quiz" data-subject="${esc(subject.id)}" data-topic="${esc(topic.id)}">Play! ⭐</button>`
          : '<button type="button" class="lf-btn lf-xl" data-lf="step" data-dir="1">Next →</button>'}
      </div>
    </div>`;
  }

  function topicView() {
    const found = findTopic(view.topic);
    if (!found) { view = { name: 'home' }; return homeView(); }
    return found.topic.kind === 'little' ? littleView(found.subject, found.topic) : lessonView(found.subject, found.topic);
  }

  /* ---------- quiz ---------- */
  const questionsOf = topic => topic.quiz.map(item => ({
    text: item.ask || item.q,
    options: item.opts || item.options,
    answer: item.answer,
    explain: item.explain || '',
  }));

  function quizView() {
    const found = findTopic(view.topic);
    if (!found) { view = { name: 'home' }; return homeView(); }
    const { subject, topic } = found;
    const little = topic.kind === 'little';
    const questions = questionsOf(topic);
    const next = neighbours(subject, topic).next;

    if (view.finished) {
      const percent = Math.round((view.score * 100) / questions.length);
      const passed = little || percent >= PASS_MARK * 100;
      const stars = percent >= 100 ? '⭐⭐⭐' : percent >= 60 ? '⭐⭐' : '⭐';
      return `<div class="lf-sky ${little ? 'lf-little' : ''}">
        <article class="lf-card lf-result">
          <div class="lf-big" aria-hidden="true">${passed ? '🎉' : '💪'}</div>
          <h1>${passed ? 'Well done!' : 'Nice try!'}</h1>
          <p class="lf-score">${view.score} of ${questions.length} correct${little ? ` ${stars}` : ` (${percent}%)`}</p>
          <p>${passed ? 'This topic is now marked as complete.' : `You need ${Math.ceil(questions.length * PASS_MARK)} correct to pass. Read the lesson again and retry.`}</p>
          <div class="lf-actions">
            <button type="button" class="lf-btn" data-lf="start-quiz" data-subject="${esc(subject.id)}" data-topic="${esc(topic.id)}">Try again</button>
            <button type="button" class="lf-btn lf-btn-light" data-lf="open-topic" data-subject="${esc(subject.id)}" data-topic="${esc(topic.id)}">${little ? 'See the pictures' : 'Read the lesson'}</button>
            ${next ? `<button type="button" class="lf-btn lf-btn-light" data-lf="open-topic" data-subject="${esc(subject.id)}" data-topic="${esc(next.id)}">Next topic →</button>` : ''}
            <button type="button" class="lf-btn lf-btn-light" data-lf="home">Home</button>
          </div>
        </article>
      </div>`;
    }

    const question = questions[view.i];
    const picked = view.picked;
    const answered = picked !== null && picked !== undefined;
    return `<div class="lf-sky ${little ? 'lf-little' : ''}">
      <button type="button" class="lf-back" data-lf="open-topic" data-subject="${esc(subject.id)}" data-topic="${esc(topic.id)}">← Back to ${little ? 'the pictures' : 'the lesson'}</button>
      <p class="lf-eyebrow">${esc(topic.title.toUpperCase())} · QUESTION ${view.i + 1} OF ${questions.length}</p>
      ${bar(Math.round((view.i * 100) / questions.length))}
      <article class="lf-card lf-question">
        <h2>${esc(question.text)}</h2>
        <div class="lf-options ${little ? 'lf-options-big' : ''}">${question.options.map((option, index) => {
          let state = '';
          if (answered) state = index === question.answer ? 'correct' : (index === picked ? 'wrong' : '');
          return `<button type="button" class="lf-option ${state}" data-lf="answer" data-option="${index}" ${answered ? 'disabled' : ''}>${esc(option)}</button>`;
        }).join('')}</div>
        ${answered ? `<p class="lf-feedback ${picked === question.answer ? 'good' : 'bad'}">${picked === question.answer
          ? (little ? 'Great job! 🌟' : 'Correct!')
          : (little ? 'Oops! Try the next one 💪' : 'Not quite.')} ${esc(little ? '' : question.explain)}</p>
          <button type="button" class="lf-btn ${little ? 'lf-xl' : ''}" data-lf="quiz-next">${view.i === questions.length - 1 ? 'See my result' : 'Next question →'}</button>` : ''}
      </article>
    </div>`;
  }

  /* ---------- the Home page used by app.js ---------- */
  function homePage() {
    if (!currentLevel() || view.name === 'picker') return pickerView();
    if (view.name === 'subject') return subjectView();
    if (view.name === 'topic') return topicView();
    if (view.name === 'quiz') return quizView();
    return homeView();
  }

  /* ---------- Settings: learning level card ---------- */
  function fillSettings(card) {
    const level = currentLevel();
    card.innerHTML = `
      <h2>Learning level</h2>
      <p class="lf-note">Home shows only the subjects and topics for the level you choose here.</p>
      <label class="lf-field"><span>Education level</span>
        <select data-lf-select="level" aria-label="Education level">
          ${level ? '' : '<option value="" selected disabled>Choose a level…</option>'}
          ${C.levels.map(item => `<option value="${esc(item.id)}" ${item.id === store.levelId ? 'selected' : ''}>${esc(item.label)}</option>`).join('')}
        </select>
      </label>
      <label class="lf-field"><span>Class / year</span>
        <select data-lf-select="grade" aria-label="Class or year" ${level ? '' : 'disabled'}>
          ${level ? level.grades.map(grade => `<option ${grade === store.grade ? 'selected' : ''}>${esc(grade)}</option>`).join('') : '<option>Choose a level first</option>'}
        </select>
      </label>
      <button type="button" class="lf-btn" data-lf="go-home">See my subjects on Home →</button>`;
  }

  function mountSettings() {
    const layout = document.querySelector('.settings-layout');
    if (!layout || document.getElementById('lf-settings')) return;
    const card = document.createElement('section');
    card.className = 'settings-card lf-settings';
    card.id = 'lf-settings';
    layout.prepend(card);
    fillSettings(card);
  }

  function afterRender(page) {
    if (page === 'settings') mountSettings();
  }

  /* ---------- clicks ---------- */
  function openTopic(subjectId, topicId) {
    view = { name: 'topic', subject: subjectId, topic: topicId, step: 0 };
    store.lastTopic = topicId;
    save();
  }

  function finishQuiz(found) {
    const { topic } = found;
    const total = topic.quiz.length;
    const percent = Math.round((view.score * 100) / total);
    const passed = topic.kind === 'little' || percent >= PASS_MARK * 100;
    const previous = store.done[topic.id];
    if (passed) {
      store.done[topic.id] = { at: Date.now(), score: Math.max(percent, previous && previous.score ? previous.score : 0) };
      save();
    }
    view = { ...view, finished: true };
  }

  document.addEventListener('click', event => {
    const el = event.target.closest('[data-lf]');
    if (!el || el.disabled) return;
    const action = el.dataset.lf;

    if (action === 'check') {
      const found = findTopic(view.topic);
      const section = found && found.topic.sections && found.topic.sections[Number(el.dataset.section)];
      if (!section || !section.check) return;
      const wrap = el.closest('.lf-check');
      const feedback = wrap.querySelector('.lf-feedback');
      const correct = Number(el.dataset.option) === section.check.answer;
      feedback.hidden = false;
      feedback.className = `lf-feedback ${correct ? 'good' : 'bad'}`;
      feedback.textContent = correct ? `Correct! ${section.check.explain}` : 'Not quite. Re-read the section and try again.';
      wrap.querySelectorAll('.lf-option').forEach(button => button.classList.remove('wrong'));
      if (correct) {
        el.classList.add('correct');
        wrap.querySelectorAll('.lf-option').forEach(button => { button.disabled = true; });
      } else {
        el.classList.add('wrong');
      }
      return;
    }

    if (action === 'jump') {
      const target = document.getElementById(el.dataset.target);
      if (target) target.scrollIntoView({ behavior: 'smooth', block: 'start' });
      return;
    }

    if (action === 'go-home') {
      if (typeof navigate === 'function') navigate('home');
      return;
    }

    if (action === 'pick-level') {
      if (setLevel(el.dataset.level)) { toast(`Level set to ${currentLevel().label}`); rerender(true); }
    } else if (action === 'change-level') {
      view = { name: 'picker' }; rerender(true);
    } else if (action === 'home') {
      view = { name: 'home' }; rerender(true);
    } else if (action === 'open-subject') {
      view = { name: 'subject', subject: el.dataset.subject }; rerender(true);
    } else if (action === 'open-topic') {
      openTopic(el.dataset.subject, el.dataset.topic); rerender(true);
    } else if (action === 'step') {
      view = { ...view, step: (view.step || 0) + Number(el.dataset.dir) }; rerender(false);
    } else if (action === 'start-quiz') {
      view = { name: 'quiz', subject: el.dataset.subject, topic: el.dataset.topic, i: 0, score: 0, picked: null, finished: false };
      rerender(true);
    } else if (action === 'answer') {
      const found = findTopic(view.topic);
      if (!found || (view.picked !== null && view.picked !== undefined)) return;
      const question = questionsOf(found.topic)[view.i];
      const choice = Number(el.dataset.option);
      view = { ...view, picked: choice, score: view.score + (choice === question.answer ? 1 : 0) };
      rerender(false);
    } else if (action === 'quiz-next') {
      const found = findTopic(view.topic);
      if (!found) return;
      if (view.i >= found.topic.quiz.length - 1) finishQuiz(found);
      else view = { ...view, i: view.i + 1, picked: null };
      rerender(true);
    } else if (action === 'toggle-complete') {
      const id = el.dataset.topic;
      if (store.done[id]) delete store.done[id]; else store.done[id] = { at: Date.now(), score: null };
      save(); rerender(false);
    } else if (action === 'toggle-bookmark') {
      const id = el.dataset.topic;
      store.bookmarks = store.bookmarks.includes(id) ? store.bookmarks.filter(item => item !== id) : [...store.bookmarks, id];
      save(); rerender(false);
    }
  });

  document.addEventListener('change', event => {
    const el = event.target.closest('[data-lf-select]');
    if (!el) return;
    const onSettings = typeof activePage !== 'undefined' && activePage === 'settings';
    if (el.dataset.lfSelect === 'level') {
      if (setLevel(el.value)) toast(`Level set to ${currentLevel().label}`);
    } else if (el.dataset.lfSelect === 'grade') {
      const level = currentLevel();
      if (level && level.grades.includes(el.value)) { store.grade = el.value; save(); }
    }
    if (onSettings) {
      const card = document.getElementById('lf-settings');
      if (card) fillSettings(card);
    } else {
      rerender(false);
    }
  });

  window.AtlasLearnFlow = { homePage, afterRender };
}());
