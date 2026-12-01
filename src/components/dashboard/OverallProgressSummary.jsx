import React from 'react';
import { Target, CheckCircle2, Flame, Video } from 'lucide-react';

export default function OverallProgressSummary({
  totalTopics,
  completedTopics,
  totalVideos,
  completedVideos,
  nextExam
}) {
  const topicRate = totalTopics > 0 ? (completedTopics / totalTopics) * 100 : 0;
  const videoRate = totalVideos > 0 ? (completedVideos / totalVideos) * 100 : 0;

  const cards = [
    {
      title: 'Dec Syllabus Mastery',
      value: `${completedTopics} / ${totalTopics}`,
      sub: `${topicRate.toFixed(1)}% completed (MC & DA)`,
      color: 'var(--accent-green)',
      icon: <CheckCircle2 size={16} color="var(--accent-green)" />
    },
    {
      title: 'Jan & GATE Playlists',
      value: `${completedVideos} / ${totalVideos}`,
      sub: totalVideos > 0 ? `${videoRate.toFixed(1)}% videos watched` : 'Curated playlists ready',
      color: 'var(--accent-blue)',
      icon: <Video size={16} color="var(--accent-blue)" />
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
      <div style={{ marginBottom: '0.85rem' }}>
        <h3 style={{ fontSize: '0.98rem', fontWeight: 700, display: 'flex', alignItems: 'center', gap: '0.4rem', margin: 0 }}>
          <Target size={16} color="var(--accent-blue)" /> Unified Exam &amp; GATE Readiness Summary
        </h3>
        <p style={{ color: 'var(--text-muted)', fontSize: '0.78rem', margin: '0.2rem 0 0' }}>
          Combined progress across December syllabus checklists and January / GATE playlists:
        </p>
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
            <div style={{ fontSize: '1.25rem', fontWeight: 800, color: c.color }} className="mono">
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
