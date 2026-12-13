import React from 'react';
import { Target, CheckCircle2, Flame, Video, TrendingUp, ArrowRight } from 'lucide-react';
import { formatShortDuration } from '../../utils/timeUtils';

export default function OverallProgressSummary({
  totalVideos,
  completedVideos,
  nextExam,
  overallPrediction,
  onNavigate
}) {
  const videoRate = totalVideos > 0 ? (completedVideos / totalVideos) * 100 : 0;
  const p = overallPrediction || {
    totalHrs: 0,
    completedHrs: 0,
    hoursRate: 0,
    remainingHrs: 0,
    todayHrs: 0,
    todayVids: 0,
    avgHrsPerDay: 0,
    avgVidsPerDay: 0,
    predictedDays: null,
    etaDateLabel: null,
    hasLivePace: false,
    proj3hDays: 0,
    proj5hDays: 0
  };

  const etaValue = p.etaDateLabel
    ? `${p.etaDateLabel} (${p.predictedDays}d)`
    : p.remainingHrs > 0
      ? `${p.proj5hDays}d – ${p.proj3hDays}d`
      : 'Completed';

  const etaSub = p.hasLivePace
    ? `At ${formatShortDuration(p.avgHrsPerDay)}/day (${p.avgVidsPerDay.toFixed(1)} vids/day)`
    : `At 5h/day (${p.proj5hDays}d) • 3h/day (${p.proj3hDays}d)`;

  const cards = [
    {
      title: 'Total Watch Progress',
      value: `${formatShortDuration(p.completedHrs)} / ${formatShortDuration(p.totalHrs)}`,
      sub: `${completedVideos} / ${totalVideos} videos (${p.hoursRate.toFixed(1)}% by duration • ${videoRate.toFixed(1)}% count)`,
      color: 'var(--accent-blue)',
      icon: <Video size={16} color="var(--accent-blue)" />
    },
    {
      title: "Today's Progress",
      value: `+${formatShortDuration(p.todayHrs)}`,
      sub: p.todayVids > 0 ? `${p.todayVids} video${p.todayVids === 1 ? '' : 's'} completed today` : 'Tick a video to log today’s pace',
      color: 'var(--accent-green)',
      icon: <CheckCircle2 size={16} color="var(--accent-green)" />
    },
    {
      title: 'Predicted Finish (All 3)',
      value: etaValue,
      sub: etaSub,
      color: 'var(--accent-peach)',
      icon: <TrendingUp size={16} color="var(--accent-peach)" />
    },
    {
      title: 'Immediate Target',
      value: nextExam ? `${nextExam.code || nextExam.subject} (${nextExam.displayDate})` : 'All Completed!',
      sub: nextExam ? `Next Focus • ${nextExam.subject}` : 'All milestones concluded',
      color: 'var(--accent-red)',
      icon: <Flame size={16} color="var(--accent-red)" />
    }
  ];

  return (
    <div className="card" style={{ padding: '1rem' }}>
      <div className="mobile-center-col" style={{ marginBottom: '0.85rem', display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '0.5rem' }}>
        <div>
          <h3 className="mobile-center-row" style={{ fontSize: '0.98rem', fontWeight: 700, display: 'flex', alignItems: 'center', gap: '0.4rem', margin: 0 }}>
            <Target size={16} color="var(--accent-blue)" /> Supply Readiness &amp; Completion Prediction
          </h3>
          <p style={{ color: 'var(--text-muted)', fontSize: '0.78rem', margin: '0.2rem 0 0' }}>
            Live duration progress, daily watch pace, and estimated finish dates across DBMS, OS, and COA:
          </p>
        </div>
        {onNavigate && (
          <button
            type="button"
            className="mobile-full-btn"
            onClick={() => onNavigate('analytics')}
            style={{
              background: 'var(--bg-active)',
              border: '1px solid var(--border-default)',
              color: 'var(--accent-blue)',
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
            <span>Full Analytics</span> <ArrowRight size={12} />
          </button>
        )}
      </div>

      {/* Combined Duration Progress Bar */}
      <div style={{ marginBottom: '0.9rem' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.74rem', marginBottom: '0.3rem' }}>
          <span style={{ color: 'var(--text-muted)' }}>
            Combined Duration: <strong>{formatShortDuration(p.completedHrs)}</strong> watched •{' '}
            <strong>{formatShortDuration(p.remainingHrs)}</strong> remaining
          </span>
          <span className="mono" style={{ color: 'var(--accent-blue)', fontWeight: 700 }}>
            {p.hoursRate.toFixed(1)}%
          </span>
        </div>
        <div style={{ height: '7px', background: 'var(--bg-active)', borderRadius: '4px', overflow: 'hidden' }}>
          <div style={{ width: `${p.hoursRate}%`, background: 'var(--accent-blue)', height: '100%', transition: 'width 0.3s ease' }} />
        </div>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: '0.75rem' }}>
        {cards.map((c, i) => (
          <div
            key={i}
            className="card card-hover"
            style={{
              backgroundColor: 'var(--bg-overlay)',
              padding: '0.85rem',
              borderRadius: '6px',
              border: '1px solid var(--border-subtle)',
              userSelect: 'none'
            }}
          >
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '0.3rem' }}>
              <span style={{ fontSize: '0.72rem', color: 'var(--text-dim)' }}>{c.title}</span>
              {c.icon}
            </div>
            <div style={{ fontSize: '1.18rem', fontWeight: 800, color: c.color }} className="mono">
              {c.value}
            </div>
            <div style={{ fontSize: '0.72rem', color: 'var(--text-muted)', marginTop: '0.15rem' }}>
              {c.sub}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
