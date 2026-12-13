import React from 'react';
import { Calendar, ArrowRight, Check, Clock } from 'lucide-react';
import { getExamCountdown } from '../../utils/timeUtils';

export default function ExamTimetable({
  timetable,
  lastUpdatedDisplay,
  nextExam,
  onNavigate
}) {
  return (
    <div className="card" style={{ padding: '1rem', marginBottom: '1.25rem' }}>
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
          <h3 className="mobile-center-row" style={{ fontSize: '1rem', fontWeight: 700, display: 'flex', alignItems: 'center', gap: '0.4rem', margin: 0 }}>
            <Calendar size={16} color="var(--accent-blue)" /> Supply Examination Schedule
          </h3>
          <p style={{ color: 'var(--text-dim)', fontSize: '0.75rem', margin: '0.2rem 0 0' }}>
            DBMS • OS • COA Forenoon timeline (2024 Scheme) • Dynamic live countdown
          </p>
        </div>
        <span className="badge badge-optional mono">Updated: {lastUpdatedDisplay}</span>
      </div>

      {/* Desktop Table (>= 769px) */}
      <div className="desktop-table-view" style={{ overflowX: 'auto', WebkitOverflowScrolling: 'touch' }}>
        <table style={{ width: '100%', minWidth: '580px', borderCollapse: 'collapse', textAlign: 'left', fontSize: '0.82rem' }}>
          <thead>
            <tr style={{ borderBottom: '1px solid var(--border-default)', color: 'var(--text-muted)' }}>
              <th style={{ padding: '0.55rem 0.65rem' }}>Date</th>
              <th style={{ padding: '0.55rem 0.65rem' }}>Subject</th>
              <th style={{ padding: '0.55rem 0.65rem' }}>Code</th>
              <th style={{ padding: '0.55rem 0.65rem' }}>Type</th>
              <th style={{ padding: '0.55rem 0.65rem' }}>Countdown</th>
              <th style={{ padding: '0.55rem 0.65rem' }}>Action</th>
            </tr>
          </thead>
          <tbody>
            {timetable.map((item, idx) => {
              const countdown = getExamCountdown(item.date);
              const isPast = countdown.isCompleted || item.status === 'completed';
              const isNext = nextExam?.date === item.date && nextExam?.subject === item.subject;
              const isLight = Boolean(item.isLightCourse);

              return (
                <tr
                  key={idx}
                  style={{
                    borderBottom: '1px solid var(--border-subtle)',
                    backgroundColor: isNext ? 'rgba(248, 113, 113, 0.05)' : isPast ? 'rgba(255, 255, 255, 0.01)' : 'transparent',
                    opacity: isPast ? 0.65 : isLight ? 0.78 : 1
                  }}
                >
                  <td style={{ padding: '0.55rem 0.65rem', fontWeight: 600 }} className="mono">
                    {item.displayDate}
                  </td>
                  <td
                    style={{
                      padding: '0.55rem 0.65rem',
                      fontWeight: isNext ? 700 : 500,
                      color: isNext ? 'var(--accent-red)' : isPast ? 'var(--text-muted)' : 'var(--text-main)'
                    }}
                  >
                    {item.subject}
                  </td>
                  <td style={{ padding: '0.55rem 0.65rem', color: 'var(--text-dim)' }} className="mono">
                    {item.code}
                  </td>
                  <td style={{ padding: '0.55rem 0.65rem' }}>
                    <span className={`badge ${item.type === 'Special' ? 'badge-optional' : 'badge-theory'}`}>
                      {item.type}
                    </span>
                  </td>
                  <td style={{ padding: '0.55rem 0.65rem' }}>
                    {isPast ? (
                      <span style={{ color: 'var(--accent-green)', fontSize: '0.75rem', fontWeight: 600, display: 'inline-flex', alignItems: 'center', gap: '0.25rem' }}>
                        <Check size={12} /> Completed
                      </span>
                    ) : countdown.isLive ? (
                      <span className="badge badge-critical mono">Live Now (Ends 12:30 PM)</span>
                    ) : (
                      <span
                        className="mono"
                        style={{
                          fontWeight: 600,
                          color: countdown.totalHours <= 24 ? 'var(--accent-red)' : countdown.totalHours <= 72 ? 'var(--accent-peach)' : 'var(--text-main)',
                          display: 'inline-flex',
                          alignItems: 'center',
                          gap: '0.25rem'
                        }}
                      >
                        <Clock size={11} style={{ opacity: 0.7 }} />
                        {countdown.formatted}
                      </span>
                    )}
                  </td>
                  <td style={{ padding: '0.55rem 0.65rem' }}>
                    {isLight ? (
                      <span style={{ color: 'var(--text-dim)', fontSize: '0.72rem' }}>—</span>
                    ) : isPast ? (
                      <span style={{ color: 'var(--accent-green)', fontSize: '0.75rem', fontWeight: 600, display: 'inline-flex', alignItems: 'center', gap: '0.2rem' }}>
                        ✓ Done
                        {item.subjectId && (
                          <button
                            onClick={() => onNavigate(item.subjectId)}
                            title="Review completed course"
                            style={{
                              background: 'none',
                              border: 'none',
                              color: 'var(--text-dim)',
                              fontSize: '0.7rem',
                              cursor: 'pointer',
                              padding: '0 0.2rem',
                              marginLeft: '0.25rem',
                              textDecoration: 'underline'
                            }}
                          >
                            ({item.mode || 'Open'})
                          </button>
                        )}
                      </span>
                    ) : item.subjectId ? (
                      <button
                        onClick={() => onNavigate(item.subjectId)}
                        style={{
                          background: 'var(--bg-active)',
                          border: '1px solid var(--border-default)',
                          color: 'var(--accent-blue)',
                          padding: '0.2rem 0.55rem',
                          borderRadius: '4px',
                          fontSize: '0.72rem',
                          fontWeight: 600,
                          cursor: 'pointer',
                          display: 'inline-flex',
                          alignItems: 'center',
                          gap: '0.25rem'
                        }}
                      >
                        {item.mode || 'Open'} <ArrowRight size={11} />
                      </button>
                    ) : (
                      <span style={{ color: 'var(--text-dim)', fontSize: '0.72rem' }}>—</span>
                    )}
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>

      {/* Mobile Cards (< 769px) */}
      <div className="mobile-card-view">
        {timetable.map((item, idx) => {
          const countdown = getExamCountdown(item.date);
          const isPast = countdown.isCompleted || item.status === 'completed';
          const isNext = nextExam?.date === item.date && nextExam?.subject === item.subject;

          return (
            <div
              key={idx}
              style={{
                padding: '0.75rem',
                borderRadius: '6px',
                backgroundColor: isNext ? 'rgba(248, 113, 113, 0.06)' : 'var(--bg-overlay)',
                border: isNext ? '1px solid rgba(248, 113, 113, 0.35)' : '1px solid var(--border-subtle)',
                opacity: isPast ? 0.65 : 1,
                display: 'flex',
                flexDirection: 'column',
                gap: '0.45rem'
              }}
            >
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: '0.4rem', flexWrap: 'wrap' }}>
                <span className="mono" style={{ fontSize: '0.75rem', fontWeight: 700, color: 'var(--text-main)' }}>
                  {item.displayDate}
                </span>
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.3rem' }}>
                  <span className="badge badge-module mono" style={{ fontSize: '0.62rem' }}>{item.code}</span>
                  <span className="badge badge-theory" style={{ fontSize: '0.62rem' }}>{item.type}</span>
                </div>
              </div>

              <div style={{ fontSize: '0.86rem', fontWeight: 700, color: isNext ? 'var(--accent-red)' : 'var(--text-main)' }}>
                {item.subject}
              </div>

              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: '0.5rem', flexWrap: 'wrap', paddingTop: '0.35rem', borderTop: '1px solid var(--border-subtle)' }}>
                {isPast ? (
                  <span style={{ color: 'var(--accent-green)', fontSize: '0.74rem', fontWeight: 600, display: 'inline-flex', alignItems: 'center', gap: '0.25rem' }}>
                    <Check size={12} /> Completed
                  </span>
                ) : countdown.isLive ? (
                  <span className="badge badge-critical mono">Live Now (Ends 12:30 PM)</span>
                ) : (
                  <span className="mono" style={{ fontSize: '0.75rem', fontWeight: 600, color: countdown.totalHours <= 72 ? 'var(--accent-peach)' : 'var(--text-muted)', display: 'inline-flex', alignItems: 'center', gap: '0.25rem' }}>
                    <Clock size={11} /> {countdown.formatted}
                  </span>
                )}

                {item.subjectId && (
                  <button
                    type="button"
                    onClick={() => onNavigate(item.subjectId)}
                    style={{
                      background: 'var(--bg-active)',
                      border: '1px solid var(--border-default)',
                      color: isNext ? 'var(--accent-red)' : 'var(--accent-blue)',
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
                    Open <ArrowRight size={11} />
                  </button>
                )}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
