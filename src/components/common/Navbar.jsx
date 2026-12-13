import React from 'react';
import { BookOpen, Flame, Cloud, Settings, Smartphone } from 'lucide-react';
import { getExamCountdown } from '../../utils/timeUtils';

export default function Navbar({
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
        className="navbar-inner"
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
        <div className="navbar-brand" style={{ display: 'flex', alignItems: 'center', gap: '0.65rem' }}>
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
              fontSize: '0.9rem',
              flexShrink: 0
            }}
          >
            <BookOpen size={16} />
          </div>
          <div>
            <div className="navbar-brand-badges" style={{ display: 'flex', alignItems: 'center', gap: '0.45rem', flexWrap: 'wrap' }}>
              <span style={{ fontWeight: 800, fontSize: '0.95rem', letterSpacing: '-0.02em' }}>EXAMER</span>
              <span className="badge badge-core" style={{ fontSize: '0.65rem' }}>SUPPLY SUITE</span>
              <span className="badge badge-optional mono" style={{ fontSize: '0.65rem' }}>
                UPDATED: {lastUpdatedDisplay}
              </span>
            </div>
            <p style={{ margin: 0, fontSize: '0.7rem', color: 'var(--text-dim)' }}>
              COA • OS • DBMS Supplies (YT Playlist Tracker)
            </p>
          </div>
        </div>

        {/* Global Controls & Status */}
        <div className="navbar-controls" style={{ display: 'flex', alignItems: 'center', gap: '0.55rem', flexWrap: 'wrap' }}>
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
                    fontSize: '0.73rem',
                    fontWeight: 600,
                    maxWidth: '100%',
                    textAlign: 'center'
                  }}
                >
                  <Flame size={13} style={{ flexShrink: 0 }} />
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
