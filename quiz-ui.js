(() => {
  function escapeHTML(value) {
    return String(value ?? '').replace(/[&<>"']/g, character => ({
      '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'
    })[character]);
  }

  function timeLabel(startedAt) {
    const seconds = Math.max(0, Math.round((Date.now() - startedAt) / 1000));
    return `${Math.floor(seconds / 60)}m ${seconds % 60}s`;
  }

  function mascot({ answered, correct, explanation = '' }) {
    const mood = answered ? (correct ? 'correct' : 'thinking') : 'idle';
    const message = answered ? (correct ? 'Excellent work!' : "Let's learn this together!") : 'Ready when you are.';
    const detail = answered && !correct ? String(explanation).slice(0, 150) : answered ? 'You spotted the key idea.' : 'Take your time and choose the answer that fits best.';
    const mouth = correct && answered ? 'M29 43c4 5 10 5 14 0' : answered ? 'M30 46c4-2 8-2 12 0' : 'M30 44c4 2 8 2 12 0';
    return `<aside class="quiz-mascot ${mood}" role="status" aria-live="polite"><div class="mascot-avatar" aria-hidden="true"><svg viewBox="0 0 72 72"><path class="mascot-body" d="M18 47c0-14 7-25 18-25s18 11 18 25v9H18z"/><path class="mascot-antenna" d="M36 22V12m0 0-5 4m5-4 5 4"/><circle class="mascot-eye left" cx="29" cy="36" r="2.5"/><circle class="mascot-eye right" cx="43" cy="36" r="2.5"/><path class="mascot-mouth" d="${mouth}"/><path class="mascot-cheek" d="M23 42h3m20 0h3"/></svg></div><div class="mascot-copy"><strong>${message}</strong><span>${escapeHTML(detail)}</span></div></aside>`;
  }

  function questionNavigation(session, responseComplete) {
    const total = session.questions.length;
    const current = session.current;
    const indices = new Set([0, total - 1]);
    for (let index = Math.max(0, current - 2); index <= Math.min(total - 1, current + 2); index += 1) indices.add(index);
    let previous = -1;
    const controls = [...indices].filter(index => index >= 0).sort((left, right) => left - right).map(index => {
      const gap = index - previous > 1 ? '<span class="question-navigation-gap" aria-hidden="true">…</span>' : '';
      previous = index;
      const answered = responseComplete(session.responses[index]);
      const review = Boolean(session.review[index]);
      return `${gap}<button type="button" class="${index === current ? 'current' : ''} ${answered ? 'answered' : ''} ${review ? 'marked-review' : ''}" data-bank-goto="${index}" aria-label="Question ${index + 1}${answered ? ', answered' : ', unanswered'}${review ? ', marked for review' : ''}">${index + 1}${review ? ' ⚑' : ''}</button>`;
    }).join('');
    return `<nav class="question-navigation" aria-label="Question review navigation"><span class="question-navigation-label">Questions</span>${controls}</nav>`;
  }

  function firstQuizHint(show) {
    return show ? `<aside class="quiz-first-run-hint" aria-label="Quiz tips"><div><strong>Three quick tips</strong><ol><li>Choose the answer that fits best.</li><li>Read the short explanation after you answer.</li><li>Press 1–4 to choose and Enter to continue.</li></ol></div><button type="button" class="text-button" data-dismiss-quiz-hints>Got it</button></aside>` : '';
  }

  function bankQuestion({ activeQuiz, session, settings, icons, formatTimer, responseComplete }) {
    const question = session.questions[session.current];
    if (!question) return '';
    const response = session.responses[session.current];
    const answered = responseComplete(response);
    const correct = answered && session.answers[session.current]?.correct;
    const showFeedback = session.immediateFeedback && answered;
    const infinite = Boolean(session.unlimited);
    const progress = infinite
      ? Math.round((session.loopPool.length - session.loopState.queue.length) / session.loopPool.length * 100)
      : Math.round(((session.current + 1) / session.questions.length) * 100);
    const selectedOptions = Array.isArray(response) ? response : [response];
    const typeLabel = question.type.replaceAll('-', ' ');
    const keyboardHint = ['multiple-choice', 'true-false'].includes(question.type)
      ? '<p class="quiz-keyboard-hint" aria-label="Keyboard shortcut">Tip: press 1–4 to choose an answer, then Enter for the next question.</p>'
      : '';
    let answerControl = '';
    if (['multiple-choice', 'true-false', 'multiple-answer'].includes(question.type)) {
      answerControl = `<div class="answer-list ${question.type === 'multiple-answer' ? 'multiple-answer-list' : ''}" role="${question.type === 'multiple-answer' ? 'group' : 'radiogroup'}" aria-labelledby="question-title"${question.type === 'multiple-answer' ? ' aria-label="Choose all correct answers"' : ''}>${question.options.map((option, index) => {
        const selected = selectedOptions.includes(option);
        const isCorrect = Array.isArray(question.correctAnswer) ? question.correctAnswer.includes(option) : question.correctAnswer === option;
        const className = showFeedback && isCorrect ? 'correct' : showFeedback && selected ? 'incorrect' : '';
        const selectionRole = question.type === 'multiple-answer' ? 'checkbox' : 'radio';
        return `<button type="button" class="answer-option ${className} ${selected ? 'selected' : ''}" data-bank-option="${escapeHTML(option)}" role="${selectionRole}" aria-checked="${selected}" aria-pressed="${selected}"><span class="answer-key" aria-hidden="true">${question.type === 'multiple-answer' ? selected ? '✓' : '+' : String.fromCharCode(65 + index)}</span><span>${escapeHTML(option)}</span></button>`;
      }).join('')}</div>`;
    } else {
      answerControl = `<label class="field bank-typed-answer"><span>${question.type === 'numerical' ? 'Your numerical answer' : 'Your answer'}</span><input id="bank-typed-answer" type="${question.type === 'numerical' ? 'number' : 'text'}" ${question.type === 'numerical' ? 'step="any"' : 'maxlength="160"'} value="${escapeHTML(response ?? '')}" autocomplete="off"></label>`;
    }

    const answeredCount = session.responses.filter(responseComplete).length;
    const unansweredCount = session.questions.length - answeredCount;
    const questionCounter = infinite
      ? `Question ${session.current + 1} · Endless practice`
      : `Question ${session.current + 1} of ${session.questions.length}`;
    const cycleCopy = infinite
      ? `Cycle ${session.loopState.cycle} · ${session.loopPool.length - session.loopState.queue.length} of ${session.loopPool.length} seen`
      : `${answeredCount} answered · ${progress}% visited`;
    const nextButton = infinite
      ? `<button type="button" class="primary-button" data-bank-next ${answered ? '' : 'disabled'}>Next question →</button>`
      : session.current < session.questions.length - 1
        ? '<button type="button" class="primary-button" data-bank-next>Next question →</button>'
        : `<button type="button" class="primary-button" data-bank-submit>Submit ${session.mode === 'assessment' ? 'assessment' : 'practice'} →</button>`;

    return `<div class="quiz-shell">
      <div class="quiz-topline"><button class="text-button" type="button" data-quiz-exit>← Exit quiz</button><span class="quiz-category-label">${escapeHTML(activeQuiz.title)} · ${infinite ? 'Endless practice' : session.mode === 'assessment' ? 'Assessment' : 'Practice'}</span><span class="timer-pill ${session.remaining <= 15 && session.timerEnabled ? 'urgent' : ''}" id="quiz-timer">${icons.clock}<span>${session.timerEnabled ? formatTimer(session.remaining) : 'Untimed'}</span></span></div>
      <div class="quiz-settings"><span>Feedback cues</span><label class="switch-label quiz-voice-toggle"><input type="checkbox" id="voice-toggle" ${settings.voiceFeedback && !settings.feedbackMuted ? 'checked' : ''}> Voice feedback</label></div>
      ${firstQuizHint(session.showHints)}
      <div class="quiz-progress-copy"><span>${questionCounter}</span><span>${cycleCopy}</span></div><div class="quiz-progress-track" role="progressbar" aria-label="Practice cycle progress" aria-valuemin="0" aria-valuemax="100" aria-valuenow="${progress}"><span style="width:${progress}%"></span></div>
      ${infinite ? '' : questionNavigation(session, responseComplete)}
      <section class="question-card" aria-labelledby="question-title"><div class="question-number">QUESTION ${String(session.current + 1).padStart(2, '0')} · ${escapeHTML(typeLabel.toUpperCase())} · ${escapeHTML(question.difficulty.toUpperCase())}</div><p class="question-instructions">${escapeHTML(question.instructions)}${question.type === 'multiple-answer' ? ' Select all that apply.' : ''}</p><h2 id="question-title">${escapeHTML(question.prompt)}</h2>
        ${answerControl}
        ${mascot({ answered: showFeedback, correct, explanation: question.explanation })}
        <div class="answer-explanation ${showFeedback ? `visible ${correct ? '' : 'wrong'}` : ''}" id="bank-answer-explanation" aria-live="polite">${showFeedback ? `${correct ? 'That’s right! ' : `Not quite. The correct answer is ${escapeHTML(Array.isArray(question.correctAnswer) ? question.correctAnswer.join(' / ') : question.correctAnswer)}. `}${escapeHTML(question.explanation)}` : ''}</div>
        ${keyboardHint}
        <div class="quiz-controls">${infinite ? '' : `<button type="button" class="secondary-button" data-bank-previous ${session.current === 0 ? 'disabled' : ''}>Previous</button><button type="button" class="secondary-button" data-bank-review>${session.review[session.current] ? 'Remove review mark' : 'Mark for review'}</button>`}${nextButton}${infinite ? '<button type="button" class="secondary-button" data-end-unlimited>End practice</button>' : ''}</div>
        ${session.confirming ? `<div class="quiz-submit-confirm" role="alert"><strong>Submit this session?</strong><span>${unansweredCount ? `${unansweredCount} question${unansweredCount === 1 ? ' is' : 's are'} unanswered and will be scored as unanswered.` : 'Review your answers before final submission.'}</span><button type="button" class="primary-button" data-confirm-bank-submit>Confirm submission</button><button type="button" class="text-button" data-cancel-bank-submit>Continue quiz</button></div>` : ''}
      </section></div>`;
  }

  function standardQuestion({ activeQuiz, session, settings, icons, formatTimer, categories, quizzes, premiumQuizAccessAllowed }) {
    const question = session.questions[session.current];
    const progress = (session.current / session.questions.length) * 100;
    const category = categories.find(item => item.id === activeQuiz.category);
    const difficultyOptions = quizzes.filter(quiz => quiz.category === activeQuiz.category && (!quiz.premium || premiumQuizAccessAllowed(quiz)))
      .map(quiz => `<option value="${escapeHTML(quiz.id)}" ${quiz.id === activeQuiz.id ? 'selected' : ''}>${escapeHTML(quiz.difficulty)}</option>`).join('');
    return `<div class="quiz-shell">
      <div class="quiz-topline"><button class="text-button" type="button" data-page="explore">← Exit quiz</button><span class="quiz-category-label">${category?.emoji || ''} ${escapeHTML(activeQuiz.title)}</span><span class="timer-pill ${session.remaining <= 15 && session.timerEnabled ? 'urgent' : ''}" id="quiz-timer">${icons.clock}<span>${session.timerEnabled ? formatTimer(session.remaining) : 'Untimed'}</span></span></div>
      <div class="quiz-settings"><label class="field"><span>Difficulty</span><select id="quiz-difficulty" aria-label="Quiz difficulty">${difficultyOptions}</select></label><label class="switch-label"><input type="checkbox" id="timer-toggle" ${session.timerEnabled ? 'checked' : ''}> Timer</label><label class="switch-label quiz-voice-toggle"><input type="checkbox" id="voice-toggle" ${settings.voiceFeedback && !settings.feedbackMuted ? 'checked' : ''}> Voice feedback</label></div>
      ${firstQuizHint(session.showHints)}
      <div class="quiz-progress-copy"><span>Question ${session.current + 1} of ${session.questions.length}</span><span>${Math.round(progress)}% complete</span></div><div class="quiz-progress-track" role="progressbar" aria-label="Quiz progress" aria-valuemin="0" aria-valuemax="100" aria-valuenow="${Math.round(progress)}"><span style="width:${progress}%"></span></div>
      <section class="question-card" aria-labelledby="question-title"><div class="question-number">QUESTION ${String(session.current + 1).padStart(2, '0')}</div><h2 id="question-title">${escapeHTML(question.prompt)}</h2>
        <div class="answer-list" role="radiogroup" aria-labelledby="question-title">${question.options.map((option, index) => {
          const answered = session.selected !== null;
          const correct = index === question.answer;
          const selected = index === session.selected;
          const className = answered && correct ? 'correct' : answered && selected ? 'incorrect' : '';
          return `<button type="button" class="answer-option ${className}" data-answer="${index}" role="radio" aria-checked="${selected}" ${answered ? 'disabled' : ''}><span class="answer-key" aria-hidden="true">${String.fromCharCode(65 + index)}</span><span>${escapeHTML(option)}</span></button>`;
        }).join('')}</div>
        ${mascot({ answered: session.selected !== null, correct: session.selected === question.answer, explanation: question.explanation })}
        <div class="answer-explanation ${session.selected !== null ? `visible ${session.selected === question.answer ? '' : 'wrong'}` : ''}" id="answer-explanation" aria-live="polite">${session.selected === null ? '' : session.selected === question.answer ? 'That’s right! ' : `Not quite. The correct answer is ${escapeHTML(question.options[question.answer])}. `}${session.selected !== null ? escapeHTML(question.explanation) : ''}</div>
        <p class="quiz-keyboard-hint" aria-label="Keyboard shortcut">Tip: press 1–4 to choose an answer, then Enter for the next question.</p>
        <div class="quiz-controls"><button type="button" class="secondary-button" data-quiz-back ${session.current === 0 ? 'disabled' : ''}>Previous</button><button type="button" class="secondary-button" data-ask-atlas-quiz>Ask Atlas AI ${icons.chat}</button><button type="button" class="primary-button" data-quiz-next ${session.selected === null ? 'disabled' : ''}>${session.current === session.questions.length - 1 ? 'See results' : 'Next question'} →</button></div>
      </section></div>`;
  }

  function weakTopics(answers, responseComplete, educationItemName) {
    const groups = new Map();
    for (const answer of answers) {
      if (!answer?.question) continue;
      const question = answer.question;
      const subject = question.subjectId || question.category || '';
      const topic = question.subtopic || question.topicId || question.deckName || '';
      const key = `${subject}|${topic}`;
      if (!groups.has(key)) groups.set(key, {
        name: question.subtopic ? question.subtopic : topic ? `${educationItemName(subject)} · ${educationItemName(topic)}` : educationItemName(subject || 'Mixed practice'),
        correct: 0,
        total: 0
      });
      const group = groups.get(key);
      group.total += 1;
      if (answer.correct) group.correct += 1;
    }
    return [...groups.values()].filter(group => group.total > 0)
      .sort((left, right) => left.correct / left.total - right.correct / right.total)
      .slice(0, 3);
  }

  function resultStats(correct, total, startedAt) {
    const accuracy = Math.round(correct / Math.max(1, total) * 100);
    return `<div class="result-stats"><div><strong>${correct}/${total}</strong><span>Correct</span></div><div><strong>${accuracy}%</strong><span>Accuracy</span></div><div><strong>${timeLabel(startedAt)}</strong><span>Time</span></div></div>`;
  }

  function resultActions(missedCount, endless) {
    return `<div class="result-actions">${missedCount ? '<button type="button" class="primary-button" data-retry-mistakes>Retry mistakes</button>' : ''}<button type="button" class="primary-button" data-start-quick10>Next: Quick 10</button>${endless ? '<button type="button" class="secondary-button" data-start-endless>Practice endlessly</button>' : ''}<button type="button" class="secondary-button" data-page="quiz-builder">Next quiz</button><button type="button" class="secondary-button" data-share-quiz-result>Share result</button></div>`;
  }

  function standardResult({ activeQuiz, session, icons }) {
    const answers = session.answers || [];
    const correct = answers.filter(answer => answer?.correct).length;
    const missed = answers.filter(answer => !answer?.correct);
    const accuracy = Math.round(correct / Math.max(1, session.questions.length) * 100);
    return `<div class="quiz-shell"><section class="result-card" aria-labelledby="result-title"><div class="result-icon" aria-hidden="true">${accuracy === 100 ? '💎' : accuracy >= 60 ? '🎉' : '🌱'}</div><div class="eyebrow">SESSION COMPLETE</div><h1 id="result-title">${accuracy === 100 ? 'A perfect round!' : accuracy >= 60 ? 'Look at you go!' : 'Every try teaches you something.'}</h1><p>You finished ${escapeHTML(activeQuiz.title)}. Keep your curiosity moving.</p>
      ${resultStats(correct, session.questions.length, session.startedAt)}
      <p class="result-xp">+${Number(session.xpEarned) || 0} XP earned</p>
      <button type="button" class="secondary-button" data-retry-quiz>Try this quiz again</button>
      ${resultActions(missed.length, false)}
      ${missed.length ? `<div class="review-list" id="review-list" hidden>${missed.map(answer => `<article class="review-item"><strong>${escapeHTML(answer.prompt)}</strong><span>Your answer: ${escapeHTML(answer.options[answer.selected] ?? 'No answer')}</span><span class="correct-answer">Correct answer: ${escapeHTML(answer.options[answer.answer])}</span><span>${escapeHTML(answer.explanation)}</span></article>`).join('')}</div>` : ''}
    </section></div>`;
  }

  function bankResult({ activeQuiz, session, icons, educationItemName, responseComplete }) {
    const answers = session.answers || [];
    const correct = answers.filter(answer => answer?.correct).length;
    const incorrect = answers.filter(answer => answer && responseComplete(answer.response) && !answer.correct);
    const unanswered = answers.filter(answer => !answer || !responseComplete(answer.response));
    const accuracy = Math.round(correct / Math.max(1, session.questions.length) * 100);
    const topics = weakTopics(answers, responseComplete, educationItemName);
    const topicRows = topics.length ? topics.map(topic => `<div class="topic-performance-row"><span>${escapeHTML(topic.name)}</span><strong>${topic.correct}/${topic.total} · ${Math.round(topic.correct / topic.total * 100)}%</strong></div>`).join('') : '<p>Topic insights will appear as you practise.</p>';
    const topicId = activeQuiz.metadata?.topicId;
    const nextUp = topicId
      ? `<button type="button" class="primary-button" data-next-up-topic="${escapeHTML(topicId)}" data-next-up-difficulty="${escapeHTML(activeQuiz.difficulty || 'beginner')}">Next up: continue ${escapeHTML(activeQuiz.title.split(' · ').slice(0, -1).join(' · ') || activeQuiz.title)} ${icons.arrow}</button>`
      : '';
    return `<div class="quiz-shell"><section class="result-card" aria-labelledby="result-title"><div class="result-icon" aria-hidden="true">${accuracy === 100 ? '💎' : accuracy >= 60 ? '🎉' : '🌱'}</div><div class="eyebrow">${session.unlimited ? 'PRACTICE COMPLETE' : session.mode === 'assessment' ? 'ASSESSMENT COMPLETE' : 'PRACTICE COMPLETE'}</div><h1 id="result-title">${accuracy === 100 ? 'A perfect round!' : accuracy >= 60 ? 'Look at you go!' : 'Every try teaches you something.'}</h1><p>You finished ${escapeHTML(activeQuiz.title)}. ${session.mode === 'assessment' ? 'Review your submitted answers and explanations below.' : 'Keep practising to build confidence.'}</p>
      ${resultStats(correct, session.questions.length, session.startedAt)}
      <p class="result-xp">+${Number(session.xpEarned) || 0} XP earned</p>
      <div class="result-answer-counts"><span class="result-correct">${correct} correct</span><span class="result-incorrect">${incorrect.length} incorrect</span><span>${unanswered.length} unanswered</span></div>
      <section class="topic-performance"><h2>Weak topics or subtopics to revisit</h2>${topicRows}</section>
      ${nextUp}
      ${resultActions(incorrect.length, Boolean(session.unlimited))}
      <button type="button" class="secondary-button" data-bank-review-answers aria-expanded="false">Show answer review</button>
      <div class="review-list" id="bank-review-list" hidden>${answers.map((answer, index) => {
        const question = answer?.question || session.questions[index];
        const isUnanswered = !answer || !responseComplete(answer.response);
        const response = Array.isArray(answer?.response) ? answer.response.join(', ') : answer?.response ?? 'Unanswered';
        const correctAnswer = Array.isArray(question.correctAnswer) ? question.correctAnswer.join(' / ') : question.correctAnswer;
        return `<article class="review-item ${isUnanswered ? 'review-unanswered' : answer.correct ? 'review-correct' : 'review-incorrect'}"><strong>${index + 1}. ${escapeHTML(question.prompt)}</strong><span>Your answer: ${escapeHTML(response)}</span><span class="correct-answer">Correct answer: ${escapeHTML(correctAnswer)}</span><span>${escapeHTML(question.explanation)}</span></article>`;
      }).join('')}</div>
    </section></div>`;
  }

  const api = Object.freeze({ bankQuestion, standardQuestion, bankResult, standardResult, questionNavigation });
  if (typeof window !== 'undefined') window.AtlasQuizUI = api;
  else if (typeof globalThis !== 'undefined') globalThis.AtlasQuizUI = api;
})();
