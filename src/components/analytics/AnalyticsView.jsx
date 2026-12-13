import React, { useState, useMemo } from 'react';
import {
  BarChart3,
  TrendingUp,
  Clock,
  CheckCircle2,
  Calendar,
  ArrowRight,
  ChevronDown,
  ChevronUp,
  Sliders,
  AlertTriangle
} from 'lucide-react';
import { formatShortDuration, formatTime, getExamCountdown } from '../../utils/timeUtils';
import { computeModuleBreakdown, computeDailyHistory, getISTDateKey } from '../../utils/metricsUtils';

const PACE_PRESETS = [2, 3, 4, 5, 6, 8];

function formatFutureDate(daysFromNow) {
  const target = new Date(Date.now() + Math.max(0, daysFromNow) * 86400000);
  return target.toLocaleDateString('en-US', { month: 'short', day: 'numeric' });
}

export default function AnalyticsView({
  playlistSubjects = [],
  overallPrediction,
  completedMap = {},
  completionLog = {},
  lastUpdatedDisplay,
  onNavigate
}) {
  const [simHoursPerDay, setSimHoursPerDay] = useState(4);
  const [expandedModules, setExpandedModules] = useState({ dbms: true, os: false, coa: false });

  const p = overallPrediction || {
    totalHrs: 0,
    completedHrs: 0,
    hoursRate: 0,
    remainingHrs: 0,
    todayHrs: 0,
    todayVids: 0,
    activeDays: 0,
    avgHrsPerDay: 0,
    avgVidsPerDay: 0,
    predictedDays: null,
    etaDateLabel: null,
    hasLivePace: false,
    proj3hDays: 0,
    proj5hDays: 0
  };

  const totalVids = playlistSubjects.reduce((acc, s) => acc + (s.metrics?.totalVids || 0), 0);
  const completedVids = playlistSubjects.reduce((acc, s) => acc + (s.metrics?.completedVids || 0), 0);
  const videoRate = totalVids > 0 ? (completedVids / totalVids) * 100 : 0;

  const dailyHistory = useMemo(
    () => computeDailyHistory(playlistSubjects, completedMap, completionLog),
    [playlistSubjects, completedMap, completionLog]
  );

  const todayKey = getISTDateKey();

  const simTotalDays = p.remainingHrs > 0 ? Math.ceil(p.remainingHrs / simHoursPerDay) : 0;
  const simFinishDate = formatFutureDate(simTotalDays);

  const toggleModules = (id) => {
    setExpandedModules((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '1.15rem' }}>
      {/* 1. Overall Analytics Header */}
      <div className="card" style={{ padding: '1.15rem' }}>
        <div
          className="mobile-center-col"
          style={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            marginBottom: '0.85rem',
            flexWrap: 'wrap',
            gap: '0.5rem'
          }}
        >
          <div>
            <h2 className="mobile-center-row" style={{ fontSize: '1.08rem', fontWeight: 800, display: 'flex', alignItems: 'center', gap: '0.45rem', margin: 0 }}>
              <BarChart3 size={18} color="var(--accent-blue)" /> Progress Analytics &amp; Completion Predictions
            </h2>
            <p style={{ color: 'var(--text-muted)', fontSize: '0.76rem', margin: '0.2rem 0 0' }}>
              Overall and per-subject duration tracking, daily watch velocity, and live ETA projections.
            </p>
          </div>
          <span className="badge badge-optional mono">UPDATED: {lastUpdatedDisplay}</span>
        </div>

        {/* Overall Progress Bar */}
        <div style={{ marginBottom: '1rem' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.76rem', marginBottom: '0.3rem', flexWrap: 'wrap', gap: '0.25rem' }}>
            <span style={{ color: 'var(--text-muted)' }}>
              Overall Duration: <strong style={{ color: 'var(--text-main)' }}>{formatShortDuration(p.completedHrs)}</strong> /{' '}
              {formatShortDuration(p.totalHrs)} ({completedVids}/{totalVids} videos)
            </span>
            <span className="mono" style={{ color: 'var(--accent-blue)', fontWeight: 700 }}>
              {p.hoursRate.toFixed(1)}% by duration
            </span>
          </div>
          <div style={{ height: '8px', background: 'var(--bg-active)', borderRadius: '4px', overflow: 'hidden' }}>
            <div style={{ width: `${p.hoursRate}%`, background: 'var(--accent-blue)', height: '100%', transition: 'width 0.3s ease' }} />
          </div>
        </div>

        {/* 4 Overall KPI Cards */}
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(min(210px, 100%), 1fr))', gap: '0.75rem' }}>
          <div className="card" style={{ backgroundColor: 'var(--bg-overlay)', padding: '0.85rem', border: '1px solid var(--border-subtle)' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '0.25rem' }}>
              <span style={{ fontSize: '0.72rem', color: 'var(--text-dim)' }}>Remaining Watch Time</span>
              <Clock size={15} color="var(--accent-blue)" />
            </div>
            <div style={{ fontSize: '1.2rem', fontWeight: 800, color: 'var(--accent-blue)' }} className="mono">
              {formatTime(p.remainingHrs)}
            </div>
            <div style={{ fontSize: '0.71rem', color: 'var(--text-muted)', marginTop: '0.15rem' }}>
              {totalVids - completedVids} videos left ({videoRate.toFixed(1)}% count done)
            </div>
          </div>

          <div className="card" style={{ backgroundColor: 'var(--bg-overlay)', padding: '0.85rem', border: '1px solid var(--border-subtle)' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '0.25rem' }}>
              <span style={{ fontSize: '0.72rem', color: 'var(--text-dim)' }}>Today&apos;s Output</span>
              <CheckCircle2 size={15} color="var(--accent-green)" />
            </div>
            <div style={{ fontSize: '1.2rem', fontWeight: 800, color: 'var(--accent-green)' }} className="mono">
              +{formatShortDuration(p.todayHrs)}
            </div>
            <div style={{ fontSize: '0.71rem', color: 'var(--text-muted)', marginTop: '0.15rem' }}>
              {p.todayVids} video{p.todayVids === 1 ? '' : 's'} ticked today
            </div>
          </div>

          <div className="card" style={{ backgroundColor: 'var(--bg-overlay)', padding: '0.85rem', border: '1px solid var(--border-subtle)' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '0.25rem' }}>
              <span style={{ fontSize: '0.72rem', color: 'var(--text-dim)' }}>Observed Daily Pace</span>
              <TrendingUp size={15} color="var(--accent-yellow)" />
            </div>
            <div style={{ fontSize: '1.2rem', fontWeight: 800, color: 'var(--accent-yellow)' }} className="mono">
              {p.hasLivePace ? `${formatShortDuration(p.avgHrsPerDay)}/day` : 'No data yet'}
            </div>
            <div style={{ fontSize: '0.71rem', color: 'var(--text-muted)', marginTop: '0.15rem' }}>
              {p.hasLivePace
                ? `${p.avgVidsPerDay.toFixed(1)} vids/day across ${p.activeDays} active day${p.activeDays === 1 ? '' : 's'}`
                : 'Tick your first video to start tracking'}
            </div>
          </div>

          <div className="card" style={{ backgroundColor: 'var(--bg-overlay)', padding: '0.85rem', border: '1px solid var(--border-subtle)' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '0.25rem' }}>
              <span style={{ fontSize: '0.72rem', color: 'var(--text-dim)' }}>Predicted Finish (All 3)</span>
              <Calendar size={15} color="var(--accent-peach)" />
            </div>
            <div style={{ fontSize: '1.2rem', fontWeight: 800, color: 'var(--accent-peach)' }} className="mono">
              {p.etaDateLabel ? `${p.etaDateLabel} (${p.predictedDays}d)` : `~${p.proj5hDays}d – ${p.proj3hDays}d`}
            </div>
            <div style={{ fontSize: '0.71rem', color: 'var(--text-muted)', marginTop: '0.15rem' }}>
              {p.hasLivePace ? 'Based on your live daily pace' : 'At 3h–5h/day study pace'}
            </div>
          </div>
        </div>
      </div>

      {/* 2. Daily Pace Simulator */}
      <div className="card" style={{ padding: '1.15rem' }}>
        <div
          className="mobile-center-col"
          style={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            flexWrap: 'wrap',
            gap: '0.65rem',
            marginBottom: '0.85rem'
          }}
        >
          <div>
            <h3 className="mobile-center-row" style={{ fontSize: '0.96rem', fontWeight: 700, display: 'flex', alignItems: 'center', gap: '0.4rem', margin: 0 }}>
              <Sliders size={15} color="var(--accent-purple)" /> Daily Pace Simulator
            </h3>
            <p style={{ color: 'var(--text-dim)', fontSize: '0.74rem', margin: '0.15rem 0 0' }}>
              Simulate how many hours/day you watch to see when each exam&apos;s playlist finishes.
            </p>
          </div>

          <div className="mobile-center-row" style={{ display: 'flex', alignItems: 'center', gap: '0.35rem', flexWrap: 'wrap' }}>
            {PACE_PRESETS.map((hrs) => {
              const active = simHoursPerDay === hrs;
              return (
                <button
                  key={hrs}
                  type="button"
                  onClick={() => setSimHoursPerDay(hrs)}
                  className="mono"
                  style={{
                    padding: '0.28rem 0.6rem',
                    fontSize: '0.72rem',
                    fontWeight: 700,
                    borderRadius: '5px',
                    cursor: 'pointer',
                    backgroundColor: active ? 'rgba(192, 132, 252, 0.16)' : 'var(--bg-overlay)',
                    border: active ? '1px solid var(--accent-purple)' : '1px solid var(--border-default)',
                    color: active ? 'var(--accent-purple)' : 'var(--text-muted)'
                  }}
                >
                  {hrs}h/d
                </button>
              );
            })}
          </div>
        </div>

        <div
          style={{
            padding: '0.75rem 0.9rem',
            backgroundColor: 'var(--bg-overlay)',
            borderRadius: '6px',
            border: '1px solid var(--border-subtle)',
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            flexWrap: 'wrap',
            gap: '0.5rem',
            marginBottom: '0.75rem',
            fontSize: '0.78rem'
          }}
        >
          <span>
            At <strong className="mono" style={{ color: 'var(--accent-purple)' }}>{simHoursPerDay} hrs/day</strong> across all 3 playlists:
          </span>
          <span className="mono" style={{ fontWeight: 700, color: 'var(--text-main)' }}>
            {p.remainingHrs > 0 ? `Finish all by ${simFinishDate} (${simTotalDays} days)` : 'All playlists completed!'}
          </span>
        </div>

        {/* Sequential / Parallel Exam Readiness at Simulated Pace */}
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(min(220px, 100%), 1fr))', gap: '0.65rem' }}>
          {playlistSubjects.map((sub) => {
            const rem = sub.metrics?.remainingHrs || 0;
            const daysNeeded = rem > 0 ? Math.ceil(rem / simHoursPerDay) : 0;
            const countdown = getExamCountdown(sub.examDate);
            const daysAvail = Math.max(1, Math.floor(countdown.fractionalDays));
            const fits = daysNeeded <= daysAvail;

            return (
              <div
                key={sub.id}
                style={{
                  padding: '0.7rem 0.8rem',
                  backgroundColor: 'var(--bg-overlay)',
                  borderRadius: '6px',
                  border: '1px solid var(--border-subtle)',
                  borderLeft: `3px solid ${sub.accentColor}`
                }}
              >
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '0.25rem' }}>
                  <strong style={{ fontSize: '0.82rem' }}>{sub.shortName} ({sub.code})</strong>
                  <span
                    className={`badge ${fits ? 'badge-core' : 'badge-removed'} mono`}
                    style={{ fontSize: '0.6rem' }}
                  >
                    {rem <= 0 ? 'DONE' : fits ? 'FITS' : 'TIGHT'}
                  </span>
                </div>
                <div style={{ fontSize: '0.72rem', color: 'var(--text-muted)' }} className="mono">
                  {formatShortDuration(rem)} left • {daysNeeded}d @ {simHoursPerDay}h/d ({formatFutureDate(daysNeeded)})
                </div>
                <div style={{ fontSize: '0.68rem', color: 'var(--text-dim)', marginTop: '0.15rem' }}>
                  Exam in {daysAvail}d ({sub.displayDate})
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* 3. Per-Subject Deep Dive & Module Breakdown */}
      <div>
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.45rem', marginBottom: '0.65rem' }}>
          <TrendingUp size={15} color="var(--accent-peach)" />
          <h3 style={{ fontSize: '0.9rem', fontWeight: 800, margin: 0, textTransform: 'uppercase', letterSpacing: '0.04em' }}>
            Per-Subject Breakdown &amp; Predictions
          </h3>
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
          {playlistSubjects.map((sub) => {
            const m = sub.metrics;
            const pred = sub.prediction;
            const modules = computeModuleBreakdown(sub.list, completedMap);
            const isExpanded = !!expandedModules[sub.id];

            return (
              <div
                key={sub.id}
                className="card"
                style={{ padding: '1rem', borderTop: `3px solid ${sub.accentColor}` }}
              >
                <div
                  className="mobile-center-col"
                  style={{
                    display: 'flex',
                    justifyContent: 'space-between',
                    alignItems: 'flex-start',
                    flexWrap: 'wrap',
                    gap: '0.65rem',
                    marginBottom: '0.75rem'
                  }}
                >
                  <div>
                    <div className="mobile-center-row" style={{ display: 'flex', alignItems: 'center', gap: '0.4rem', flexWrap: 'wrap' }}>
                      <h4 style={{ margin: 0, fontSize: '0.98rem', fontWeight: 800 }}>{sub.title}</h4>
                      <span className="badge badge-module mono" style={{ fontSize: '0.64rem' }}>{sub.code}</span>
                      {pred?.onTrack !== null && (
                        <span className={`badge ${pred.onTrack ? 'badge-core' : 'badge-removed'} mono`} style={{ fontSize: '0.62rem' }}>
                          {pred.onTrack ? 'ON TRACK' : 'BEHIND PACE'}
                        </span>
                      )}
                    </div>
                    <div style={{ fontSize: '0.73rem', color: 'var(--text-dim)', marginTop: '0.2rem' }}>
                      Exam: <strong style={{ color: 'var(--text-muted)' }}>{sub.displayDate}</strong> • {sub.educator}
                    </div>
                  </div>

                  <button
                    type="button"
                    className="mobile-full-btn"
                    onClick={() => onNavigate(sub.id)}
                    style={{
                      background: 'var(--bg-active)',
                      border: '1px solid var(--border-default)',
                      color: sub.accentColor,
                      padding: '0.3rem 0.65rem',
                      borderRadius: '5px',
                      fontSize: '0.72rem',
                      fontWeight: 600,
                      cursor: 'pointer',
                      display: 'inline-flex',
                      alignItems: 'center',
                      gap: '0.25rem'
                    }}
                  >
                    Open {sub.shortName} <ArrowRight size={12} />
                  </button>
                </div>

                {/* Subject Duration Progress */}
                <div style={{ marginBottom: '0.75rem' }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.74rem', marginBottom: '0.25rem', flexWrap: 'wrap', gap: '0.25rem' }}>
                    <span style={{ color: 'var(--text-muted)' }}>
                      Watched: <strong>{formatShortDuration(m.completedHrs)}</strong> / {formatShortDuration(m.totalHrs)} ({m.completedVids}/{m.totalVids} vids)
                    </span>
                    <span className="mono" style={{ color: sub.accentColor, fontWeight: 700 }}>
                      {m.hoursRate.toFixed(1)}%
                    </span>
                  </div>
                  <div style={{ height: '6px', background: 'var(--bg-active)', borderRadius: '3px', overflow: 'hidden' }}>
                    <div style={{ width: `${m.hoursRate}%`, background: sub.accentColor, height: '100%', transition: 'width 0.3s ease' }} />
                  </div>
                </div>

                {/* Subject Metrics Row */}
                <div
                  style={{
                    display: 'grid',
                    gridTemplateColumns: 'repeat(auto-fit, minmax(min(150px, 100%), 1fr))',
                    gap: '0.5rem',
                    marginBottom: '0.75rem'
                  }}
                >
                  <div style={{ padding: '0.55rem 0.7rem', backgroundColor: 'var(--bg-overlay)', borderRadius: '5px' }}>
                    <div style={{ fontSize: '0.67rem', color: 'var(--text-dim)' }}>Remaining</div>
                    <div className="mono" style={{ fontSize: '0.88rem', fontWeight: 700, color: 'var(--text-main)' }}>
                      {formatTime(m.remainingHrs)}
                    </div>
                  </div>
                  <div style={{ padding: '0.55rem 0.7rem', backgroundColor: 'var(--bg-overlay)', borderRadius: '5px' }}>
                    <div style={{ fontSize: '0.67rem', color: 'var(--text-dim)' }}>Today</div>
                    <div className="mono" style={{ fontSize: '0.88rem', fontWeight: 700, color: pred?.todayVids > 0 ? 'var(--accent-green)' : 'var(--text-muted)' }}>
                      +{formatShortDuration(pred?.todayHrs)} ({pred?.todayVids || 0}v)
                    </div>
                  </div>
                  <div style={{ padding: '0.55rem 0.7rem', backgroundColor: 'var(--bg-overlay)', borderRadius: '5px' }}>
                    <div style={{ fontSize: '0.67rem', color: 'var(--text-dim)' }}>Required Pace</div>
                    <div className="mono" style={{ fontSize: '0.88rem', fontWeight: 700, color: m.paceColor, display: 'flex', alignItems: 'center', gap: '0.2rem' }}>
                      {m.hasWarning && <AlertTriangle size={12} color="#f87171" />}
                      {formatShortDuration(m.pace)}/day
                    </div>
                  </div>
                  <div style={{ padding: '0.55rem 0.7rem', backgroundColor: 'var(--bg-overlay)', borderRadius: '5px' }}>
                    <div style={{ fontSize: '0.67rem', color: 'var(--text-dim)' }}>Predicted ETA</div>
                    <div className="mono" style={{ fontSize: '0.88rem', fontWeight: 700, color: 'var(--accent-peach)' }}>
                      {pred?.etaDateLabel
                        ? `${pred.etaDateLabel} (${pred.predictedDays}d)`
                        : `3h/d: ${pred?.proj3hDays || 0}d`}
                    </div>
                  </div>
                </div>

                {/* Module Breakdown Toggle */}
                <button
                  type="button"
                  onClick={() => toggleModules(sub.id)}
                  style={{
                    width: '100%',
                    display: 'flex',
                    justifyContent: 'space-between',
                    alignItems: 'center',
                    padding: '0.45rem 0.65rem',
                    backgroundColor: 'var(--bg-overlay)',
                    border: '1px solid var(--border-subtle)',
                    borderRadius: '5px',
                    color: 'var(--text-muted)',
                    fontSize: '0.74rem',
                    fontWeight: 600,
                    cursor: 'pointer'
                  }}
                >
                  <span>Module-by-Module Breakdown ({modules.length} modules)</span>
                  {isExpanded ? <ChevronUp size={14} /> : <ChevronDown size={14} />}
                </button>

                {isExpanded && (
                  <div style={{ marginTop: '0.65rem', display: 'flex', flexDirection: 'column', gap: '0.45rem' }}>
                    {modules.map((mod) => (
                      <div
                        key={mod.module}
                        style={{
                          padding: '0.55rem 0.7rem',
                          backgroundColor: 'var(--bg-base)',
                          borderRadius: '5px',
                          border: '1px solid var(--border-subtle)'
                        }}
                      >
                        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: '0.5rem', flexWrap: 'wrap', fontSize: '0.73rem', marginBottom: '0.25rem' }}>
                          <span style={{ fontWeight: 600, color: 'var(--text-main)' }}>{mod.module}</span>
                          <span className="mono" style={{ fontSize: '0.7rem', color: 'var(--text-muted)' }}>
                            {formatShortDuration(mod.completedHrs)} / {formatShortDuration(mod.totalHrs)} ({mod.completedVids}/{mod.totalVids}) •{' '}
                            <strong style={{ color: sub.accentColor }}>{mod.rate.toFixed(0)}%</strong>
                          </span>
                        </div>
                        <div style={{ height: '4px', background: 'var(--bg-active)', borderRadius: '2px', overflow: 'hidden' }}>
                          <div style={{ width: `${mod.rate}%`, background: sub.accentColor, height: '100%', transition: 'width 0.3s ease' }} />
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>

      {/* 4. Daily Watch History */}
      <div className="card" style={{ padding: '1.15rem' }}>
        <h3 style={{ fontSize: '0.94rem', fontWeight: 700, display: 'flex', alignItems: 'center', gap: '0.4rem', margin: '0 0 0.65rem' }}>
          <Calendar size={15} color="var(--accent-green)" /> Daily Watch Log
        </h3>

        {dailyHistory.length === 0 ? (
          <p style={{ margin: 0, fontSize: '0.76rem', color: 'var(--text-dim)' }}>
            No videos ticked yet. Check off videos in DBMS, OS, or COA to build your daily watch history and live finish predictions.
          </p>
        ) : (
          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.45rem' }}>
            {dailyHistory.map((day) => (
              <div
                key={day.dateKey}
                style={{
                  display: 'flex',
                  justifyContent: 'space-between',
                  alignItems: 'center',
                  flexWrap: 'wrap',
                  gap: '0.5rem',
                  padding: '0.6rem 0.75rem',
                  backgroundColor: 'var(--bg-overlay)',
                  borderRadius: '6px',
                  border: '1px solid var(--border-subtle)',
                  fontSize: '0.76rem'
                }}
              >
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.45rem', flexWrap: 'wrap' }}>
                  <span className="mono" style={{ fontWeight: 700, color: 'var(--text-main)' }}>
                    {day.dateKey === todayKey ? 'Today' : day.dateKey}
                  </span>
                  {Object.entries(day.bySubject).map(([subj, count]) => (
                    <span key={subj} className="badge badge-module mono" style={{ fontSize: '0.62rem' }}>
                      {subj}: {count}v
                    </span>
                  ))}
                </div>
                <div className="mono" style={{ fontWeight: 700, color: 'var(--accent-green)' }}>
                  +{formatShortDuration(day.totalHrs)} ({day.totalVids} video{day.totalVids === 1 ? '' : 's'})
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
