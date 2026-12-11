(() => {
  const INSTALL_STORAGE_KEY = 'atlas-learn-install-id';

  function stableStringify(value) {
    if (Array.isArray(value)) return `[${value.map(stableStringify).join(',')}]`;
    if (!value || typeof value !== 'object') return JSON.stringify(value);
    return `{${Object.keys(value).sort().map(key => `${JSON.stringify(key)}:${stableStringify(value[key])}`).join(',')}}`;
  }

  function hash(value) {
    let result = 2166136261;
    for (let index = 0; index < value.length; index += 1) {
      result ^= value.charCodeAt(index);
      result = Math.imul(result, 16777619);
    }
    return (result >>> 0).toString(16).padStart(8, '0');
  }

  function chunks(items, size) {
    const result = [];
    for (let index = 0; index < items.length; index += size) result.push(items.slice(index, index + size));
    return result;
  }

  function installId(storage = globalThis.localStorage, cryptoApi = globalThis.crypto) {
    const existing = storage?.getItem(INSTALL_STORAGE_KEY);
    if (existing && /^[a-zA-Z0-9-]{16,80}$/.test(existing)) return existing;
    const next = cryptoApi?.randomUUID?.() || `install-${Date.now()}-${Math.random().toString(36).slice(2, 12)}`;
    storage?.setItem(INSTALL_STORAGE_KEY, next);
    return next;
  }

  function makeProfile(state) {
    const education = state.profile?.education && typeof state.profile.education === 'object'
      ? state.profile.education
      : {};
    const settings = state.settings || {};
    const stats = state.stats || {};
    const topicPerformance = Object.fromEntries(Object.entries(state.topicPerformance || {})
      .slice(-30)
      .map(([key, entries]) => [key, Array.isArray(entries) ? entries.slice(-10) : []]));
    return {
      display_name: String(state.profile?.name || 'Learner').trim().slice(0, 80) || 'Learner',
      country_code: String(education.countryId || 'KE').slice(0, 8),
      preferences: {
        education,
        theme: ['system', 'light', 'dark'].includes(settings.theme) ? settings.theme : 'system',
        font_size: Math.min(18, Math.max(14, Number(settings.fontSize) || 15)),
        daily_goal: Math.min(50, Math.max(5, Math.round(Number(settings.dailyGoal) || 10))),
        automation_continue: settings.automationContinue !== false,
        automation_goal: settings.automationGoal !== false,
        automation_streak: settings.automationStreak !== false,
        automation_challenge: settings.automationChallenge !== false,
        automation_review: settings.automationReview !== false,
        automation_recommendation: settings.automationRecommendation !== false,
        automation_weekly: settings.automationWeekly !== false,
        automation_exam: settings.automationExam !== false,
        automation_badges: settings.automationBadges !== false,
        sound: Boolean(settings.sound),
        voice_feedback: Boolean(settings.voiceFeedback),
        feedback_muted: Boolean(settings.feedbackMuted),
        reduced_motion: Boolean(settings.reducedMotion),
        quiz_hints_dismissed: Boolean(settings.quizHintsDismissed)
      },
      learning_state: {
        stats: {
          xp: Number(stats.xp) || 0,
          points: Number(stats.points) || 0,
          quizzes: Number(stats.quizzes) || 0,
          correct: Number(stats.correct) || 0,
          streak: Number(stats.streak) || 0,
          lastActiveDate: String(stats.lastActiveDate || ''),
          activeDates: Array.isArray(stats.activeDates) ? stats.activeDates.slice(-60) : [],
          completedChallenges: Array.isArray(stats.completedChallenges) ? stats.completedChallenges.slice(-100) : []
        },
        daily_challenge_attempts: Array.isArray(state.dailyChallengeAttempts) ? state.dailyChallengeAttempts.slice(-100) : [],
        pending_validated_attempts: Array.isArray(state.pendingValidatedAttempts)
          ? state.pendingValidatedAttempts.filter(attempt => !attempt.dailyChallenge).slice(-100)
          : [],
        local_badges: Array.isArray(state.localBadges) ? state.localBadges.slice(-100) : [],
        topic_performance: topicPerformance,
        topic_completions: Array.isArray(state.topicCompletions) ? state.topicCompletions.slice(-100) : [],
        certificates: Array.isArray(state.certificates) ? state.certificates.slice(-30) : []
      }
    };
  }

  function makeAttempts(state) {
    const detailById = new Map((state.quizAttempts || []).map(attempt => [attempt.id, attempt]));
    return (state.history || []).slice(0, 100).map(entry => {
      const completedAt = new Date(entry.date);
      if (!Number.isFinite(completedAt.getTime())) return null;
      const detail = entry.attemptId ? detailById.get(entry.attemptId) : null;
      const total = Math.min(200, Math.max(1, Number(entry.total) || 1));
      const score = Math.min(total, Math.max(0, Number(entry.correct) || 0));
      const clientId = String(entry.attemptId || `history:${hash(stableStringify([
        entry.quizId || 'quiz', entry.title || '', completedAt.toISOString(), score, total
      ]))}`).slice(0, 160);
      return {
        client_id: clientId,
        quiz_id: String(entry.quizId || '').slice(0, 120),
        title: String(entry.title || 'Quiz').trim().slice(0, 120) || 'Quiz',
        category: String(entry.category || '').slice(0, 40),
        score,
        total_questions: total,
        duration_seconds: Number.isFinite(Number(entry.durationSeconds)) ? Math.min(86400, Math.max(0, Number(entry.durationSeconds))) : null,
        xp: Math.min(100000, Math.max(0, Number(entry.xp) || 0)),
        premium_quiz: Boolean(entry.premiumQuiz),
        completed_at: completedAt.toISOString(),
        answers: detail ? {
          attempt_id: detail.id,
          mode: String(detail.mode || 'practice').slice(0, 24),
          metadata: detail.metadata || {},
          questions: detail.questions || [],
          answers: detail.answers || []
        } : Array.isArray(entry.quizAnswers) ? {
          quiz_answers: entry.quizAnswers.slice(0, 200),
          mode: 'standard'
        } : []
      };
    }).filter(Boolean);
  }

  function makeQuestionStats(state, sourceId) {
    const source = state.questionStatsLocal || state.questionStats || {};
    return Object.entries(source).slice(-1000).map(([questionId, stats]) => ({
      source_id: sourceId,
      question_id: String(questionId).slice(0, 160),
      attempts: Math.min(1000000, Math.max(0, Number(stats?.attempts) || 0)),
      correct: Math.min(1000000, Math.max(0, Number(stats?.correct) || 0)),
      incorrect: Math.min(1000000, Math.max(0, Number(stats?.incorrect) || 0))
    }));
  }

  function makeStreaks(state, sourceId) {
    const dates = Array.isArray(state.stats?.activeDates) ? state.stats.activeDates : [];
    return [...new Set(dates.filter(date => /^\d{4}-\d{2}-\d{2}$/.test(date)))].slice(-60).map(activityDate => ({
      source_id: sourceId,
      activity_date: activityDate,
      activity_count: 1
    }));
  }

  function makeNotificationPreferences(state) {
    const settings = state.settings || {};
    return {
      daily_goal: Math.min(50, Math.max(5, Math.round(Number(settings.dailyGoal) || 10))),
      daily_reminder_enabled: Boolean(settings.notifications),
      reminder_time: String(settings.reminderTime || '18:00'),
      timezone: 'Africa/Nairobi',
      quiet_start: String(settings.quietStart || '21:00'),
      quiet_end: String(settings.quietEnd || '08:00'),
      weekly_email_enabled: Boolean(settings.emailNotifications),
      in_app_enabled: settings.inAppNotifications !== false,
      push_enabled: Boolean(settings.pushNotifications),
      email_enabled: Boolean(settings.emailNotifications)
    };
  }

  function makeMergeBatches(state, sourceId) {
    const profile = makeProfile(state);
    const attempts = makeAttempts(state);
    const questionStats = makeQuestionStats(state, sourceId);
    const streaks = makeStreaks(state, sourceId);
    const notificationPreferences = makeNotificationPreferences(state);
    const payloads = [{
      profile,
      notification_preferences: notificationPreferences,
      attempts: [],
      question_stats: [],
      streaks: []
    }];
    for (const batch of chunks(attempts, 3)) payloads.push({ attempts: batch });
    for (const batch of chunks(questionStats, 100)) payloads.push({ question_stats: batch });
    for (const batch of chunks(streaks, 60)) payloads.push({ streaks: batch });

    return payloads.map((payload, index) => {
      const batch = { ...payload, batch_id: `${sourceId}:${index}:${hash(stableStringify(payload))}`.slice(0, 160) };
      return batch;
    });
  }

  async function mergeGuestState(state, sourceId, sendBatch, confirmBatches) {
    const batches = makeMergeBatches(state, sourceId);
    for (const batch of batches) {
      const response = await sendBatch(batch);
      if (response?.error) throw new Error(response.error.message || 'Guest progress could not be merged.');
      if (response?.data?.batch_id && response.data.batch_id !== batch.batch_id) {
        throw new Error('The server confirmed a different guest-progress batch.');
      }
    }
    const confirmed = await confirmBatches(batches.map(batch => batch.batch_id));
    if (confirmed?.error) throw new Error(confirmed.error.message || 'Guest progress merge could not be confirmed.');
    const receipts = new Set((confirmed?.data || []).map(item => item.batch_id));
    if (batches.some(batch => !receipts.has(batch.batch_id))) {
      throw new Error('The server has not confirmed every guest-progress batch.');
    }
    return { batches: batches.length, attempts: makeAttempts(state).length };
  }

  const api = Object.freeze({
    INSTALL_STORAGE_KEY,
    installId,
    makeProfile,
    makeAttempts,
    makeQuestionStats,
    makeStreaks,
    makeNotificationPreferences,
    makeMergeBatches,
    mergeGuestState
  });
  if (typeof window !== 'undefined') window.AtlasAccountSync = api;
  else if (typeof globalThis !== 'undefined') globalThis.AtlasAccountSync = api;
})();
