import React from 'react';
import { BookOpen, Flame, Cloud, Settings, Smartphone, Sparkles } from 'lucide-react';
import { getExamCountdown } from '../../utils/timeUtils';

export default function Navbar({
  playbackSpeed,
  setPlaybackSpeed,
  lastUpdatedDisplay,
  cloudSyncState,
  cloudConfig,
  nextExam,
  onOpenSettings,
  onInstallApp,
  canInstall
}) {
  return (
    <header
      style={{
        borderBottom: '1px solid var(--border-default)',
        backgroundColor: 'var(--bg-surface)',
        position: 'sticky',
        top: 0,
        zIndex: 50
      }}
    >
      <div
        style={{
          maxWidth: '1440px',
          margin: '0 auto',
          padding: '0.65rem 1rem',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          flexWrap: 'wrap',
          gap: '0.65rem'
        }}
      >
        {/* Brand & Suite Info */}
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.65rem' }}>
          <div
            style={{
              width: '28px',
              height: '28px',
              borderRadius: '6px',
              backgroundColor: 'var(--accent-blue)',
              color: 'var(--bg-base)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              fontWeight: 800,
              fontSize: '0.9rem'
            }}
          >
            <BookOpen size={16} />
          </div>
          <div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.45rem', flexWrap: 'wrap' }}>
              <span style={{ fontWeight: 800, fontSize: '0.95rem', letterSpacing: '-0.02em' }}>EXAMER</span>
              <span className="badge badge-core" style={{ fontSize: '0.65rem' }}>DEC • JAN • GATE SUITE</span>
              <span className="badge badge-optional mono" style={{ fontSize: '0.65rem' }}>
                UPDATED: {lastUpdatedDisplay}
              </span>
            </div>
            <p style={{ margin: 0, fontSize: '0.7rem', color: 'var(--text-dim)' }}>
              Dec Syllabus Checklists (MC, DA) • Jan &amp; GATE Playlist Tracker
            </p>
          </div>
        </div>

        {/* Global Controls & Status */}
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.55rem', flexWrap: 'wrap' }}>
          {/* Install Web App Button */}
          {canInstall && (
            <button
              onClick={onInstallApp}
              title="Install Examer as Mobile App"
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: '0.35rem',
                backgroundColor: 'rgba(96, 165, 250, 0.12)',
                border: '1px solid var(--accent-blue)',
                color: 'var(--accent-blue)',
                borderRadius: '5px',
                padding: '0.3rem 0.65rem',
                fontSize: '0.72rem',
                fontWeight: 600,
                cursor: 'pointer'
              }}
            >
              <Smartphone size={13} />
              <span>Install App</span>
            </button>
          )}

          {/* Cloud Sync Status / Settings Pill */}
          <button
            onClick={onOpenSettings}
            title={
              cloudConfig.enabled
                ? `Cloud Sync: ${cloudSyncState}`
                : 'Configure Cloud Sync & Passcode'
            }
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: '0.35rem',
              backgroundColor: 'var(--bg-active)',
              border: '1px solid var(--border-default)',
              color: cloudSyncState === 'syncing' ? 'var(--accent-peach)' : cloudSyncState === 'error' ? 'var(--accent-red)' : cloudConfig.enabled ? 'var(--accent-green)' : 'var(--text-dim)',
              borderRadius: '5px',
              padding: '0.3rem 0.55rem',
              fontSize: '0.72rem',
              cursor: 'pointer'
            }}
          >
            <Cloud size={13} />
            <span style={{ fontWeight: 600 }}>
              {cloudSyncState === 'syncing' ? 'Syncing...' : cloudConfig.enabled ? 'Cloud Synced' : 'Sync Offline'}
            </span>
            <Settings size={11} style={{ opacity: 0.7 }} />
          </button>

          {/* Playlist Speed Selector */}
          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: '0.35rem',
              backgroundColor: 'var(--bg-active)',
              padding: '0.3rem 0.6rem',
              borderRadius: '5px',
              border: '1px solid var(--border-default)',
              fontSize: '0.75rem'
            }}
          >
            <Sparkles size={13} color="var(--accent-yellow)" />
            <span style={{ color: 'var(--text-muted)' }}>Pace:</span>
            <select
              value={playbackSpeed}
              onChange={(e) => setPlaybackSpeed(parseFloat(e.target.value))}
              style={{
                background: 'none',
                border: 'none',
                color: 'var(--text-main)',
                fontSize: '0.75rem',
                fontWeight: 600,
                outline: 'none',
                cursor: 'pointer'
              }}
            >
              <option value="1.0" style={{ background: 'var(--bg-surface)' }}>1.0x</option>
              <option value="1.25" style={{ background: 'var(--bg-surface)' }}>1.25x</option>
              <option value="1.5" style={{ background: 'var(--bg-surface)' }}>1.5x</option>
              <option value="1.75" style={{ background: 'var(--bg-surface)' }}>1.75x</option>
              <option value="2.0" style={{ background: 'var(--bg-surface)' }}>2.0x</option>
            </select>
          </div>

          {/* Next Exam Pill */}
          {nextExam ? (
            (() => {
              const countdown = getExamCountdown(nextExam.date);
              return (
                <div
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: '0.35rem',
                    backgroundColor: 'rgba(248, 113, 113, 0.1)',
                    border: '1px solid var(--accent-red)',
                    color: 'var(--accent-red)',
                    padding: '0.3rem 0.65rem',
                    borderRadius: '5px',
                    fontSize: '0.75rem',
                    fontWeight: 600
                  }}
                >
                  <Flame size={13} />
                  <span>
                    Next: {nextExam.subject} • {countdown.formatted} ({nextExam.displayDate})
                  </span>
                </div>
              );
            })()
          ) : (
            <div
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: '0.35rem',
                backgroundColor: 'rgba(74, 222, 128, 0.1)',
                border: '1px solid var(--accent-green)',
                color: 'var(--accent-green)',
                padding: '0.3rem 0.65rem',
                borderRadius: '5px',
                fontSize: '0.75rem',
                fontWeight: 600
              }}
            >
              <Flame size={13} />
              <span>All Exams Concluded!</span>
            </div>
          )}
        </div>
      </div>
    </header>
  );
}
