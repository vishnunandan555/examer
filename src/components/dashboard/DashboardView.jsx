import React from 'react';
import UrgencyBanner from './UrgencyBanner';
import SubjectKpiGrid from './SubjectKpiGrid';
import ExamTimetable from './ExamTimetable';
import OverallProgressSummary from './OverallProgressSummary';

export default function DashboardView({
  syllabusSubjects = {},
  playlistSubjects = [],
  timeUnitMode,
  toggleTimeUnit,
  timetable,
  lastUpdatedDisplay,
  nextExam,
  overallPrediction,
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
        onNavigate={onNavigate}
      />

      {/* 2. Unified Subject KPI Grid (Dec Syllabus, Jan Exams, GATE) */}
      <SubjectKpiGrid
        syllabusSubjects={syllabusSubjects}
        playlistSubjects={playlistSubjects}
        timeUnitMode={timeUnitMode}
        toggleTimeUnit={toggleTimeUnit}
        showCompletedExams={showCompletedExams}
        onNavigate={onNavigate}
      />

      {/* 3. Official Examination & GATE Schedule */}
      <ExamTimetable
        timetable={timetable}
        lastUpdatedDisplay={lastUpdatedDisplay}
        nextExam={nextExam}
        onNavigate={onNavigate}
      />

      {/* 4. Unified Readiness Summary */}
      <OverallProgressSummary
        totalTopics={totalTopics}
        completedTopics={completedTopics}
        totalVideos={totalVideos}
        completedVideos={completedVideos}
        nextExam={nextExam}
        overallPrediction={overallPrediction}
        onNavigate={onNavigate}
      />
    </div>
  );
}
