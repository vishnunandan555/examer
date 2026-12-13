import React from 'react';
import { AlertTriangle, ArrowRight, Clock, Sparkles, BookOpen, Video } from 'lucide-react';
import { getExamCountdown, formatTime, formatShortDuration } from '../../utils/timeUtils';

const DEC_METADATA = {
  mc: { badgeClass: 'badge-theory', accentColor: 'var(--accent-purple)', typeLabel: 'S5 Theory • Syllabus' },
  da: { badgeClass: 'badge-theory', accentColor: 'var(--accent-cyan)', typeLabel: 'S5 Theory • Syllabus' }
};

export default function SubjectKpiGrid({
  syllabusSubjects = {},
  playlistSubjects = [],
  timeUnitMode,
  toggleTimeUnit,
  showCompletedExams = false,
  onNavigate
}) {
  // 1. December Syllabus Cards (MC, DA)
  const decCards = Object.entries(syllabusSubjects)
    .map(([id, info]) => {
      const countdown = getExamCountdown(info.data.examDate);
      const meta = DEC_METADATA[id] || {
        badgeClass: 'badge-theory',
        accentColor: 'var(--accent-blue)',
        typeLabel: 'Syllabus'
      };
      return {
        id,
        title: info.data.title,
        code: info.data.code,
        displayDate: info.data.displayDate,
        typeLabel: meta.typeLabel,
        badgeClass: meta.badgeClass,
        accentColor: meta.accentColor,
        stats: info.stats,
        countdown,
        isCompleted: countdown.isCompleted
      };
    })
    .filter((c) => showCompletedExams || !c.isCompleted)
    .sort((a, b) => a.countdown.totalHours - b.countdown.totalHours);

  // Supply Playlist Cards (COA, OS, DBMS)
  const supplyCards = playlistSubjects.filter((s) => s.group === 'supply');

  const renderSyllabusCard = (card) => {
    const s = card.stats;
    if (!s) return null;

    return (
      <div
        key={card.id}
        className="card card-hover"
        style={{
          padding: '1.1rem',
          borderTop: `3px solid ${card.accentColor}`,
          userSelect: 'none',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'space-between',
          opacity: card.isCompleted ? 0.7 : 1
        }}
      >
        <div>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '0.5rem' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.35rem' }}>
              <span className="badge badge-module mono" style={{ fontSize: '0.68rem', fontWeight: 700, padding: '0.15rem 0.45rem' }}>
                {card.code}
              </span>
              <span style={{ fontSize: '0.7rem', color: 'var(--text-dim)' }}>{card.typeLabel}</span>
            </div>

            {card.isCompleted ? (
              <span
                className="badge badge-core mono"
                style={{
                  fontSize: '0.68rem',
                  fontWeight: 700,
                  padding: '0.15rem 0.45rem',
                  backgroundColor: 'rgba(74, 222, 128, 0.15)',
                  color: 'var(--accent-green)',
                  border: '1px solid rgba(74, 222, 128, 0.4)'
                }}
              >
                EXAM CONCLUDED
              </span>
            ) : card.countdown.isLive ? (
              <span className="badge badge-critical mono" style={{ fontSize: '0.68rem', fontWeight: 700, padding: '0.15rem 0.45rem' }}>
                LIVE NOW
              </span>
            ) : (
              <span
                className={`badge ${card.badgeClass} mono`}
                style={{ fontSize: '0.68rem', fontWeight: 700, padding: '0.15rem 0.45rem', display: 'inline-flex', alignItems: 'center', gap: '0.2rem' }}
              >
                <Clock size={10} />
                {card.countdown.formatted.toUpperCase()}
              </span>
            )}
          </div>

          <h3 style={{ fontSize: '1.02rem', fontWeight: 800, margin: '0 0 0.25rem' }}>{card.title}</h3>
          <div style={{ fontSize: '0.74rem', color: 'var(--text-dim)', marginBottom: '0.85rem' }}>
            Exam Date: <strong style={{ color: 'var(--text-muted)' }}>{card.displayDate}</strong>
          </div>

          <div style={{ marginBottom: '0.85rem' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.75rem', marginBottom: '0.35rem' }}>
              <span style={{ color: 'var(--text-muted)' }}>
                Mastery: <strong>{s.completedTopics}</strong> / {s.totalTopics} topics
              </span>
              <span className="mono" style={{ color: card.accentColor, fontWeight: 700 }}>
                {s.completionRate.toFixed(1)}%
              </span>
            </div>
            <div style={{ height: '6px', background: 'var(--bg-active)', borderRadius: '3px', overflow: 'hidden' }}>
              <div style={{ width: `${s.completionRate}%`, background: card.accentColor, height: '100%', transition: 'width 0.3s ease' }} />
            </div>
          </div>
        </div>

        <div>
          <div
            style={{
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'center',
              fontSize: '0.74rem',
              color: 'var(--text-muted)',
              paddingTop: '0.65rem',
              borderTop: '1px solid var(--border-subtle)',
              flexWrap: 'wrap',
              gap: '0.35rem'
            }}
          >
            <span>
              Remaining: <strong style={{ color: 'var(--text-main)' }}>{s.remainingTopics} topics</strong>
            </span>
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.25rem' }}>
              <span style={{ fontSize: '0.68rem', color: 'var(--text-dim)' }}>Pace:</span>
              <strong style={{ color: s.paceColor, display: 'inline-flex', alignItems: 'center', gap: '0.2rem' }} className="mono">
                {s.hasWarning && <AlertTriangle size={13} color="#f87171" />}
                {s.requiredPace.toFixed(1)} topics/day
              </strong>
            </div>
          </div>

          <div style={{ marginTop: '0.75rem', textAlign: 'right' }}>
            <button
              onClick={() => onNavigate(card.id)}
              style={{
                backgroundColor: 'var(--bg-active)',
                border: '1px solid var(--border-default)',
                color: card.accentColor,
                padding: '0.35rem 0.75rem',
                borderRadius: '5px',
                fontSize: '0.74rem',
                fontWeight: 600,
                cursor: 'pointer',
                display: 'inline-flex',
                alignItems: 'center',
                gap: '0.35rem'
              }}
            >
              <span>Open Syllabus Checklist</span> <ArrowRight size={12} />
            </button>
          </div>
        </div>
      </div>
    );
  };

  const renderPlaylistCard = (card) => {
    const m = card.metrics;
    const hasVideos = m.totalVids > 0;
    const countdown = getExamCountdown(card.examDate);

    return (
      <div
        key={card.id}
        className="card card-hover"
        style={{
          padding: '1rem',
          borderTop: `3px solid ${card.accentColor}`,
          userSelect: 'none',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'space-between'
        }}
      >
        <div>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '0.45rem', flexWrap: 'wrap', gap: '0.35rem' }}>
            <div>
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.4rem', flexWrap: 'wrap' }}>
                <h3 style={{ fontSize: '0.96rem', fontWeight: 700, margin: 0 }}>{card.title}</h3>
              </div>
              <div style={{ fontSize: '0.73rem', color: 'var(--text-dim)', marginTop: '0.15rem' }}>
                Educator: <strong style={{ color: 'var(--text-muted)' }}>{card.educator}</strong>
              </div>
            </div>

            <div style={{ display: 'flex', alignItems: 'center', gap: '0.35rem' }}>
              <span className={`badge ${card.badgeClass} mono`} style={{ fontSize: '0.65rem', display: 'inline-flex', alignItems: 'center', gap: '0.2rem' }}>
                <Clock size={10} /> {countdown.formatted.toUpperCase()}
              </span>
              {hasVideos && (
                <span
                  onClick={toggleTimeUnit}
                  title="Click to toggle Hours / Days format"
                  style={{ fontSize: '0.62rem', color: 'var(--accent-blue)', opacity: 0.8, cursor: 'pointer' }}
                >
                  {timeUnitMode === 'days' ? '📅 Days' : '⏱️ Hrs'}
                </span>
              )}
            </div>
          </div>

          {hasVideos ? (
            <div style={{ margin: '0.75rem 0' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.75rem', marginBottom: '0.25rem' }}>
                <span style={{ color: 'var(--text-muted)' }}>
                  {formatShortDuration(m.completedHrs)} / {formatShortDuration(m.totalHrs)} ({m.completedVids}/{m.totalVids} vids)
                </span>
                <span className="mono" style={{ color: card.accentColor, fontWeight: 700 }}>
                  {m.hoursRate.toFixed(1)}%
                </span>
              </div>
              <div style={{ height: '6px', background: 'var(--bg-active)', borderRadius: '3px', overflow: 'hidden' }}>
                <div style={{ width: `${m.hoursRate}%`, background: card.accentColor, height: '100%', transition: 'width 0.3s ease' }} />
              </div>
            </div>
          ) : (
            <div
              style={{
                margin: '0.75rem 0',
                padding: '0.55rem 0.75rem',
                backgroundColor: 'var(--bg-overlay)',
                borderRadius: '6px',
                border: '1px dashed var(--border-subtle)',
                fontSize: '0.74rem'
              }}
            >
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.35rem', color: 'var(--accent-peach)', fontWeight: 600 }}>
                <Video size={12} /> Playlist Skeleton Ready
              </div>
              <div style={{ color: 'var(--text-dim)', marginTop: '0.2rem', fontSize: '0.7rem' }}>
                Curated playlist will be linked for {card.displayDate} prep.
              </div>
            </div>
          )}
        </div>

        <div>
          {hasVideos ? (
            <>
              <div
                style={{
                  display: 'flex',
                  justifyContent: 'space-between',
                  alignItems: 'center',
                  fontSize: '0.75rem',
                  color: 'var(--text-muted)',
                  paddingTop: '0.5rem',
                  borderTop: '1px solid var(--border-subtle)',
                  flexWrap: 'wrap',
                  gap: '0.35rem'
                }}
              >
                <span>
                  Remaining: <strong style={{ color: 'var(--text-main)' }}>{formatTime(m.remainingHrs, timeUnitMode)}</strong>
                </span>
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.25rem' }}>
                  <span style={{ fontSize: '0.68rem', color: 'var(--text-dim)' }}>Need:</span>
                  <strong style={{ color: m.paceColor, display: 'inline-flex', alignItems: 'center', gap: '0.2rem' }} className="mono">
                    {m.hasWarning && <AlertTriangle size={12} color="#f87171" />}
                    {formatShortDuration(m.pace)}/day
                  </strong>
                </div>
              </div>
              {card.prediction && (
                <div
                  style={{
                    marginTop: '0.4rem',
                    fontSize: '0.7rem',
                    color: 'var(--text-dim)',
                    display: 'flex',
                    justifyContent: 'space-between',
                    alignItems: 'center',
                    flexWrap: 'wrap',
                    gap: '0.25rem'
                  }}
                >
                  <span>
                    Today:{' '}
                    <strong style={{ color: card.prediction.todayVids > 0 ? 'var(--accent-green)' : 'var(--text-muted)' }} className="mono">
                      +{formatShortDuration(card.prediction.todayHrs)}
                    </strong>
                  </span>
                  <span className="mono" style={{ color: card.prediction.onTrack === false ? 'var(--accent-peach)' : 'var(--text-muted)' }}>
                    {card.prediction.etaDateLabel
                      ? `ETA: ${card.prediction.etaDateLabel} (${card.prediction.predictedDays}d @ ${formatShortDuration(card.prediction.avgHrsPerDay)}/d)`
                      : `3h/d: ${card.prediction.proj3hDays}d • 5h/d: ${card.prediction.proj5hDays}d`}
                  </span>
                </div>
              )}
            </>
          ) : (
            <div
              style={{
                fontSize: '0.72rem',
                color: 'var(--text-dim)',
                paddingTop: '0.5rem',
                borderTop: '1px solid var(--border-subtle)',
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'center'
              }}
            >
              <span>{card.modules.length} Planned Modules</span>
              <span className="mono" style={{ color: 'var(--text-muted)' }}>Target: {card.displayDate}</span>
            </div>
          )}

          <div style={{ marginTop: '0.65rem', textAlign: 'right' }}>
            <button
              className="mobile-full-btn"
              onClick={() => onNavigate(card.id)}
              style={{
                background: 'var(--bg-active)',
                border: '1px solid var(--border-default)',
                color: card.accentColor,
                padding: '0.25rem 0.6rem',
                borderRadius: '4px',
                fontSize: '0.72rem',
                fontWeight: 600,
                cursor: 'pointer',
                display: 'inline-flex',
                alignItems: 'center',
                gap: '0.25rem'
              }}
            >
              <span>View {card.shortName}</span> <ArrowRight size={11} />
            </button>
          </div>
        </div>
      </div>
    );
  };

  return (
    <div style={{ marginBottom: '1.25rem' }}>
      {/* 1. Immediate December Exams (Syllabus-Based) */}
      {decCards.length > 0 && (
        <div style={{ marginBottom: '1.35rem' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.45rem', marginBottom: '0.65rem' }}>
            <BookOpen size={15} color="var(--accent-blue)" />
            <h3 style={{ fontSize: '0.9rem', fontWeight: 800, margin: 0, textTransform: 'uppercase', letterSpacing: '0.04em' }}>
              December Exams (Syllabus Checklist)
            </h3>
            <span className="badge badge-core" style={{ fontSize: '0.6rem' }}>MC • DA</span>
          </div>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(min(260px, 100%), 1fr))', gap: '0.85rem' }}>
            {decCards.map(renderSyllabusCard)}
          </div>
        </div>
      )}

      {/* Supply Exams (YT Playlist-Based) */}
      <div style={{ marginBottom: '1.35rem' }}>
        <div className="mobile-center-row" style={{ display: 'flex', alignItems: 'center', gap: '0.45rem', marginBottom: '0.65rem', flexWrap: 'wrap' }}>
          <Sparkles size={15} color="var(--accent-peach)" />
          <h3 style={{ fontSize: '0.9rem', fontWeight: 800, margin: 0, textTransform: 'uppercase', letterSpacing: '0.04em' }}>
            Supply Exams (DBMS • OS • COA)
          </h3>
          <span className="badge badge-theory" style={{ fontSize: '0.6rem' }}>YT PLAYLIST</span>
        </div>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(min(260px, 100%), 1fr))', gap: '0.85rem' }}>
          {supplyCards.map(renderPlaylistCard)}
        </div>
      </div>
    </div>
  );
}
