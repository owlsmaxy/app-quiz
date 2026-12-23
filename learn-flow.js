/* Atlas Learn: learning flow (Phase 1b)
 *
 * Settings > Education preferences (Learning category)
 *   -> Home shows ALL subjects and topics under that category
 *   -> topic page with table of contents, check questions and a quiz.
 *
 * Subjects and topics come from the app's own catalogue (AtlasCurriculum).
 * Topics that have full notes in learn-content.js are marked "Notes ready".
 * Progress and bookmarks are saved in this browser (localStorage).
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
  const norm = value => String(value || '').normalize('NFD').replace(/[\u0300-\u036f]/g, '')
    .trim().toLowerCase().replace(/[^a-z0-9]+/g, ' ');

  /* ---------- saved data (progress and bookmarks only) ---------- */
  const blank = () => ({ done: {}, bookmarks: [], lastTopic: '' });

  function load() {
    try {
      const raw = JSON.parse(localStorage.getItem(KEY));
      if (raw && typeof raw === 'object') {
        return {
          done: raw.done && typeof raw.done === 'object' ? raw.done : {},
          bookmarks: Array.isArray(raw.bookmarks) ? raw.bookmarks : [],
          lastTopic: typeof raw.lastTopic === 'string' ? raw.lastTopic : '',
        };
      }
    } catch (error) { /* ignore broken saved data */ }
    return blank();
  }

  function save() {
    try { localStorage.setItem(KEY, JSON.stringify(store)); } catch (error) { /* storage may be blocked */ }
  }

  let store = load();
  let view = { name: 'home' };
  const isDone = id => Boolean(store.done[id]);

  /* ---------- the chosen category (Settings > Education preferences) ---------- */
  function preferences() {
    try { return (typeof state !== 'undefined' && state.profile && state.profile.education) || {}; } catch (error) { return {}; }
  }

  function currentCategory() {
    const AC = window.AtlasCurriculum;
    if (!AC) return null;
    const prefs = preferences();
    return AC.getCategory(prefs.categoryId) || AC.categoryForEducation(prefs) || null;
  }

  function gradeLabel() {
    try {
      const grade = window.AtlasEducation.getById(window.AtlasEducation.grades, preferences().gradeId);
      return grade ? grade.name : '';
    } catch (error) { return ''; }
  }

  /* ---------- subjects and topics for a category ---------- */
  const cache = new Map();

  function subjectsFor(category) {
    if (cache.has(category.id)) return cache.get(category.id);

    let catalogue = [];
    try { catalogue = window.AtlasCurriculum.getSubjects(category.id) || []; } catch (error) { catalogue = []; }

    const subjects = catalogue.map(subject => ({
      id: subject.id,
      name: subject.name,
      icon: subject.icon || '📘',
      description: subject.description || '',
      hierarchy: subject.hierarchy || null,
      topics: (subject.topics || []).map(topic => ({
        id: topic.id,
        title: topic.name,
        description: topic.description || '',
        gradeIds: topic.gradeIds || (topic.gradeId ? [topic.gradeId] : []),
        ready: Boolean(window.AtlasTextbook?.hasFullLesson(topic.id)),
        fullLesson: Boolean(window.AtlasTextbook?.hasFullLesson(topic.id)),
        draftNotVerified: subject.hierarchy?.programme === 'Software Engineering',
      })),
    }));

    // Attach full lessons (learn-content.js) for this category.
    const level = C.levels.find(item => item.categoryId === category.id);
    const lessons = level ? (C.subjects[level.id] || []) : [];
    lessons.forEach(lesson => {
      let subject = subjects.find(item => norm(item.name) === norm(lesson.name));
      if (!subject) {
        subject = { id: lesson.id, name: lesson.name, icon: lesson.icon, description: lesson.description || '', topics: [] };
        subjects.push(subject);
      }
      const ready = lesson.topics.map(topic => ({ ...topic, ready: true }));
      const readyNames = new Set(ready.map(topic => norm(topic.title)));
      subject.topics = [...ready, ...subject.topics.filter(topic => !readyNames.has(norm(topic.title)))];
    });

    // Subjects that have full notes come first.
    const hasReady = subject => subject.topics.some(topic => topic.ready);
    subjects.sort((a, b) => Number(hasReady(b)) - Number(hasReady(a)));

    cache.set(category.id, subjects);
    return subjects;
  }

  const allTopics = category => subjectsFor(category).flatMap(subject => subject.topics.map(topic => ({ subject, topic })));

  function findTopic(topicId) {
    const category = currentCategory();
    return category ? (allTopics(category).find(item => item.topic.id === topicId) || null) : null;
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

  /* ---------- small pieces of markup ---------- */
  const topicMeta = topic => {
    if (!topic.ready && topic.draftNotVerified) return 'Coming soon';
    if (!topic.ready) return topic.description || 'Notes coming soon';
    if (topic.fullLesson) {
      const lesson = window.AtlasTextbook.get(topic.id);
      return `${lesson.sections.length} sections · full lesson`;
    }
    return topic.kind === 'little'
      ? `${topic.cards.length} pictures · ${topic.quiz.length} questions`
      : `${topic.sections.length} sections · ${topic.quiz.length} quiz questions${topic.minutes ? ` · ${topic.minutes} min` : ''}`;
  };

  const bar = percent => `<div class="lf-bar" role="progressbar" aria-valuemin="0" aria-valuemax="100" aria-valuenow="${percent}"><span style="width:${percent}%"></span></div>`;

  function topicRow(subject, topic, index) {
    const textbookPercent = topic.fullLesson ? window.AtlasTextbook.getProgress(topic.id).percent : null;
    const done = isDone(topic.id) || textbookPercent === 100;
    const bookmarked = store.bookmarks.includes(topic.id) || (topic.fullLesson && window.AtlasTextbook.isBookmarked(topic.id));
    return `<li data-lf-row="${esc(norm(topic.title))}"><button type="button" class="lf-topic ${done ? 'is-done' : ''} ${topic.ready ? '' : 'is-outline'}" data-lf="open-topic" data-subject="${esc(subject.id)}" data-topic="${esc(topic.id)}">
      <span class="lf-num">${index + 1}</span>
      <span class="lf-topic-text"><strong>${esc(topic.title)}</strong><small>${esc(topicMeta(topic))}${topic.fullLesson ? ` · ${textbookPercent}% read` : ''}</small></span>
      ${topic.ready ? '<span class="lf-tag">Notes ready</span>' : ''}
      ${topic.draftNotVerified ? '<span class="lf-tag lf-draft">Draft - not verified</span>' : ''}
      ${bookmarked ? '<span class="lf-tag" aria-label="Bookmarked">★ Saved</span>' : ''}
      <span class="lf-status" aria-label="${done ? 'Completed' : 'Open topic'}">${done ? '✓' : '›'}</span>
    </button></li>`;
  }

  /* ---------- home ---------- */
  function chooseCategoryView() {
    return `<div class="lf">
      <section class="lf-hero"><div>
        <p class="lf-eyebrow">WELCOME TO ATLAS LEARN</p>
        <h1>Choose your learning category</h1>
        <p class="lf-sub">Open Settings, pick your category under Education preferences (Pre-Primary, Primary, Secondary, University and more) and save. Then come back here to see all your subjects and topics.</p>
      </div></section>
      <p><button type="button" class="lf-btn" data-lf="go-settings">Open Education preferences →</button></p>
      <p class="lf-foot"><button type="button" class="lf-link" data-page="dashboard">Open my dashboard instead →</button></p>
    </div>`;
  }

  function homeView(category) {
    const subjects = subjectsFor(category);
    const topics = allTopics(category);
    const ready = topics.filter(item => item.topic.ready);
    const done = ready.filter(item => isTopicDone(item.topic)).length;
    const percent = ready.length ? Math.round((done * 100) / ready.length) : 0;
    const last = store.lastTopic ? findTopic(store.lastTopic) : null;
    const bookmarkedIds = new Set([
      ...store.bookmarks,
      ...ready.filter(item => item.topic.fullLesson && window.AtlasTextbook.isBookmarked(item.topic.id)).map(item => item.topic.id),
    ]);
    const saved = [...bookmarkedIds].map(findTopic).filter(Boolean);
    const grade = gradeLabel();
    const name = (typeof state !== 'undefined' && state.profile && state.profile.signedIn && state.profile.name) ? state.profile.name : '';
    const openAll = subjects.length <= 9;

    return `<div class="lf">
      <section class="lf-hero">
        <div>
          <p class="lf-eyebrow">${name ? `HELLO, ${esc(name.toUpperCase())}` : 'YOUR LEARNING SPACE'}</p>
          <h1>${esc(category.icon || '🎓')} ${esc(category.name)}</h1>
          <p class="lf-sub">${subjects.length} subjects · ${topics.length} topics${grade ? ` · ${esc(grade)}` : ''}</p>
        </div>
        <div class="lf-hero-actions">
          <button type="button" class="lf-btn lf-btn-ghost" data-lf="go-settings">Change category</button>
        </div>
      </section>

      ${ready.length ? `<section class="lf-progress">
        <div><strong>${done} of ${ready.length}</strong> lessons with full notes completed</div>
        ${bar(percent)}
      </section>` : ''}

      ${last ? `<button type="button" class="lf-continue" data-lf="open-topic" data-subject="${esc(last.subject.id)}" data-topic="${esc(last.topic.id)}">
        <span><small>CONTINUE LEARNING</small><strong>${esc(last.topic.title)}</strong><em>${esc(last.subject.name)}</em></span><span aria-hidden="true">→</span></button>` : ''}

      ${subjects.length > 6 ? `<label class="lf-search"><span class="lf-sr">Search subjects and topics</span>
        <input type="search" placeholder="Search subjects and topics…" data-lf-filter autocomplete="off"></label>` : ''}

      ${subjects.length ? subjects.map(subject => {
        const readyCount = subject.topics.filter(topic => topic.ready).length;
        const searchText = norm([subject.name, ...subject.topics.map(topic => topic.title)].join(' '));
        return `<details class="lf-subject" data-lf-subject="${esc(norm(subject.name))}" data-lf-search="${esc(searchText)}" ${(openAll || readyCount) ? 'open' : ''}>
          <summary>
            <span class="lf-subject-icon" aria-hidden="true">${esc(subject.icon)}</span>
            <span class="lf-subject-title"><h2>${esc(subject.name)}</h2><p>${subject.topics.length} topics${readyCount ? ` · ${readyCount} with full notes` : ''}</p></span>
            <span class="lf-chevron" aria-hidden="true">⌄</span>
          </summary>
          <ol class="lf-topic-list">${subject.topics.map((topic, index) => topicRow(subject, topic, index)).join('')}</ol>
        </details>`;
      }).join('') : `<p class="lf-empty">No subjects are available for ${esc(category.name)} yet. More are coming soon.</p>`}

      <p class="lf-empty" data-lf-nomatch hidden>No subjects or topics match your search.</p>

      ${saved.length ? `<section class="lf-subject lf-saved"><h2>★ Saved topics</h2>
        <ol class="lf-topic-list">${saved.map((item, index) => topicRow(item.subject, item.topic, index)).join('')}</ol></section>` : ''}

      <p class="lf-foot"><button type="button" class="lf-link" data-page="dashboard">Open my dashboard (streaks, goals and stats) →</button></p>
    </div>`;
  }

  /* ---------- lessons ---------- */
  function neighbours(subject, topic) {
    const index = subject.topics.findIndex(item => item.id === topic.id);
    return { prev: subject.topics[index - 1] || null, next: subject.topics[index + 1] || null };
  }

  function isTopicDone(topic) {
    return isDone(topic.id) || (topic.fullLesson && window.AtlasTextbook.getProgress(topic.id).percent === 100);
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

  /* A topic from the catalogue that does not have full notes yet */
  function outlineView(subject, topic) {
    const { prev, next } = neighbours(subject, topic);
    let grades = [];
    try {
      grades = (topic.gradeIds || []).map(id => window.AtlasEducation.getById(window.AtlasEducation.grades, id)).filter(Boolean).map(item => item.name);
    } catch (error) { grades = []; }
    return `<div class="lf-sky">
      <button type="button" class="lf-back" data-lf="home">← Back to Home</button>
      <header class="lf-lesson-head">
        <p class="lf-eyebrow">${esc(subject.name.toUpperCase())} · TOPIC ${subject.topics.findIndex(item => item.id === topic.id) + 1}</p>
        <h1>${esc(topic.title)}</h1>
        ${grades.length ? `<p class="lf-sub">${esc(grades.join(' · '))}</p>` : ''}
      </header>
      <article class="lf-card lf-outline">
        <h2>About this topic</h2>
        <p>${esc(topic.description || 'This topic is part of your learning category.')}</p>
        <div class="lf-example"><strong>Notes coming soon</strong>
          <p>The full notes and quiz for this topic are still being written. Topics marked <em>Notes ready</em> on Home already have complete lessons you can read and be quizzed on.</p></div>
        <div class="lf-actions">
          <button type="button" class="lf-btn" data-lf="home">Back to my subjects</button>
          <button type="button" class="lf-btn lf-btn-light" data-page="explore">Try a quiz instead</button>
        </div>
        <div class="lf-pager">
          ${prev ? `<button type="button" class="lf-btn lf-btn-light" data-lf="open-topic" data-subject="${esc(subject.id)}" data-topic="${esc(prev.id)}">← ${esc(prev.title)}</button>` : '<span></span>'}
          ${next ? `<button type="button" class="lf-btn lf-btn-light" data-lf="open-topic" data-subject="${esc(subject.id)}" data-topic="${esc(next.id)}">${esc(next.title)} →</button>` : '<span></span>'}
        </div>
      </article>
    </div>`;
  }

  function topicView(category) {
    const found = findTopic(view.topic);
    if (!found) { view = { name: 'home' }; return homeView(category); }
    if (!found.topic.ready) return outlineView(found.subject, found.topic);
    if (found.topic.fullLesson) {
      return window.AtlasTextbook.render(
        { id: found.subject.id, name: found.subject.name },
        { id: found.topic.id, name: found.topic.title, course: { subtopics: found.subject.topics.map(item => ({ id: item.id, name: item.title })) } },
        { backAttr: 'data-lf-back-home', navAttr: 'data-lf-topic-nav', practiceAttr: 'data-practice-topic', ask: false, bookmarked: window.AtlasTextbook.isBookmarked(found.topic.id) }
      );
    }
    return found.topic.kind === 'little' ? littleView(found.subject, found.topic) : lessonView(found.subject, found.topic);
  }

  /* ---------- quiz ---------- */
  const questionsOf = topic => topic.quiz.map(item => ({
    text: item.ask || item.q,
    options: item.opts || item.options,
    answer: item.answer,
    explain: item.explain || '',
  }));

  function quizView(category) {
    const found = findTopic(view.topic);
    if (!found || !found.topic.ready) { view = { name: 'home' }; return homeView(category); }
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
    const category = currentCategory();
    if (!category) return chooseCategoryView();
    if (view.name === 'topic') return topicView(category);
    if (view.name === 'quiz') return quizView(category);
    return homeView(category);
  }

  /* ---------- clicks ---------- */
  function openTopic(subjectId, topicId) {
    view = { name: 'topic', subject: subjectId, topic: topicId, step: 0 };
    const found = findTopic(topicId);
    if (found && found.topic.ready) { store.lastTopic = topicId; save(); }
  }

  function finishQuiz(found) {
    const { topic } = found;
    const percent = Math.round((view.score * 100) / topic.quiz.length);
    const passed = topic.kind === 'little' || percent >= PASS_MARK * 100;
    const previous = store.done[topic.id];
    if (passed) {
      store.done[topic.id] = { at: Date.now(), score: Math.max(percent, previous && previous.score ? previous.score : 0) };
      save();
    }
    view = { ...view, finished: true };
  }

  document.addEventListener('click', event => {
    const back = event.target.closest('[data-lf-back-home]');
    if (back) { view = { name: 'home' }; rerender(true); return; }
    const textbookNav = event.target.closest('[data-lf-topic-nav]');
    if (textbookNav) {
      const found = findTopic(textbookNav.dataset.lfTopicNav);
      if (found) { openTopic(found.subject.id, found.topic.id); rerender(true); }
      return;
    }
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

    if (action === 'go-settings') {
      if (typeof navigate === 'function') navigate('settings');
      return;
    }

    if (action === 'home') {
      view = { name: 'home' }; rerender(true);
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

  /* Search box on Home (filters without re-drawing the page) */
  document.addEventListener('input', event => {
    const input = event.target.closest('[data-lf-filter]');
    if (!input) return;
    const query = norm(input.value);
    let shown = 0;
    document.querySelectorAll('.lf-subject[data-lf-subject]').forEach(subject => {
      const nameMatch = !query || subject.dataset.lfSubject.includes(query);
      const rows = [...subject.querySelectorAll('[data-lf-row]')];
      let anyRow = false;
      rows.forEach(row => {
        const match = !query || nameMatch || row.dataset.lfRow.includes(query);
        row.hidden = !match;
        if (match) anyRow = true;
      });
      const visible = !query || nameMatch || anyRow;
      subject.hidden = !visible;
      if (query && visible) subject.open = true;
      if (visible) shown += 1;
    });
    const none = document.querySelector('[data-lf-nomatch]');
    if (none) none.hidden = shown > 0;
  });

  window.AtlasLearnFlow = { homePage };
}());
