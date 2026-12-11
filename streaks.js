(() => {
  const TIME_ZONE = 'Africa/Nairobi';
  const DAY_MS = 86_400_000;

  function nairobiDateKey(value = new Date()) {
    const date = value instanceof Date ? value : new Date(value);
    if (!Number.isFinite(date.getTime())) return '';
    const parts = new Intl.DateTimeFormat('en-CA', {
      timeZone: TIME_ZONE, year: 'numeric', month: '2-digit', day: '2-digit'
    }).formatToParts(date);
    const part = type => parts.find(item => item.type === type)?.value || '';
    return `${part('year')}-${part('month')}-${part('day')}`;
  }

  function shiftDay(key, amount) {
    if (!/^\d{4}-\d{2}-\d{2}$/.test(key)) return '';
    const date = new Date(`${key}T12:00:00Z`);
    date.setTime(date.getTime() + amount * DAY_MS);
    return date.toISOString().slice(0, 10);
  }

  function weekKey(key) {
    const date = new Date(`${key}T12:00:00Z`);
    const mondayOffset = (date.getUTCDay() + 6) % 7;
    return shiftDay(key, -mondayOffset);
  }

  function validDates(values) {
    return [...new Set((values || []).map(value => {
      if (typeof value === 'string' && /^\d{4}-\d{2}-\d{2}$/.test(value)) return value;
      return nairobiDateKey(value);
    }).filter(Boolean))].sort();
  }

  function calculateStreaks(activityDates, now = new Date(), usedFreezeWeeks = []) {
    const dates = validDates(activityDates);
    const active = new Set(dates);
    const used = new Set(usedFreezeWeeks);
    const today = nairobiDateKey(now);
    const yesterday = shiftDay(today, -1);
    let freezeApplied = false;
    let freezeDate = '';
    let current = 0;
    let cursor = active.has(today) ? today : yesterday;

    while (cursor && (active.has(cursor) || (() => {
      const week = weekKey(cursor);
      if (freezeApplied || used.has(week) || !active.has(shiftDay(cursor, -1))) return false;
      freezeApplied = true;
      freezeDate = cursor;
      used.add(week);
      return true;
    })())) {
      current += 1;
      cursor = shiftDay(cursor, -1);
    }

    let longest = 0;
    let run = 0;
    let previous = '';
    const longUsed = new Set(usedFreezeWeeks);
    for (const date of dates) {
      if (!previous) {
        run = 1;
      } else {
        const gap = Math.round((Date.parse(`${date}T12:00:00Z`) - Date.parse(`${previous}T12:00:00Z`)) / DAY_MS);
        const missed = shiftDay(previous, 1);
        const week = weekKey(missed);
        if (gap === 1) run += 1;
        else if (gap === 2 && !longUsed.has(week)) {
          run += 2;
          longUsed.add(week);
        } else run = 1;
      }
      longest = Math.max(longest, run);
      previous = date;
    }
    return {
      current,
      longest,
      today,
      atRisk: current > 0 && !active.has(today),
      freezeApplied,
      freezeDate,
      freezeWeeks: [...used]
    };
  }

  globalThis.AtlasStreaks = Object.freeze({ TIME_ZONE, nairobiDateKey, shiftDay, weekKey, calculateStreaks });
})();
