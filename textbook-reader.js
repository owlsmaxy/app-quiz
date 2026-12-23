(() => {
  const STORAGE_KEY = 'atlas-textbook-progress-v1';
  const registry = {};
  let progress = {};
  try { progress = JSON.parse(localStorage.getItem(STORAGE_KEY) || '{}') || {}; } catch { progress = {}; }

  const save = () => { try { localStorage.setItem(STORAGE_KEY, JSON.stringify(progress)); } catch { /* storage unavailable */ } };
  const esc = value => String(value ?? '').replace(/[&<>"']/g, ch => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[ch]));
  const entry = topicId => progress[topicId] || (progress[topicId] = { done: {}, checks: {} });
  const secDomId = (topicId, secId) => `tb-${topicId}-${secId}`;

  function register(topicId, content) { registry[topicId] = content; }
  function registerMany(map) { Object.entries(map).forEach(([id, content]) => register(id, content)); }
  function get(topicId) { return registry[topicId] || null; }
  function hasFullLesson(topicId) { return Boolean(registry[topicId]); }
  function getRegisteredTopicIds() { return Object.keys(registry); }
  function getProgress(topicId) {
    const content = registry[topicId];
    if (!content) return { count: 0, total: 0, percent: 0 };
    return progressSummary(topicId, content.sections.map(section => section.id));
  }
  function isBookmarked(topicId) {
    return Boolean(window.SubjectCatalogue?.isBookmarked?.(topicId, 'topic'));
  }

  function fallbackContent(topic, materials) {
    const lessons = topic.lessons || [];
    const questions = (topic.practiceQuestions || []).map(q => ({
      q: q.prompt,
      options: q.options,
      answer: Math.max(0, q.options.indexOf(q.answer)),
      why: q.explanation
    }));
    const sections = lessons.length
      ? lessons.map((lesson, index) => ({
        id: `s${index + 1}`,
        title: lesson.title,
        body: [lesson.content],
        terms: index === 0 ? (materials?.definitions || []) : [],
        checks: index === 0 ? questions : []
      }))
      : [{ id: 's1', title: topic.name, body: [topic.description || ''], terms: materials?.definitions || [], checks: questions }];
    return {
      intro: topic.description || '',
      objectives: materials?.objectives || [],
      sections,
      summary: [],
      draft: true
    };
  }

  function progressSummary(topicId, sectionIds) {
    const done = entry(topicId).done;
    const count = sectionIds.filter(id => done[id]).length;
    return { count, total: sectionIds.length, percent: sectionIds.length ? Math.round(count / sectionIds.length * 100) : 0 };
  }

  function topicProgressPercent(topicId) {
    const content = registry[topicId];
    if (!content) return null;
    return progressSummary(topicId, content.sections.map(section => section.id)).percent;
  }

  function checkMarkup(topicId, section, check, index) {
    const key = `${section.id}:${index}`;
    const saved = entry(topicId).checks[key];
    const name = `tbq-${topicId}-${key}`;
    const feedback = saved
      ? `<p class="tb-feedback ${saved.ok ? 'is-correct' : 'is-wrong'}" role="status">${saved.ok ? '✓ Correct. ' : 'Not quite. '}${esc(check.why || '')}</p>`
      : '<p class="tb-feedback" role="status" hidden></p>';
    return `<div class="tb-check" data-tb-check data-topic="${esc(topicId)}" data-key="${esc(key)}" data-answer="${check.answer}" data-why="${esc(check.why || '')}">
      <p class="tb-check-q"><span class="tb-label">CHECK YOUR UNDERSTANDING</span>${esc(check.q)}</p>
      ${check.options.map((option, optionIndex) => `<label class="tb-option"><input type="radio" name="${esc(name)}" value="${optionIndex}" ${saved?.pick === optionIndex ? 'checked' : ''}><span>${esc(option)}</span></label>`).join('')}
      <button type="button" class="tb-button" data-tb-check-btn>Check answer</button>${feedback}
    </div>`;
  }

  function exampleMarkup(example) {
    if (!example) return '';
    return `<aside class="tb-example"><span class="tb-label">WORKED EXAMPLE</span><h4>${esc(example.title)}</h4>
      <p>${esc(example.problem)}</p>
      ${example.code ? `<pre class="tb-code"><code>${esc(example.code)}</code></pre>` : ''}
      ${example.steps?.length ? `<ol class="tb-steps">${example.steps.map(step => `<li>${esc(step)}</li>`).join('')}</ol>` : ''}
    </aside>`;
  }

  function termsMarkup(terms) {
    if (!terms?.length) return '';
    return `<aside class="tb-terms"><span class="tb-label">KEY TERMS</span><dl>${terms.map(item => `<div><dt>${esc(item.term)}</dt><dd>${esc(item.meaning)}</dd></div>`).join('')}</dl></aside>`;
  }

  function render(subject, topic, context = {}) {
    const data = get(topic.id) || fallbackContent(topic, context.materials);
    const p = entry(topic.id);
    const sectionIds = data.sections.map(section => section.id);
    const summary = progressSummary(topic.id, sectionIds);
    const bookmarked = Boolean(context.bookmarked);
    const o = Object.assign({ backAttr: 'data-tb-back', navAttr: '', practiceAttr: 'data-practice-topic', ask: true }, context);
    const course = topic.course;
    const siblings = course?.subtopics || [];
    const position = siblings.findIndex(item => item.id === topic.id);
    const previous = position > 0 ? siblings[position - 1] : null;
    const next = position >= 0 && position < siblings.length - 1 ? siblings[position + 1] : null;
    const navLink = (item, label) => item
      ? `<button type="button" class="tb-nav-card" ${o.navAttr ? `${o.navAttr}="${esc(item.id)}"` : `data-open-topic="${esc(item.id)}" data-subject-id="${esc(subject.id)}"`}><small>${label}</small><strong>${esc(item.name)}</strong></button>`
      : '<span></span>';
    const practiceButton = label => o.practiceAttr
      ? `<button type="button" class="tb-button${label.block ? ' tb-button-block' : ''}" ${o.practiceAttr}="${esc(topic.id)}">${label.text}</button>`
      : `<button type="button" class="tb-button${label.block ? ' tb-button-block' : ''}" ${o.backAttr}>✓ Back to contents</button>`;
    return `<div class="tb-reader" data-tb-topic="${esc(topic.id)}">
      <header class="tb-hero">
        <div class="tb-crumbs"><button type="button" class="tb-link" ${o.backAttr}>← ${esc(subject.name)} · Contents</button><span>${esc(course?.name || '')}</span></div>
        <h1>${esc(topic.name)}</h1>
        <p>${esc(data.intro)}</p>
        <div class="tb-hero-actions">
          <button type="button" class="tb-button" data-tb-bookmark="${esc(topic.id)}" data-name="${esc(topic.name)}">${bookmarked ? '★ Saved' : '☆ Save topic'}</button>
          ${o.ask ? '<button type="button" class="tb-button tb-button-ghost" data-ask-atlas-topic>Ask Atlas AI</button>' : ''}
        </div>
        ${data.draft ? '<p class="tb-draft-note">A full illustrated lesson for this topic is still being written. You are reading the short notes available so far.</p>' : ''}
      </header>
      <div class="tb-layout">
        <nav class="tb-toc" aria-label="On this page">
          <div class="tb-toc-card">
            <span class="tb-label">ON THIS PAGE</span>
            <div class="tb-progress" data-tb-progress><div class="tb-progress-bar"><span style="width:${summary.percent}%"></span></div><small><b data-tb-progress-count>${summary.count}</b> of ${summary.total} sections done</small></div>
            <ol>${data.sections.map((section, index) => `<li><button type="button" class="tb-toc-item ${p.done[section.id] ? 'is-done' : ''}" data-tb-jump="${esc(secDomId(topic.id, section.id))}" data-tb-toc-for="${esc(section.id)}"><span class="tb-toc-mark">${p.done[section.id] ? '✓' : index + 1}</span><span>${esc(section.title)}</span></button></li>`).join('')}
            ${data.summary?.length ? `<li><button type="button" class="tb-toc-item" data-tb-jump="${esc(secDomId(topic.id, 'summary'))}"><span class="tb-toc-mark">★</span><span>Summary</span></button></li>` : ''}</ol>
            ${practiceButton({ text: 'Practise this topic →', block: true })}
          </div>
        </nav>
        <article class="tb-article">
          ${data.objectives?.length ? `<section class="tb-objectives"><span class="tb-label">LEARNING OBJECTIVES</span><p>After this topic you should be able to:</p><ul>${data.objectives.map(item => `<li>${esc(item)}</li>`).join('')}</ul></section>` : ''}
          ${data.sections.map((section, index) => `<section class="tb-section ${p.done[section.id] ? 'is-done' : ''}" id="${esc(secDomId(topic.id, section.id))}" data-tb-section="${esc(section.id)}">
            <h2><span class="tb-sec-number">${index + 1}</span>${esc(section.title)}</h2>
            ${(section.body || []).map(paragraph => `<p>${esc(paragraph)}</p>`).join('')}
            ${exampleMarkup(section.example)}
            ${termsMarkup(section.terms)}
            ${(section.checks || []).map((check, checkIndex) => checkMarkup(topic.id, section, check, checkIndex)).join('')}
            <button type="button" class="tb-button tb-done-button" data-tb-done="${esc(section.id)}">${p.done[section.id] ? '✓ Section completed' : 'Mark section as complete'}</button>
          </section>`).join('')}
          ${data.summary?.length ? `<section class="tb-section tb-summary" id="${esc(secDomId(topic.id, 'summary'))}"><h2><span class="tb-sec-number">★</span>Summary</h2><ul>${data.summary.map(item => `<li>${esc(item)}</li>`).join('')}</ul>
            ${practiceButton({ text: 'Ready? Practise this topic →' })}</section>` : ''}
          <div class="tb-pager">${navLink(previous, '← Previous section')}${navLink(next, 'Next section →')}</div>
        </article>
      </div>
    </div>`;
  }

  function refreshProgress(reader) {
    const topicId = reader.dataset.tbTopic;
    const sections = [...reader.querySelectorAll('[data-tb-section]')];
    const count = sections.filter(section => section.classList.contains('is-done')).length;
    const percent = sections.length ? Math.round(count / sections.length * 100) : 0;
    const bar = reader.querySelector('.tb-progress-bar span');
    if (bar) bar.style.width = `${percent}%`;
    const counter = reader.querySelector('[data-tb-progress-count]');
    if (counter) counter.textContent = String(count);
    sections.forEach(section => {
      const done = section.classList.contains('is-done');
      const item = reader.querySelector(`[data-tb-toc-for="${section.dataset.tbSection}"]`);
      if (item) {
        item.classList.toggle('is-done', done);
        const mark = item.querySelector('.tb-toc-mark');
        if (mark) mark.textContent = done ? '✓' : String(sections.indexOf(section) + 1);
      }
    });
    return topicId;
  }

  function onClick(event) {
    const target = event.target;
    if (!(target instanceof Element)) return;
    const bookmark = target.closest('[data-tb-bookmark]');
    if (bookmark) {
      if (window.SubjectCatalogue?.toggleBookmark) {
        const saved = window.SubjectCatalogue.toggleBookmark(bookmark.dataset.tbBookmark, 'topic', bookmark.dataset.name || '');
        bookmark.textContent = saved ? '★ Saved' : '☆ Save topic';
      }
      return;
    }
    const jump = target.closest('[data-tb-jump]');
    if (jump) {
      document.getElementById(jump.dataset.tbJump)?.scrollIntoView({ behavior: 'smooth', block: 'start' });
      return;
    }
    const checkButton = target.closest('[data-tb-check-btn]');
    if (checkButton) {
      const box = checkButton.closest('[data-tb-check]');
      const feedback = box.querySelector('.tb-feedback');
      const picked = box.querySelector('input[type="radio"]:checked');
      feedback.hidden = false;
      if (!picked) {
        feedback.className = 'tb-feedback';
        feedback.textContent = 'Choose an answer first, then check it.';
        return;
      }
      const ok = Number(picked.value) === Number(box.dataset.answer);
      feedback.className = `tb-feedback ${ok ? 'is-correct' : 'is-wrong'}`;
      feedback.textContent = `${ok ? '✓ Correct. ' : 'Not quite. '}${box.dataset.why}`;
      entry(box.dataset.topic).checks[box.dataset.key] = { pick: Number(picked.value), ok };
      save();
      return;
    }
    const doneButton = target.closest('[data-tb-done]');
    if (doneButton) {
      const reader = doneButton.closest('[data-tb-topic]');
      const section = doneButton.closest('[data-tb-section]');
      if (!reader || !section) return;
      const done = !section.classList.contains('is-done');
      section.classList.toggle('is-done', done);
      doneButton.textContent = done ? '✓ Section completed' : 'Mark section as complete';
      const topicId = reader.dataset.tbTopic;
      if (done) entry(topicId).done[section.dataset.tbSection] = true; else delete entry(topicId).done[section.dataset.tbSection];
      save();
      refreshProgress(reader);
    }
  }

  let scrollQueued = false;
  function highlightCurrentSection() {
    scrollQueued = false;
    const reader = document.querySelector('.tb-reader');
    if (!reader) return;
    let current = null;
    reader.querySelectorAll('[data-tb-section]').forEach(section => {
      if (section.getBoundingClientRect().top <= 140) current = section.dataset.tbSection;
    });
    reader.querySelectorAll('.tb-toc-item').forEach(item => item.classList.toggle('is-current', item.dataset.tbTocFor === current));
  }

  document.addEventListener('click', onClick);
  document.addEventListener('scroll', () => {
    if (scrollQueued) return;
    scrollQueued = true;
    requestAnimationFrame(highlightCurrentSection);
  }, true);

  const api = Object.freeze({ register, registerMany, get, hasFullLesson, getRegisteredTopicIds, getProgress, isBookmarked, render, topicProgressPercent });
  window.AtlasTextbook = api;
  if (typeof module !== 'undefined' && module.exports) module.exports = api;
})();
