(() => {
  const config = window.AtlasSupabaseConfig || { url: '', publishableKey: '', status: { configured: false, missing: ['project URL', 'publishable/anon key'] } };
  const client = window.__ATLAS_SUPABASE_CLIENT || (window.supabase?.createClient && config.status?.configured
    ? window.supabase.createClient(config.url, config.publishableKey, { auth: { persistSession: true, autoRefreshToken: true, detectSessionInUrl: true } })
    : null);
  if (client) window.__ATLAS_SUPABASE_CLIENT = client;
  const authReady = client ? client.auth.getSession() : Promise.resolve({ data: { session: null }, error: null });
  const unavailable = () => ({ error: { message: `Supabase is not configured. Add your ${config.status?.missing?.join(' and ') || 'project URL and publishable key'} in supabase-config.js.` } });
  async function requireClient() { return client || unavailable(); }
  async function getSession() { const api = await requireClient(); return api.error ? api : api.auth.getSession(); }
  async function getUser() { const api = await requireClient(); return api.error ? api : api.auth.getUser(); }
  function onAuthStateChange(callback) { return client ? client.auth.onAuthStateChange(callback) : { data: { subscription: { unsubscribe() {} } } }; }
  async function sendMessage(payload, onDelta, signal) {
    const api = await requireClient();
    if (api.error) return api;
    const { data: { session } } = await api.auth.getSession();
    if (!session) return { error: { message: 'Please sign in to use Atlas AI and save your history.' } };
    let response;
    try {
      response = await fetch(`${config.url}/functions/v1/ai-tutor`, { method: 'POST', headers: { Authorization: `Bearer ${session.access_token}`, apikey: config.publishableKey, 'Content-Type': 'application/json', Accept: 'text/event-stream' }, body: JSON.stringify(payload), signal });
    } catch (error) {
      if (error?.name === 'AbortError') return { error: { message: 'Generation stopped.' }, aborted: true };
      return { error: { message: 'The network is unavailable. Check your connection and retry.' }, offline: true };
    }
    if (!response.ok) {
      let message = 'Atlas AI could not complete that request. Please retry.';
      try { message = (await response.json()).error || message; } catch { /* Keep friendly fallback. */ }
      return { error: { message }, status: response.status };
    }
    if (!response.body) return { error: { message: 'Atlas AI returned no response stream. Please retry.' } };
    const reader = response.body.getReader();
    const decoder = new TextDecoder();
    let buffer = '';
    let answer = '';
    let conversation = null;
    let streamError = null;
    const consume = (eventBlock) => {
      const line = eventBlock.split('\n').find((item) => item.startsWith('event: '));
      const dataLine = eventBlock.split('\n').find((item) => item.startsWith('data: '));
      if (!line || !dataLine) return;
      let data; try { data = JSON.parse(dataLine.slice(6)); } catch { return; }
      const event = line.slice(7);
      if (event === 'conversation') conversation = data;
      if (event === 'delta' && typeof data.text === 'string') { answer += data.text; onDelta?.(data.text); }
      if (event === 'error') streamError = data.error || 'Atlas AI could not save the answer.';
    };
    while (true) {
      const chunk = await reader.read();
      if (chunk.done) break;
      buffer += decoder.decode(chunk.value, { stream: true });
      const events = buffer.split('\n\n'); buffer = events.pop() || '';
      events.forEach(consume);
    }
    buffer += decoder.decode();
    if (buffer.trim()) consume(buffer);
    if (streamError) return { error: { message: streamError }, conversation, partial: answer };
    return { data: { conversation, message: { role: 'assistant', content: answer } } };
  }
  async function listConversations(query = '') {
    const api = await requireClient(); if (api.error) return api;
    let request = api.from('conversations').select('id,title,subject,level,created_at,updated_at,archived').eq('archived', false).order('updated_at', { ascending: false }).limit(100);
    if (query.trim()) request = request.ilike('title', `%${query.trim().slice(0, 80)}%`);
    return request;
  }
  async function loadMessages(id) { const api = await requireClient(); if (api.error) return api; return api.from('messages').select('id,conversation_id,user_id,role,content,created_at').eq('conversation_id', id).order('created_at', { ascending: true }).limit(500); }
  async function searchMessages(query) { const api = await requireClient(); if (api.error) return api; return api.from('messages').select('id,conversation_id,role,content,created_at').textSearch('search_vector', query.trim().slice(0, 120), { type: 'websearch', config: 'simple' }).order('created_at', { ascending: false }).limit(100); }
  async function renameConversation(id, title) { const api = await requireClient(); if (api.error) return api; return api.from('conversations').update({ title: String(title).trim().slice(0, 120) || 'New chat' }).eq('id', id); }
  async function deleteConversation(id) { const api = await requireClient(); if (api.error) return api; return api.from('conversations').delete().eq('id', id); }
  async function signIn(email, password) { if (client) return client.auth.signInWithPassword({ email, password }); return unavailable(); }
  async function signUp(email, password, displayName) { if (client) return client.auth.signUp({ email, password, options: { data: { display_name: displayName } } }); return unavailable(); }
  async function sendMagicLink(email, redirectTo) { if (client) return client.auth.signInWithOtp({ email, options: { emailRedirectTo: redirectTo } }); return unavailable(); }
  async function signInWithGoogle(redirectTo) { if (client) return client.auth.signInWithOAuth({ provider: 'google', options: { redirectTo } }); return unavailable(); }
  async function signInWithGitHub(redirectTo) { if (client) return client.auth.signInWithOAuth({ provider: 'github', options: { redirectTo } }); return unavailable(); }
  async function resetPassword(email, redirectTo) { if (client) return client.auth.resetPasswordForEmail(email, { redirectTo }); return unavailable(); }
  async function signOut() { if (client) return client.auth.signOut(); return unavailable(); }
  async function ensureExpectedUser(expectedUserId) {
    const api = await requireClient();
    if (api.error) return api;
    const { data, error } = await api.auth.getUser();
    if (error) return { error };
    if (!data?.user || data.user.id !== expectedUserId) return { error: { message: 'Your signed-in account changed. Please retry the progress sync.' } };
    return { api };
  }
  async function mergeGuestProgress(batch, expectedUserId) {
    const result = await ensureExpectedUser(expectedUserId);
    if (result.error) return result;
    return result.api.rpc('merge_guest_progress', { p_batch: batch });
  }
  async function confirmGuestProgress(batchIds, expectedUserId) {
    const result = await ensureExpectedUser(expectedUserId);
    if (result.error) return result;
    return result.api.from('account_merge_batches').select('batch_id').in('batch_id', batchIds);
  }
  async function completeValidatedQuiz(quizId, answers, clientId, durationSeconds, expectedUserId) {
    const result = await ensureExpectedUser(expectedUserId);
    if (result.error) return result;
    return result.api.rpc('complete_validated_quiz', {
      p_quiz_id: quizId,
      p_answers: answers,
      p_client_id: clientId,
      p_duration_seconds: durationSeconds
    });
  }
  async function getDailyChallenge(expectedUserId) {
    const result = await ensureExpectedUser(expectedUserId);
    if (result.error) return result;
    return result.api.rpc('get_daily_challenge');
  }
  async function completeDailyChallenge(answers, challengeDate, expectedUserId) {
    const result = await ensureExpectedUser(expectedUserId);
    if (result.error) return result;
    return result.api.rpc('complete_daily_challenge', { p_answers: answers, p_challenge_date: challengeDate });
  }
  async function loadEngagementSummary(expectedUserId) {
    const result = await ensureExpectedUser(expectedUserId);
    if (result.error) return result;
    return result.api.rpc('get_engagement_summary');
  }
  async function saveEngagementPreferences(preferences, expectedUserId) {
    const result = await ensureExpectedUser(expectedUserId);
    if (result.error) return result;
    return result.api.from('notification_prefs').upsert({
      user_id: expectedUserId,
      daily_goal: Math.min(50, Math.max(5, Math.round(Number(preferences.daily_goal) || 10))),
      daily_reminder_enabled: Boolean(preferences.daily_reminder_enabled),
      reminder_time: preferences.reminder_time || '18:00',
      timezone: 'Africa/Nairobi',
      quiet_start: preferences.quiet_start || '21:00',
      quiet_end: preferences.quiet_end || '08:00',
      weekly_email_enabled: Boolean(preferences.email_enabled),
      in_app_enabled: Boolean(preferences.in_app_enabled),
      push_enabled: Boolean(preferences.push_enabled),
      email_enabled: Boolean(preferences.email_enabled)
    }, { onConflict: 'user_id' });
  }
  async function saveExamPlan(plan, expectedUserId) {
    const result = await ensureExpectedUser(expectedUserId);
    if (result.error) return result;
    if (!plan) return result.api.from('exam_plans').delete().eq('user_id', expectedUserId);
    return result.api.from('exam_plans').upsert({
      user_id: expectedUserId,
      subject: String(plan.subject || '').trim().slice(0, 120),
      exam_date: plan.examDate,
      daily_target: Math.min(50, Math.max(5, Math.round(Number(plan.dailyTarget) || 10))),
      target_questions: Math.min(2000, Math.max(5, Math.round(Number(plan.targetQuestions) || 100))),
      topics: Array.isArray(plan.topics) ? plan.topics.slice(0, 100) : []
    }, { onConflict: 'user_id' });
  }
  async function exportMyData(expectedUserId) {
    const result = await ensureExpectedUser(expectedUserId);
    if (result.error) return result;
    const api = result.api;
    const [profile, attempts, questionStats, streaks, preferences, challenges, badges, examPlan] = await Promise.all([
      api.from('profiles').select('id,display_name,country_code,preferences,learning_state').maybeSingle(),
      api.from('quiz_attempts').select('quiz_id,title,category,score,total_questions,completed_at,verified').order('completed_at', { ascending: false }).limit(1000),
      api.from('question_stats').select('question_id,attempts,correct,incorrect,verified,last_answered_at,next_review_at').limit(5000),
      api.from('streaks').select('activity_date,activity_count,verified').order('activity_date', { ascending: false }).limit(1000),
      api.from('notification_prefs').select('daily_goal,daily_reminder_enabled,reminder_time,timezone,quiet_start,quiet_end,in_app_enabled,push_enabled,email_enabled').maybeSingle(),
      api.from('daily_challenges').select('challenge_date,score,completed_at').order('challenge_date', { ascending: false }).limit(1000),
      api.from('user_achievements').select('earned_at,achievements(slug,name,description)').limit(500),
      api.from('exam_plans').select('subject,exam_date,daily_target,target_questions,topics,updated_at').maybeSingle()
    ]);
    const failed = [profile, attempts, questionStats, streaks, preferences, challenges, badges, examPlan].find(item => item.error);
    if (failed) return { error: failed.error };
    return {
      data: {
        profile: profile.data,
        attempts: attempts.data || [],
        questionStats: questionStats.data || [],
        streaks: streaks.data || [],
        preferences: preferences.data,
        dailyChallenges: challenges.data || [],
        badges: badges.data || [],
        examPlan: examPlan.data
      },
      error: null
    };
  }
  async function loadAccountSnapshot() {
    const api = await requireClient();
    if (api.error) return api;
    const results = await Promise.all([
      api.from('profiles').select('id,display_name,avatar_url,country_code,preferences,learning_state').maybeSingle(),
      api.from('quiz_attempts').select('client_id,quiz_id,title,category,score,total_questions,duration_seconds,xp,premium_quiz,answers,completed_at,verified').order('completed_at', { ascending: false }).limit(500),
      api.from('question_stats').select('source_id,question_id,attempts,correct,incorrect,verified,correct_streak,review_interval_days,last_answered_at,next_review_at').eq('verified', true).limit(2000),
      api.from('streaks').select('source_id,activity_date,activity_count,verified').order('activity_date', { ascending: false }).limit(400),
      api.from('notification_prefs').select('daily_goal,daily_reminder_enabled,reminder_time,timezone,quiet_start,quiet_end,weekly_email_enabled,in_app_enabled,push_enabled,email_enabled').maybeSingle(),
      api.rpc('get_engagement_summary'),
      api.from('daily_challenges').select('challenge_date,score,completed_at').order('challenge_date', { ascending: false }).limit(100)
    ]);
    const failed = results.find(result => result.error);
    if (failed) return { error: failed.error };
    return {
      data: {
        profile: results[0].data,
        attempts: results[1].data || [],
        questionStats: results[2].data || [],
        streaks: results[3].data || [],
        notificationPreferences: results[4].data,
        engagementSummary: results[5].data || null,
        dailyChallenges: results[6].data || []
      },
      error: null
    };
  }
  async function loadLearningContent() {
    const api = await requireClient();
    if (api.error) return api;
    const [subjects, courses, topics, materials, references] = await Promise.all([
      api.from('subjects').select('id,slug,name,description,visibility').order('name').limit(500),
      api.from('courses').select('id,subject_id,slug,name,description,visibility').order('name').limit(1000),
      api.from('topics').select('id,course_id,slug,name,description,visibility,sort_order').order('sort_order').limit(2000),
      api.from('topic_materials').select('id,topic_id,material_type,title,body,visibility,sort_order').order('sort_order').limit(3000),
      api.from('content_references').select('id,topic_id,title,author_or_institution,publisher,section,source_url,review_status').eq('review_status', 'approved').order('title').limit(1000)
    ]);
    const failed = [subjects, courses, topics, materials, references].find(result => result.error);
    if (failed) return { error: failed.error };
    return { data: { subjects: subjects.data || [], courses: courses.data || [], topics: topics.data || [], materials: materials.data || [], references: references.data || [] }, error: null };
  }
  async function deleteMyLearningData() {
    const api = await requireClient();
    if (api.error) return api;
    return api.rpc('delete_my_learning_data');
  }
  window.AtlasCloud = Object.freeze({
    isConfigured: () => Boolean(client),
    getConfigStatus: () => config.status,
    getClient: () => client,
    authReady,
    getSession,
    getUser,
    onAuthStateChange,
    sendMessage,
    listConversations,
    loadMessages,
    searchMessages,
    renameConversation,
    deleteConversation,
    signIn,
    signUp,
    sendMagicLink,
    signInWithGoogle,
    signInWithGitHub,
    resetPassword,
    signOut,
    completeValidatedQuiz,
    getDailyChallenge,
    completeDailyChallenge,
    loadEngagementSummary,
    saveEngagementPreferences,
    saveExamPlan,
    exportMyData,
    mergeGuestProgress,
    confirmGuestProgress,
    loadAccountSnapshot,
    loadLearningContent,
    deleteMyLearningData
  });
})();
