import React from 'react';
import UrgencyBanner from './UrgencyBanner';
import DashboardTrackBar from './DashboardTrackBar';
import SubjectKpiGrid from './SubjectKpiGrid';
import ExamTimetable from './ExamTimetable';
import OverallProgressSummary from './OverallProgressSummary';

export default function DashboardView({
  syllabusSubjects = {},
  playlistSubjects = [],
  activeViewMode,
  setActiveViewMode,
  playbackSpeed,
  timeUnitMode,
  toggleTimeUnit,
  timetable,
  lastUpdatedDisplay,
  nextExam,
  showCompletedExams = false,
  onNavigate
}) {
  const syllabusEntry = nextExam?.subjectId ? syllabusSubjects[nextExam.subjectId] : null;
  const playlistEntry = nextExam?.subjectId
    ? playlistSubjects.find((s) => s.id === nextExam.subjectId)
    : null;

  let totalTopics = 0;
  let completedTopics = 0;
  Object.values(syllabusSubjects).forEach((item) => {
    if (item.stats) {
      totalTopics += item.stats.totalTopics || 0;
      completedTopics += item.stats.completedTopics || 0;
    }
  });

  let totalVideos = 0;
  let completedVideos = 0;
  playlistSubjects.forEach((sub) => {
    if (sub.metrics) {
      totalVideos += sub.metrics.totalVids || 0;
      completedVideos += sub.metrics.completedVids || 0;
    }
  });

  return (
    <div>
      {/* 1. Immediate Focus Urgency Banner */}
      <UrgencyBanner
        nextExam={nextExam}
        syllabusEntry={syllabusEntry}
        playlistEntry={playlistEntry}
        playbackSpeed={playbackSpeed}
        onNavigate={onNavigate}
      />

      {/* 2. Playlist Track Selector */}
      <DashboardTrackBar
        activeViewMode={activeViewMode}
        setActiveViewMode={setActiveViewMode}
      />

      {/* 3. Unified Subject KPI Grid (Dec Syllabus, Jan Top Priority, GATE Core) */}
      <SubjectKpiGrid
        syllabusSubjects={syllabusSubjects}
        playlistSubjects={playlistSubjects}
        playbackSpeed={playbackSpeed}
        timeUnitMode={timeUnitMode}
        toggleTimeUnit={toggleTimeUnit}
        showCompletedExams={showCompletedExams}
        onNavigate={onNavigate}
      />

      {/* 4. Official Examination & GATE Schedule */}
      <ExamTimetable
        timetable={timetable}
        lastUpdatedDisplay={lastUpdatedDisplay}
        nextExam={nextExam}
        onNavigate={onNavigate}
      />

      {/* 5. Unified Readiness Summary */}
      <OverallProgressSummary
        totalTopics={totalTopics}
        completedTopics={completedTopics}
        totalVideos={totalVideos}
        completedVideos={completedVideos}
        nextExam={nextExam}
      />
    </div>
  );
}
