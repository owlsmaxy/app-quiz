(() => {
  const uniqueQuestions = questions => {
    const seen = new Set();
    return questions.filter(question => {
      if (!question || typeof question.id !== 'string' || seen.has(question.id)) return false;
      seen.add(question.id);
      return true;
    });
  };

  function shuffle(items, random = Math.random) {
    const result = [...items];
    for (let index = result.length - 1; index > 0; index -= 1) {
      const swapIndex = Math.floor(random() * (index + 1));
      [result[index], result[swapIndex]] = [result[swapIndex], result[index]];
    }
    return result;
  }

  function quickTen(questions, random = Math.random) {
    const pool = uniqueQuestions(questions);
    return pool.length < 10 ? [] : shuffle(pool, random).slice(0, 10);
  }

  function weightedQuestionOrder(questions, questionStats = {}, random = Math.random) {
    return uniqueQuestions(questions).map(question => {
      const incorrect = Math.max(0, Number(questionStats[question.id]?.incorrect) || 0);
      const weight = 1 + Math.min(incorrect, 20) * 2;
      const sample = Math.max(Number.EPSILON, Math.min(1, random()));
      return { question, priority: -Math.log(sample) / weight };
    }).sort((left, right) => left.priority - right.priority)
      .map(item => item.question);
  }

  function nextEndlessQuestion(questions, questionStats = {}, previousState = {}, random = Math.random) {
    const pool = uniqueQuestions(questions);
    if (!pool.length) return { question: null, state: { queue: [], cycle: 0, lastQuestionId: '' } };

    const ids = new Set(pool.map(question => question.id));
    let queue = Array.isArray(previousState.queue)
      ? previousState.queue.filter(id => ids.has(id))
      : [];
    let cycle = Math.max(0, Number(previousState.cycle) || 0);

    if (!queue.length) {
      queue = weightedQuestionOrder(pool, questionStats, random).map(question => question.id);
      if (queue.length > 1 && queue[0] === previousState.lastQuestionId) {
        [queue[0], queue[1]] = [queue[1], queue[0]];
      }
      cycle += 1;
    }

    const id = queue.shift();
    return {
      question: pool.find(question => question.id === id) || null,
      state: { queue, cycle, lastQuestionId: id }
    };
  }

  function recordQuestionStats(questionStats = {}, answers = []) {
    const updated = { ...questionStats };
    for (const answer of answers) {
      const question = answer?.question;
      if (!question || typeof question.id !== 'string' || answer.answered !== true) continue;
      const previous = updated[question.id] || { attempts: 0, correct: 0, incorrect: 0 };
      updated[question.id] = {
        attempts: previous.attempts + 1,
        correct: previous.correct + (answer.correct ? 1 : 0),
        incorrect: previous.incorrect + (answer.correct ? 0 : 1)
      };
    }
    return updated;
  }

  const api = Object.freeze({ quickTen, weightedQuestionOrder, nextEndlessQuestion, recordQuestionStats });
  if (typeof window !== 'undefined') window.AtlasQuizEngine = api;
  else if (typeof globalThis !== 'undefined') globalThis.AtlasQuizEngine = api;
})();
