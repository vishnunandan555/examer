/**
 * Returns the current date/time normalized to IST.
 */
export function getCurrentIST() {
  const now = new Date();
  return now.getFullYear() >= 2026 ? now : new Date('2026-12-13T15:00:00+05:30');
}

/**
 * Checks whether an exam is completed.
 * 2024 Scheme Forenoon exams conclude at 12:30 PM (12:30) IST on the exam day.
 */
export function isExamCompleted(dateStr) {
  if (!dateStr) return false;
  const current = getCurrentIST();
  const cutoff = new Date(`${dateStr}T12:30:00+05:30`);
  return current.getTime() >= cutoff.getTime();
}

/**
 * Returns a comprehensive, dynamic countdown object to the exam session.
 * Forenoon exams begin at 9:30 AM (09:30 IST) and conclude at 12:30 PM (12:30 IST).
 */
export function getExamCountdown(dateStr) {
  if (!dateStr) {
    return {
      totalMs: 0,
      totalHours: 0,
      fractionalDays: 0,
      days: 0,
      hours: 0,
      minutes: 0,
      isCompleted: false,
      isLive: false,
      badgeText: '--',
      formatted: '--'
    };
  }

  const current = getCurrentIST();
  const examStart = new Date(`${dateStr}T09:30:00+05:30`);
  const examEnd = new Date(`${dateStr}T12:30:00+05:30`);

  // Past 12:30 PM on exam day -> Concluded
  if (current.getTime() >= examEnd.getTime()) {
    return {
      totalMs: 0,
      totalHours: 0,
      fractionalDays: 0,
      days: 0,
      hours: 0,
      minutes: 0,
      isCompleted: true,
      isLive: false,
      badgeText: 'DONE',
      formatted: 'Exam Concluded'
    };
  }

  // Between 9:30 AM and 12:30 PM on exam day -> Live session
  if (current.getTime() >= examStart.getTime() && current.getTime() < examEnd.getTime()) {
    const remLiveMins = Math.max(1, Math.floor((examEnd.getTime() - current.getTime()) / (1000 * 60)));
    return {
      totalMs: 0,
      totalHours: 0,
      fractionalDays: 0,
      days: 0,
      hours: 0,
      minutes: remLiveMins,
      isCompleted: false,
      isLive: true,
      badgeText: 'LIVE',
      formatted: `Live (Ends in ${remLiveMins}m)`
    };
  }

  const diffMs = Math.max(0, examStart.getTime() - current.getTime());
  const totalMinutes = Math.floor(diffMs / (1000 * 60));
  const totalHours = diffMs / (1000 * 60 * 60);
  const fractionalDays = Number((totalHours / 24).toFixed(1));
  const days = Math.floor(totalHours / 24);
  const remHours = Math.floor(totalHours % 24);
  const minutes = Math.floor(totalMinutes % 60);
  const seconds = Math.floor((diffMs % (1000 * 60)) / 1000);

  let badgeText = '';
  let formatted = '';

  if (totalHours >= 48) {
    badgeText = `${fractionalDays}d`;
    formatted = `${days}d ${remHours}h left`;
  } else if (totalHours >= 24) {
    badgeText = `${fractionalDays}d`;
    formatted = `${days}d ${remHours}h ${minutes}m left`;
  } else if (totalHours >= 1) {
    badgeText = `${Math.floor(totalHours)}h`;
    formatted = `${Math.floor(totalHours)}h ${minutes}m ${seconds}s left`;
  } else {
    badgeText = `${Math.max(1, minutes)}m`;
    formatted = `${Math.max(1, minutes)}m ${seconds}s left`;
  }

  return {
    totalMs: diffMs,
    totalHours,
    fractionalDays,
    days,
    hours: remHours,
    minutes,
    isCompleted: false,
    isLive: false,
    badgeText,
    formatted
  };
}

/**
 * Calculates remaining days from today to the given exam date string (YYYY-MM-DD).
 */
export function getDaysLeft(dateStr) {
  const cd = getExamCountdown(dateStr);
  if (cd.isCompleted) return 0;
  return Math.max(0.5, cd.fractionalDays);
}

/**
 * Finds the next upcoming actionable uncompleted exam from the timetable.
 */
export function getNextUpcomingExam(timetable = []) {
  for (const item of timetable) {
    if (!item.isLightCourse && item.status !== 'completed' && !isExamCompleted(item.date)) {
      return item;
    }
  }
  return null;
}

/**
 * Formats hours into mins (< 1 hr), hrs, or Days depending on user preference.
 */
export function formatTime(hours, timeUnitMode = 'hrs') {
  if (hours === undefined || hours === null || isNaN(hours) || hours <= 0) return '0 mins';
  if (hours < 1) {
    return `${Math.max(1, Math.round(hours * 60))} mins`;
  }
  if (timeUnitMode === 'days' && hours > 12.0) {
    return `${(hours / 24).toFixed(1)} Days`;
  }
  return `${hours.toFixed(1)} hrs`;
}

/**
 * Compact duration formatter for hours: shows minutes (< 1 hr) as "45m" or hours as "1.5h".
 */
export function formatShortDuration(hours) {
  if (hours === undefined || hours === null || isNaN(hours) || hours <= 0) return '0m';
  if (hours < 1) {
    return `${Math.max(1, Math.round(hours * 60))}m`;
  }
  return `${hours.toFixed(1)}h`;
}

/**
 * Compact duration formatter for video minutes: shows "< 60m" as "45m", ">= 60m" as "1.3h".
 */
export function formatDurationMinutes(minutes) {
  if (minutes === undefined || minutes === null || isNaN(minutes) || minutes <= 0) return '0m';
  if (minutes < 60) {
    return `${Math.max(1, Math.round(minutes))}m`;
  }
  return `${(minutes / 60).toFixed(1)}h`;
}
