(() => {
  function welcomeMessage({ name, subject, streak = 0, goalTarget = 0, examDays = null, hour = new Date().getHours(), random = Math.random } = {}) {
    const learner = String(name || '').trim() || 'learner';
    const focus = String(subject || '').trim() || 'your next subject';
    const normalizedStreak = Math.max(0, Number(streak) || 0);
    const normalizedGoal = Math.max(0, Number(goalTarget) || 0);
    const messages = [];
    if (Number.isInteger(examDays) && examDays >= 0) {
      messages.push(`${learner}, your ${focus} exam is ${examDays === 0 ? 'today' : `in ${examDays} day${examDays === 1 ? '' : 's'}`}. Let’s make a little progress.`);
    }
    if (normalizedStreak > 0) {
      messages.push(`Welcome back, ${learner}. Ready for ${focus}? You have a ${normalizedStreak}-day streak.`);
      messages.push(`${normalizedStreak} days of showing up, ${learner}. Let’s keep ${focus} feeling manageable.`);
    }
    if (hour < 12) messages.push(`Good morning, ${learner}. A few calm minutes with ${focus}?`);
    else if (hour < 18) messages.push(`Hi ${learner}. Ready to explore ${focus} at your own pace?`);
    else messages.push(`Good evening, ${learner}. There’s still time for one small step in ${focus}.`);
    if (normalizedGoal > 0) messages.push(`Your daily goal is ${normalizedGoal} questions. Start with one and see how it goes, ${learner}.`);
    const sample = Number(random());
    const index = Math.max(0, Math.min(messages.length - 1, Math.floor(sample * messages.length)));
    return messages[index];
  }

  const api = Object.freeze({ welcomeMessage });
  if (typeof window !== 'undefined') window.AtlasWelcomeMessages = api;
  if (typeof module !== 'undefined' && module.exports) module.exports = api;
})();
