import React from 'react';
import {
  Layers,
  Cpu,
  BarChart3,
  HardDrive,
  Flame,
  Network,
  Binary,
  Lightbulb,
  Code2,
  FileText,
  Eye,
  EyeOff
} from 'lucide-react';
import { getExamCountdown, isExamCompleted } from '../../utils/timeUtils';
import { DECEMBER_SYLLABUS_IDS, PLAYLIST_SUBJECTS } from '../../config/subjects';
import syllabusData from '../../data/syllabus_data.json';

const ICON_MAP = {
  mc: <Cpu size={13} color="var(--accent-purple)" />,
  da: <BarChart3 size={13} color="var(--accent-cyan)" />,
  dbms: <HardDrive size={13} color="var(--accent-peach)" />,
  os: <Cpu size={13} color="var(--accent-red)" />,
  coa: <Flame size={13} color="var(--accent-yellow)" />,
  cn: <Network size={13} color="var(--accent-blue)" />,
  dsa: <Binary size={13} color="var(--accent-green)" />,
  aptitude: <Lightbulb size={13} color="var(--accent-teal)" />,
  cprog: <Code2 size={13} color="var(--accent-purple)" />
};

const SHORT_MAP = {
  mc: 'MC',
  da: 'DA'
};

export default function NavigationTabs({
  activeTab,
  setActiveTab,
  showCompletedExams = false,
  setShowCompletedExams
}) {
  // 1. December Syllabus Subjects (MC, DA)
  const decTabs = DECEMBER_SYLLABUS_IDS
    .map((key) => {
      const subj = syllabusData.subjects?.[key];
      if (!subj) return null;
      const countdown = getExamCountdown(subj.examDate);
      return {
        id: key,
        label: SHORT_MAP[key] || subj.code,
        fullTitle: `${subj.title} (${subj.code}) • ${subj.displayDate} — ${countdown.formatted}`,
        badge: countdown.badgeText,
        isCompleted: countdown.isCompleted,
        isTop: false,
        icon: ICON_MAP[key]
      };
    })
    .filter(Boolean);

  // 2. January & GATE Playlist Subjects
  const playlistTabs = PLAYLIST_SUBJECTS.map((sub) => {
    const countdown = getExamCountdown(sub.examDate);
    return {
      id: sub.id,
      label: sub.shortName,
      fullTitle: `${sub.title} • ${sub.displayDate} — ${countdown.formatted}`,
      badge: sub.priority === 'top' ? 'P1' : countdown.badgeText,
      isCompleted: countdown.isCompleted,
      isTop: sub.priority === 'top',
      icon: ICON_MAP[sub.id]
    };
  });

  const combinedSubjectTabs = [...decTabs, ...playlistTabs];
  const completedCount = combinedSubjectTabs.filter((t) => t.isCompleted).length;
  const visibleSubjectTabs = combinedSubjectTabs.filter((t) => showCompletedExams || !t.isCompleted);

  const allTabs = [
    { id: 'dashboard', label: 'Dashboard', icon: <Layers size={13} />, fullTitle: 'Main Overview' },
    ...visibleSubjectTabs,
    {
      id: 'references',
      label: 'Syllabi',
      icon: <FileText size={13} color="var(--accent-purple)" />,
      fullTitle: 'Official Course Syllabi & References'
    }
  ];

  return (
    <div style={{ borderBottom: '1px solid var(--border-default)', backgroundColor: 'var(--bg-base)' }}>
      <div
        style={{
          maxWidth: '1440px',
          margin: '0 auto',
          padding: '0 0.75rem',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          gap: '0.5rem'
        }}
      >
        {/* Left Scrolling Tabs Container */}
        <div
          className="no-scrollbar"
          style={{
            display: 'flex',
            gap: '0.15rem',
            overflowX: 'auto',
            WebkitOverflowScrolling: 'touch',
            scrollbarWidth: 'none',
            msOverflowStyle: 'none',
            alignItems: 'center',
            flex: '1 1 auto',
            minWidth: 0
          }}
        >
          {allTabs.map((tab) => {
            const isActive = activeTab === tab.id;
            const isDone = tab.isCompleted;

            return (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                title={tab.fullTitle}
                style={{
                  padding: '0.6rem 0.55rem',
                  fontSize: '0.78rem',
                  fontWeight: isActive ? 700 : 500,
                  color: isActive ? 'var(--accent-blue)' : isDone ? 'var(--text-dim)' : 'var(--text-muted)',
                  borderBottom: isActive ? '2px solid var(--accent-blue)' : '2px solid transparent',
                  background: 'none',
                  borderTop: 'none',
                  borderLeft: 'none',
                  borderRight: 'none',
                  cursor: 'pointer',
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: '0.3rem',
                  whiteSpace: 'nowrap',
                  transition: 'all 0.15s ease',
                  flexShrink: 0,
                  opacity: isDone && !isActive ? 0.6 : 1
                }}
              >
                {tab.icon}
                <span style={{ textDecoration: isDone ? 'line-through' : 'none' }}>{tab.label}</span>
                {tab.badge && (
                  <span
                    className="badge mono"
                    style={{
                      fontSize: '0.6rem',
                      padding: '0.05rem 0.3rem',
                      backgroundColor: isDone
                        ? 'rgba(74, 222, 128, 0.12)'
                        : tab.isTop
                        ? 'rgba(248, 113, 113, 0.16)'
                        : isActive
                        ? 'rgba(96, 165, 250, 0.18)'
                        : 'var(--bg-active)',
                      color: isDone
                        ? 'var(--accent-green)'
                        : tab.isTop
                        ? 'var(--accent-red)'
                        : isActive
                        ? 'var(--accent-blue)'
                        : 'var(--text-dim)',
                      border: '1px solid var(--border-default)',
                      borderRadius: '4px'
                    }}
                  >
                    {tab.badge}
                  </span>
                )}
              </button>
            );
          })}
        </div>

        {/* Right-most Eye Toggle Button for Completed Exams */}
        {completedCount > 0 && setShowCompletedExams && (
          <button
            onClick={() => setShowCompletedExams(!showCompletedExams)}
            title={
              showCompletedExams
                ? 'Click to hide completed exams'
                : `Click to show ${completedCount} completed past exam${completedCount > 1 ? 's' : ''}`
            }
            style={{
              padding: '0.32rem 0.6rem',
              fontSize: '0.72rem',
              fontWeight: 600,
              color: showCompletedExams ? 'var(--accent-blue)' : 'var(--text-muted)',
              backgroundColor: showCompletedExams ? 'rgba(96, 165, 250, 0.12)' : 'var(--bg-surface)',
              border: showCompletedExams ? '1px solid var(--accent-blue)' : '1px solid var(--border-default)',
              borderRadius: '5px',
              cursor: 'pointer',
              display: 'inline-flex',
              alignItems: 'center',
              gap: '0.35rem',
              whiteSpace: 'nowrap',
              flexShrink: 0,
              transition: 'all 0.15s ease'
            }}
          >
            {showCompletedExams ? <Eye size={13} color="var(--accent-blue)" /> : <EyeOff size={13} />}
            <span>{showCompletedExams ? 'Hide Past' : `Past (${completedCount})`}</span>
          </button>
        )}
      </div>
    </div>
  );
}
