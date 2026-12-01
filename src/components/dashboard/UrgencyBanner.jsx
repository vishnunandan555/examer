import React from 'react';
import { ArrowRight, AlertTriangle, CheckCircle2, Clock } from 'lucide-react';
import { getExamCountdown, formatTime } from '../../utils/timeUtils';

export default function UrgencyBanner({
  nextExam,
  syllabusEntry,
  playlistEntry,
  playbackSpeed,
  onNavigate
}) {
  if (!nextExam) {
    return (
      <div
        className="card"
        style={{
          padding: '1.15rem 1.25rem',
          marginBottom: '1rem',
          borderLeft: '4px solid var(--accent-green)',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          flexWrap: 'wrap',
          gap: '0.85rem'
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.65rem' }}>
          <CheckCircle2 size={24} color="var(--accent-green)" />
          <div>
            <h2 style={{ fontSize: '1.05rem', fontWeight: 700, margin: 0 }}>
              All Scheduled Exams &amp; GATE Milestones Completed
            </h2>
            <p style={{ color: 'var(--text-muted)', fontSize: '0.8rem', margin: '0.2rem 0 0' }}>
              All December, January, and GATE milestones have concluded.
            </p>
          </div>
        </div>
      </div>
    );
  }

  const countdown = getExamCountdown(nextExam.date);
  const isSyllabus = nextExam.mode === 'Syllabus' && syllabusEntry;
  const isPlaylist = nextExam.mode === 'Playlist' && playlistEntry;

  return (
    <div
      className="card"
      style={{
        padding: '1.15rem 1.25rem',
        marginBottom: '1rem',
        borderLeft: '4px solid var(--accent-red)',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        flexWrap: 'wrap',
        gap: '0.85rem'
      }}
    >
      <div style={{ flex: '1 1 auto', minWidth: '280px' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.45rem', marginBottom: '0.2rem', flexWrap: 'wrap' }}>
          <span className="badge badge-critical">IMMEDIATE FOCUS</span>
          <h2 style={{ fontSize: '1.05rem', fontWeight: 700, margin: 0 }}>
            {nextExam.subject} ({nextExam.type}) • {nextExam.displayDate}
          </h2>
          <span className="badge badge-optional mono" style={{ fontSize: '0.65rem' }}>
            {nextExam.code}
          </span>
          <span className="badge badge-module mono" style={{ fontSize: '0.65rem', display: 'inline-flex', alignItems: 'center', gap: '0.2rem' }}>
            <Clock size={11} /> {countdown.formatted}
          </span>
        </div>

        {isSyllabus && syllabusEntry.stats && (
          <p style={{ color: 'var(--text-muted)', fontSize: '0.8rem', margin: 0 }}>
            <strong>{countdown.formatted}</strong> • Syllabus Progress:{' '}
            <strong>{syllabusEntry.stats.completedTopics} / {syllabusEntry.stats.totalTopics} topics mastered</strong> ({syllabusEntry.stats.completionRate.toFixed(1)}%). Target pace:{' '}
            <strong style={{ color: syllabusEntry.stats.paceColor, display: 'inline-flex', alignItems: 'center', gap: '0.2rem' }} className="mono">
              {syllabusEntry.stats.hasWarning && <AlertTriangle size={13} color="#f87171" />}
              {syllabusEntry.stats.requiredPace.toFixed(1)} topics/day
            </strong>{' '}
            ({syllabusEntry.stats.stress}).
          </p>
        )}

        {isPlaylist && playlistEntry.metrics && (
          <p style={{ color: 'var(--text-muted)', fontSize: '0.8rem', margin: 0 }}>
            <strong>{countdown.formatted}</strong> •{' '}
            {playlistEntry.metrics.totalVids > 0 ? (
              <>
                <strong>{playlistEntry.metrics.trackName}</strong>:{' '}
                <strong>{formatTime(playlistEntry.metrics.remainingHrs)}</strong> remaining at {playbackSpeed}x (
                {playlistEntry.metrics.completedVids}/{playlistEntry.metrics.totalVids} videos,{' '}
                {playlistEntry.metrics.rate.toFixed(1)}%).
              </>
            ) : (
              <>Playlist curation skeleton ready • Educator: {playlistEntry.educator}.</>
            )}
          </p>
        )}
      </div>

      {nextExam.subjectId && (
        <button
          onClick={() => onNavigate(nextExam.subjectId)}
          style={{
            backgroundColor: 'var(--accent-red)',
            color: '#090a0f',
            border: 'none',
            borderRadius: '5px',
            padding: '0.55rem 1rem',
            fontWeight: 750,
            fontSize: '0.82rem',
            cursor: 'pointer',
            display: 'flex',
            alignItems: 'center',
            gap: '0.4rem',
            flexShrink: 0
          }}
        >
          <span>Open {nextExam.subject} {isSyllabus ? 'Syllabus' : 'Playlist'}</span>
          <ArrowRight size={14} color="#090a0f" />
        </button>
      )}
    </div>
  );
}
