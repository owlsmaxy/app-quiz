(() => {
  const difficulties = new Set(['beginner', 'intermediate', 'advanced']);
  const examStyles = new Set(['practice', 'past-paper', 'timed']);
  const requiredTextFields = [
    'id', 'level', 'subject', 'unit', 'topic', 'subtopic', 'difficulty',
    'examStyle', 'curriculumTag', 'question', 'explanation'
  ];

  function validateQuestion(input) {
    if (!input || typeof input !== 'object' || Array.isArray(input)) {
      return { valid: false, error: 'Question must be an object.' };
    }
    if (requiredTextFields.some(key => typeof input[key] !== 'string' || !input[key].trim())) {
      return { valid: false, error: 'Question is missing a required text field.' };
    }
    if (!difficulties.has(input.difficulty)) return { valid: false, error: 'Difficulty must be beginner, intermediate, or advanced.' };
    if (!examStyles.has(input.examStyle)) return { valid: false, error: 'Exam style must be practice, past-paper, or timed.' };
    if (!Array.isArray(input.options) || input.options.length < 2 || input.options.length > 8 ||
      input.options.some(option => typeof option !== 'string' || !option.trim())) {
      return { valid: false, error: 'Provide 2–8 non-empty answer options.' };
    }
    if (!Number.isInteger(input.answerIndex) || input.answerIndex < 0 || input.answerIndex >= input.options.length) {
      return { valid: false, error: 'Answer index must identify one of the provided options.' };
    }
    if (!Array.isArray(input.tags) || input.tags.some(tag => typeof tag !== 'string')) {
      return { valid: false, error: 'Tags must be an array of strings.' };
    }
    if (typeof input.reviewed !== 'boolean') return { valid: false, error: 'Reviewed must be true or false.' };
    if (input.gradeId !== undefined && (typeof input.gradeId !== 'string' || !input.gradeId.trim())) {
      return { valid: false, error: 'Grade ID must be a non-empty string when provided.' };
    }
    return { valid: true, question: { ...input, options: [...input.options], tags: [...input.tags] } };
  }

  function adaptLegacyQuestion(input) {
    if (!input || typeof input !== 'object') throw new TypeError('Legacy question must be an object.');
    const options = Array.isArray(input.options) ? [...input.options] : [];
    const legacyAnswers = Array.isArray(input.correctAnswer) ? input.correctAnswer : [input.correctAnswer];
    const answerIndex = input.type === 'multiple-answer'
      ? legacyAnswers.map(answer => options.indexOf(String(answer))).filter(index => index >= 0)
      : options.findIndex(option => option === String(input.correctAnswer));
    return {
      ...input,
      level: input.educationLevelId || input.gradeId || 'unverified',
      subject: input.subjectId || 'unverified',
      unit: input.gradeId || 'unverified',
      topic: input.topicId || 'unverified',
      subtopic: input.topicId || 'unverified',
      examStyle: 'practice',
      curriculumTag: 'unverified',
      question: input.prompt || '',
      options,
      answerIndex: answerIndex < 0 ? null : answerIndex,
      tags: Array.isArray(input.keywords) ? [...input.keywords] : [],
      reviewed: false
    };
  }

  function toBankQuestion(input, context = {}) {
    const result = validateQuestion(input);
    if (!result.valid) throw new TypeError(result.error);
    const question = result.question;
    return {
      id: question.id,
      countryId: 'KE',
      curriculumId: context.curriculumId || (question.level === 'university' ? 'university-studies' : 'cbc-kenya'),
      educationLevelId: context.educationLevelId || question.level,
      gradeId: question.gradeId || context.gradeId || question.level,
      subjectId: question.subject,
      topicId: question.topic,
      difficulty: question.difficulty,
      type: 'multiple-choice',
      instructions: 'Choose the best answer.',
      prompt: question.question,
      options: [...question.options],
      correctAnswer: question.options[question.answerIndex],
      explanation: question.explanation,
      keywords: [...question.tags],
      reviewed: question.reviewed,
      examStyle: question.examStyle,
      curriculumTag: question.curriculumTag,
      unit: question.unit,
      subtopic: question.subtopic
    };
  }

  function createLoader(fetcher = globalThis.fetch, basePath = 'question-data/', manifest = []) {
    const cache = new Map();
    const pending = new Map();
    return Object.freeze({
      hasDataset(level, subjectId) {
        return manifest.includes(`${level}|${subjectId}`);
      },
      async load(level, subjectId) {
        if (!/^[a-z0-9-]+$/i.test(level) || !/^[a-z0-9-]+$/i.test(subjectId)) {
          throw new TypeError('A valid level and subject ID are required to load questions.');
        }
        const key = `${level}|${subjectId}`;
        if (cache.has(key)) return cache.get(key).map(question => ({ ...question, options: [...question.options], tags: [...question.tags] }));
        if (pending.has(key)) return pending.get(key);
        if (typeof fetcher !== 'function') throw new Error('Question data could not be loaded because fetch is unavailable.');

        const request = (async () => {
          const response = await fetcher(`${basePath}${level}-${subjectId}.json`);
          if (!response || !response.ok) throw new Error(`Question data for ${subjectId} is unavailable (${response?.status || 'network error'}).`);
          const data = await response.json();
          if (!Array.isArray(data)) throw new TypeError(`Question data for ${subjectId} must be a JSON array.`);
          const seen = new Set();
          const questions = data.map((item, index) => {
            const result = validateQuestion(item);
            if (!result.valid) throw new TypeError(`Question ${index + 1} in ${subjectId}: ${result.error}`);
            if (seen.has(item.id)) throw new TypeError(`Duplicate question ID "${item.id}" in ${subjectId}.`);
            seen.add(item.id);
            return result.question;
          });
          cache.set(key, questions);
          return questions.map(question => ({ ...question, options: [...question.options], tags: [...question.tags] }));
        })();
        pending.set(key, request);
        try {
          return await request;
        } finally {
          pending.delete(key);
        }
      }
    });
  }

  const api = Object.freeze({ validateQuestion, adaptLegacyQuestion, toBankQuestion, createLoader });
  if (typeof window !== 'undefined') window.AtlasQuestionContent = api;
  if (typeof module !== 'undefined' && module.exports) module.exports = api;
})();
