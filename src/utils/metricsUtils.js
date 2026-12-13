/**
 * Universal unique video identifier across all tracks and subjects.
 * Synchronizes completion state across full, core, and selected views.
 */
export function getItemKey(item) {
  return item['Video url'] || `${item.Subject}_${item.Index}`;
}

/**
 * Computes raw and completed breakdown metrics for a subject list.
 */
export function getSubjectStats(list, completedMap = {}, playbackSpeed = 1.5) {
  if (!list || !list.length) {
    return {
      totalVideos: 0,
      totalHours: 0,
      remainingTotalHours: 0,
      completedTotalVideos: 0,
      coreVideos: 0,
      coreHours: 0,
      remainingCoreHours: 0,
      completedCoreVideos: 0,
      optVideos: 0,
      optHours: 0,
      remainingOptHours: 0,
      completedOptVideos: 0,
      selectedVideos: 0,
      selectedHours: 0,
      remainingSelectedHours: 0,
      completedSelectedVideos: 0,
      remVideos: 0,
      remHours: 0,
      completionRate: 0
    };
  }

  const totalVideos = list.length;
  const totalMinutes = list.reduce((acc, v) => acc + (v.Duration || 0), 0);

  const coreVideos = list.filter((v) => v.Status === 'Core');
  const coreMinutes = coreVideos.reduce((acc, v) => acc + (v.Duration || 0), 0);

  const optVideos = list.filter((v) => v.Status === 'Optional');
  const optMinutes = optVideos.reduce((acc, v) => acc + (v.Duration || 0), 0);

  const remVideos = list.filter((v) => v.Status === 'Removed');
  const remMinutes = remVideos.reduce((acc, v) => acc + (v.Duration || 0), 0);

  const selectedVideos = list.filter((v) => v.Status === 'Core' || v.Status === 'Optional');
  const selectedMinutes = selectedVideos.reduce((acc, v) => acc + (v.Duration || 0), 0);

  // Completed counts & minutes using unified video key
  const completedTotalVideos = list.filter((v) => !!completedMap[getItemKey(v)]);
  const completedTotalMinutes = completedTotalVideos.reduce((acc, v) => acc + (v.Duration || 0), 0);
  const remainingTotalMinutes = Math.max(0, totalMinutes - completedTotalMinutes);

  const completedCoreVideos = coreVideos.filter((v) => !!completedMap[getItemKey(v)]);
  const completedCoreMinutes = completedCoreVideos.reduce((acc, v) => acc + (v.Duration || 0), 0);
  const remainingCoreMinutes = Math.max(0, coreMinutes - completedCoreMinutes);

  const completedOptVideos = optVideos.filter((v) => !!completedMap[getItemKey(v)]);
  const completedOptMinutes = completedOptVideos.reduce((acc, v) => acc + (v.Duration || 0), 0);
  const remainingOptMinutes = Math.max(0, optMinutes - completedOptMinutes);

  const completedSelectedVideos = selectedVideos.filter((v) => !!completedMap[getItemKey(v)]);
  const completedSelectedMinutes = completedSelectedVideos.reduce((acc, v) => acc + (v.Duration || 0), 0);
  const remainingSelectedMinutes = Math.max(0, selectedMinutes - completedSelectedMinutes);

  return {
    totalVideos,
    totalHours: totalMinutes / 60,
    remainingTotalHours: remainingTotalMinutes / (60 * playbackSpeed),
    completedTotalVideos: completedTotalVideos.length,

    coreVideos: coreVideos.length,
    coreHours: coreMinutes / 60,
    remainingCoreHours: remainingCoreMinutes / (60 * playbackSpeed),
    completedCoreVideos: completedCoreVideos.length,

    optVideos: optVideos.length,
    optHours: optMinutes / 60,
    remainingOptHours: remainingOptMinutes / (60 * playbackSpeed),
    completedOptVideos: completedOptVideos.length,

    selectedVideos: selectedVideos.length,
    selectedHours: selectedMinutes / 60,
    remainingSelectedHours: remainingSelectedMinutes / (60 * playbackSpeed),
    completedSelectedVideos: completedSelectedVideos.length,

    remVideos: remVideos.length,
    remHours: remMinutes / 60,

    completionRate: totalVideos > 0 ? (completedTotalVideos.length / totalVideos) * 100 : 0
  };
}

/**
 * Calculates dynamic progress, remaining hours, and color-coded study pace
 * for any given subject and study track (Selected, Core, Full, Optional, Removed).
 */
export function getTrackMetrics(stats, daysLeft, mode = 'study', playbackSpeed = 1.5) {
  let totalVids = stats.selectedVideos;
  let completedVids = stats.completedSelectedVideos;
  let remainingHrs = stats.remainingSelectedHours;
  let totalHrs = stats.selectedHours;
  let trackName = 'Selected Track';
  let trackBadge = 'badge-module';

  if (mode === 'core') {
    totalVids = stats.coreVideos;
    completedVids = stats.completedCoreVideos;
    remainingHrs = stats.remainingCoreHours;
    totalHrs = stats.coreHours;
    trackName = 'Core Track';
    trackBadge = 'badge-supply';
  } else if (mode === 'original') {
    totalVids = stats.totalVideos;
    completedVids = stats.completedTotalVideos;
    remainingHrs = stats.remainingTotalHours;
    totalHrs = stats.totalHours;
    trackName = 'Full Track';
    trackBadge = 'badge-core';
  } else if (mode === 'optional') {
    totalVids = stats.optVideos;
    completedVids = stats.completedOptVideos;
    remainingHrs = stats.remainingOptHours;
    totalHrs = stats.optHours;
    trackName = 'Optional Track';
    trackBadge = 'badge-optional';
  } else if (mode === 'removed') {
    totalVids = stats.remVideos;
    completedVids = 0;
    remainingHrs = stats.remHours / playbackSpeed;
    totalHrs = stats.remHours;
    trackName = 'Removed Cut';
    trackBadge = 'badge-critical';
  }

  const rate = totalVids > 0 ? (completedVids / totalVids) * 100 : 0;
  const completedHrs = Math.max(0, totalHrs - remainingHrs);
  const hoursRate = totalHrs > 0 ? (completedHrs / totalHrs) * 100 : 0;
  const safeDays = daysLeft > 0 ? daysLeft : 1;
  const pace = remainingHrs / safeDays;

  let paceColor = '#4ade80'; // Green: <= 3.5 hrs/day
  let stress = 'Comfortable Pace';
  let hasWarning = false;

  if (pace > 12.0) {
    paceColor = '#f87171'; // Red: >= 12.0 hrs/day
    stress = 'Extreme Crunch / Overload';
    hasWarning = true;
  } else if (pace > 6.5) {
    paceColor = '#fb923c'; // Orange: 6.5 - 11.9 hrs/day
    stress = 'Intensive Study';
    hasWarning = false;
  } else if (pace > 3.5) {
    paceColor = '#facc15'; // Yellow: 3.5 - 6.5 hrs/day
    stress = 'Moderate Pace';
    hasWarning = false;
  }

  return {
    totalVids,
    completedVids,
    completedHrs,
    remainingHrs,
    totalHrs,
    trackName,
    trackBadge,
    rate,
    hoursRate,
    pace,
    paceColor,
    stress,
    hasWarning
  };
}

/**
 * Formats a Date into IST YYYY-MM-DD key.
 */
export function getISTDateKey(ts = Date.now()) {
  const d = new Date(ts);
  const ist = new Date(d.getTime() + 5.5 * 60 * 60 * 1000);
  return ist.toISOString().slice(0, 10);
}

/**
 * Formats a future date N days from today as "Dec 28" or "Jan 5".
 */
function formatEtaDate(daysFromNow) {
  const target = new Date(Date.now() + daysFromNow * 86400000);
  return target.toLocaleDateString('en-US', { month: 'short', day: 'numeric' });
}

/**
 * Computes today's progress, observed daily pace (hrs/day & vids/day),
 * and predicted completion date for a list of videos.
 */
export function computePaceAndPrediction(list = [], completedMap = {}, completionLog = {}, daysLeft = 1) {
  const totalMins = list.reduce((acc, v) => acc + (v.Duration || 0), 0);
  const completedList = list.filter((v) => !!completedMap[getItemKey(v)]);
  const completedMins = completedList.reduce((acc, v) => acc + (v.Duration || 0), 0);
  const remainingHrs = Math.max(0, (totalMins - completedMins) / 60);

  const todayKey = getISTDateKey();
  let todayMins = 0;
  let todayVids = 0;
  let loggedMins = 0;
  let loggedVids = 0;
  const activeDaySet = new Set();

  completedList.forEach((v) => {
    const key = getItemKey(v);
    const ts = completionLog[key];
    if (ts) {
      const dayKey = getISTDateKey(ts);
      activeDaySet.add(dayKey);
      loggedMins += v.Duration || 0;
      loggedVids += 1;
      if (dayKey === todayKey) {
        todayMins += v.Duration || 0;
        todayVids += 1;
      }
    }
  });

  const activeDays = activeDaySet.size;
  const avgHrsPerDay = activeDays > 0 ? loggedMins / 60 / activeDays : 0;
  const avgVidsPerDay = activeDays > 0 ? loggedVids / activeDays : 0;

  if (list.length > 0 && remainingHrs <= 0.01) {
    return {
      todayHrs: todayMins / 60,
      todayVids,
      activeDays,
      avgHrsPerDay,
      avgVidsPerDay,
      remainingHrs: 0,
      predictedDays: 0,
      etaDateLabel: 'Completed',
      onTrack: true,
      hasLivePace: activeDays > 0
    };
  }

  let predictedDays = null;
  let etaDateLabel = null;
  let onTrack = null;

  if (avgHrsPerDay > 0) {
    predictedDays = Math.max(1, Math.ceil(remainingHrs / avgHrsPerDay));
    etaDateLabel = formatEtaDate(predictedDays);
    onTrack = predictedDays <= Math.max(1, daysLeft);
  }

  return {
    todayHrs: todayMins / 60,
    todayVids,
    activeDays,
    avgHrsPerDay,
    avgVidsPerDay,
    remainingHrs,
    predictedDays,
    etaDateLabel,
    onTrack,
    hasLivePace: activeDays > 0,
    proj3hDays: Math.ceil(remainingHrs / 3),
    proj5hDays: Math.ceil(remainingHrs / 5)
  };
}

/**
 * Computes combined duration, watched hours, today's output, and overall ETA
 * across all active playlist subjects.
 */
export function computeOverallPrediction(playlistSubjects = [], completedMap = {}, completionLog = {}) {
  const allVideos = playlistSubjects.flatMap((s) => s.list || []);
  const maxDaysLeft = playlistSubjects.reduce((max, s) => Math.max(max, s.daysLeft || 0), 1);

  const totalHrs = allVideos.reduce((acc, v) => acc + (v.Duration || 0), 0) / 60;
  const completedHrs =
    allVideos
      .filter((v) => !!completedMap[getItemKey(v)])
      .reduce((acc, v) => acc + (v.Duration || 0), 0) / 60;
  const hoursRate = totalHrs > 0 ? (completedHrs / totalHrs) * 100 : 0;

  const pace = computePaceAndPrediction(allVideos, completedMap, completionLog, maxDaysLeft);

  return {
    totalHrs,
    completedHrs,
    hoursRate,
    ...pace
  };
}

/**
 * Computes per-module duration & video completion breakdown for a subject's playlist.
 */
export function computeModuleBreakdown(list = [], completedMap = {}) {
  const map = new Map();

  list.forEach((v) => {
    const mod = v.Module || 'General';
    if (!map.has(mod)) {
      map.set(mod, { module: mod, totalVids: 0, completedVids: 0, totalMins: 0, completedMins: 0 });
    }
    const entry = map.get(mod);
    entry.totalVids += 1;
    entry.totalMins += v.Duration || 0;
    if (completedMap[getItemKey(v)]) {
      entry.completedVids += 1;
      entry.completedMins += v.Duration || 0;
    }
  });

  return Array.from(map.values()).map((m) => ({
    ...m,
    totalHrs: m.totalMins / 60,
    completedHrs: m.completedMins / 60,
    remainingHrs: Math.max(0, (m.totalMins - m.completedMins) / 60),
    rate: m.totalMins > 0 ? (m.completedMins / m.totalMins) * 100 : 0
  }));
}

/**
 * Aggregates completed videos by IST date (YYYY-MM-DD) for daily watch history.
 */
export function computeDailyHistory(playlistSubjects = [], completedMap = {}, completionLog = {}) {
  const dayMap = new Map();

  playlistSubjects.forEach((sub) => {
    (sub.list || []).forEach((v) => {
      const key = getItemKey(v);
      const ts = completionLog[key];
      if (!completedMap[key] || !ts) return;

      const dateKey = getISTDateKey(ts);
      if (!dayMap.has(dateKey)) {
        dayMap.set(dateKey, { dateKey, totalMins: 0, totalVids: 0, bySubject: {} });
      }
      const entry = dayMap.get(dateKey);
      entry.totalMins += v.Duration || 0;
      entry.totalVids += 1;
      entry.bySubject[sub.shortName] = (entry.bySubject[sub.shortName] || 0) + 1;
    });
  });

  return Array.from(dayMap.values())
    .sort((a, b) => b.dateKey.localeCompare(a.dateKey))
    .map((d) => ({
      ...d,
      totalHrs: d.totalMins / 60
    }));
}
