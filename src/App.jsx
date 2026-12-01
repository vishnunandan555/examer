import React, { useState, useEffect, useMemo } from 'react';
import syllabusData from './data/syllabus_data.json';
import appData from './data/playlist_data.json';
import { DECEMBER_SYLLABUS_IDS, PLAYLIST_SUBJECTS, UNIFIED_TIMETABLE } from './config/subjects';
import { getDaysLeft, isExamCompleted, getNextUpcomingExam } from './utils/timeUtils';
import { getSubjectSyllabusStats } from './utils/syllabusUtils';
import { getItemKey, getSubjectStats, getTrackMetrics } from './utils/metricsUtils';
import { pullFromCloud, pushToCloud, getCloudConfig } from './services/cloudSync';

// Common Components
import Navbar from './components/common/Navbar';
import NavigationTabs from './components/common/NavigationTabs';
import PasscodeModal from './components/common/PasscodeModal';
import SettingsModal from './components/common/SettingsModal';
import SyllabusModal from './components/common/SyllabusModal';

// Views
import DashboardView from './components/dashboard/DashboardView';
import SubjectSyllabusView from './components/syllabus/SubjectSyllabusView';
import SubjectView from './components/subject/SubjectView';
import ReferencesView from './components/references/ReferencesView';

// Production PIN is injected via PIN or VITE_PIN. If missing, no secret works.
const CONFIGURED_PIN = import.meta.env.VITE_PIN || '';

export default function App() {
  // Navigation & View Mode State
  const [activeTab, setActiveTab] = useState('dashboard');
  const [activeViewMode, setActiveViewMode] = useState(() => {
    try {
      return localStorage.getItem('examer_active_track_v1') || 'study';
    } catch (e) {
      return 'study';
    }
  });
  const [selectedModule, setSelectedModule] = useState('ALL');
  const [searchQuery, setSearchQuery] = useState('');

  // Speed & Time Formatting Preferences (Playlist subjects)
  const [playbackSpeed, setPlaybackSpeed] = useState(() => {
    try {
      const saved = localStorage.getItem('examer_playback_speed_v1');
      return saved ? parseFloat(saved) : 1.5;
    } catch (e) {
      return 1.5;
    }
  });

  const [timeUnitMode, setTimeUnitMode] = useState(() => {
    try {
      return localStorage.getItem('examer_time_unit_v1') || 'hrs';
    } catch (e) {
      return 'hrs';
    }
  });

  // Unified Completion State (merges syllabus + playlist keys cleanly)
  const [completedMap, setCompletedMap] = useState(() => {
    try {
      const playlistSaved = JSON.parse(localStorage.getItem('examer_completed_v1') || '{}');
      const syllabusSaved = JSON.parse(localStorage.getItem('examer_syllabus_completed_v1') || '{}');
      return { ...syllabusSaved, ...playlistSaved };
    } catch (e) {
      return {};
    }
  });

  const [showCompleted, setShowCompleted] = useState(() => {
    try {
      const saved = localStorage.getItem('examer_show_completed_v1');
      return saved !== null ? saved === 'true' : true;
    } catch (e) {
      return true;
    }
  });

  const [animatingOutKeys, setAnimatingOutKeys] = useState({});

  // Past / Concluded Exam Visibility (Hidden by default, toggled with eye button)
  const [showCompletedExams, setShowCompletedExams] = useState(() => {
    try {
      return localStorage.getItem('examer_show_completed_exams_v1') === 'true';
    } catch (e) {
      return false;
    }
  });

  useEffect(() => {
    try {
      localStorage.setItem('examer_show_completed_exams_v1', String(showCompletedExams));
    } catch (e) {}
  }, [showCompletedExams]);

  // Security Passcode State: Locks on reload/refresh for privacy
  const [isUnlocked, setIsUnlocked] = useState(false);

  useEffect(() => {
    try {
      localStorage.removeItem('examer_unlocked_v1');
    } catch (e) {}
  }, []);

  const [passcode, setPasscode] = useState(() => {
    try {
      return localStorage.getItem('examer_passcode_v1') || CONFIGURED_PIN;
    } catch (e) {
      return CONFIGURED_PIN;
    }
  });

  const hasPinConfigured = Boolean(passcode && passcode.trim().length > 0);

  // Modal Dialogs State
  const [showSettingsModal, setShowSettingsModal] = useState(false);
  const [expandedSyllabus, setExpandedSyllabus] = useState(false);

  // Progressive Web App (PWA) Install Prompt
  const [deferredPrompt, setDeferredPrompt] = useState(null);

  useEffect(() => {
    const handleBeforeInstall = (e) => {
      e.preventDefault();
      setDeferredPrompt(e);
    };
    window.addEventListener('beforeinstallprompt', handleBeforeInstall);
    return () => window.removeEventListener('beforeinstallprompt', handleBeforeInstall);
  }, []);

  const handleInstallApp = async () => {
    if (!deferredPrompt) return;
    deferredPrompt.prompt();
    const { outcome } = await deferredPrompt.userChoice;
    if (outcome === 'accepted') {
      setDeferredPrompt(null);
    }
  };

  // Cloud Sync State
  const [cloudConfig, setCloudConfig] = useState(getCloudConfig);
  const [cloudSyncState, setCloudSyncState] = useState('idle'); // 'idle' | 'syncing' | 'synced' | 'error'
  const [cloudMsg, setCloudMsg] = useState('');

  // Persist Preferences
  useEffect(() => {
    try {
      localStorage.setItem('examer_active_track_v1', activeViewMode);
    } catch (e) {}
  }, [activeViewMode]);

  useEffect(() => {
    try {
      localStorage.setItem('examer_playback_speed_v1', String(playbackSpeed));
    } catch (e) {}
  }, [playbackSpeed]);

  useEffect(() => {
    try {
      localStorage.setItem('examer_time_unit_v1', timeUnitMode);
    } catch (e) {}
  }, [timeUnitMode]);

  useEffect(() => {
    try {
      localStorage.setItem('examer_show_completed_v1', String(showCompleted));
    } catch (e) {}
  }, [showCompleted]);

  // Persist Completion State & Auto-Sync to Cloud
  useEffect(() => {
    try {
      localStorage.setItem('examer_completed_v1', JSON.stringify(completedMap));
      localStorage.setItem('examer_syllabus_completed_v1', JSON.stringify(completedMap));
    } catch (e) {}

    if (cloudConfig.enabled && cloudConfig.endpoint) {
      setCloudSyncState('syncing');
      pushToCloud(completedMap)
        .then(() => {
          setCloudSyncState('synced');
          setCloudMsg(`Synced at ${new Date().toLocaleTimeString()}`);
        })
        .catch((err) => {
          setCloudSyncState('error');
          setCloudMsg(err.message);
        });
    }
  }, [completedMap, cloudConfig.enabled, cloudConfig.endpoint]);

  // Pull from Cloud on Initial Unlock
  useEffect(() => {
    if (!isUnlocked || !cloudConfig.enabled || !cloudConfig.endpoint) return;

    let isMounted = true;
    setCloudSyncState('syncing');
    pullFromCloud()
      .then((remoteData) => {
        if (!isMounted) return;
        if (remoteData && typeof remoteData === 'object') {
          setCompletedMap((prev) => ({
            ...prev,
            ...remoteData
          }));
          setCloudSyncState('synced');
          setCloudMsg('Pulled latest from cloud');
        } else {
          setCloudSyncState('synced');
        }
      })
      .catch((err) => {
        if (!isMounted) return;
        setCloudSyncState('error');
        setCloudMsg(err.message);
      });

    return () => {
      isMounted = false;
    };
  }, [isUnlocked, cloudConfig.enabled, cloudConfig.endpoint]);

  // Live 1-second tick for real-time countdowns
  const [liveTick, setLiveTick] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setLiveTick((prev) => (prev + 1) % 1000000);
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  // 1. December Syllabus Subjects (MC, DA)
  const syllabusSubjects = useMemo(() => {
    const map = {};
    if (!syllabusData?.subjects) return map;

    DECEMBER_SYLLABUS_IDS.forEach((key) => {
      const subj = syllabusData.subjects[key];
      if (!subj) return;
      const days = getDaysLeft(subj.examDate);
      map[key] = {
        data: subj,
        days,
        stats: getSubjectSyllabusStats(subj, completedMap, days)
      };
    });
    return map;
  }, [completedMap, liveTick]);

  // 2. January & GATE Playlist Subjects
  const playlists = useMemo(() => {
    return {
      dbms: [],
      os: [],
      coa: [],
      cn: appData.cn_all || [],
      dsa: appData.dsa_all || [],
      aptitude: [],
      cprog: []
    };
  }, []);

  const playlistSubjects = useMemo(() => {
    return PLAYLIST_SUBJECTS.map((sub) => {
      const list = playlists[sub.id] || [];
      const stats = getSubjectStats(list, completedMap, playbackSpeed);
      const days = getDaysLeft(sub.examDate);
      const metrics = getTrackMetrics(stats, days, activeViewMode, playbackSpeed);

      return {
        ...sub,
        list,
        stats,
        days,
        daysLeft: days,
        metrics,
        syllabusNote: sub.sourceNote
      };
    });
  }, [playlists, completedMap, playbackSpeed, activeViewMode, liveTick]);

  // Next Upcoming Actionable Exam
  const nextExam = useMemo(() => {
    return getNextUpcomingExam(UNIFIED_TIMETABLE);
  }, [liveTick]);

  // Auto-redirect to dashboard if user is viewing a concluded exam while past exams are hidden
  useEffect(() => {
    if (!showCompletedExams && activeTab !== 'dashboard' && activeTab !== 'references') {
      const syl = syllabusData.subjects?.[activeTab];
      const pl = PLAYLIST_SUBJECTS.find((s) => s.id === activeTab);
      const dateStr = syl?.examDate || pl?.examDate;
      if (dateStr && isExamCompleted(dateStr)) {
        setActiveTab('dashboard');
      }
    }
  }, [showCompletedExams, activeTab]);

  // Active Subject Resolution (either Syllabus or Playlist)
  const currentSyllabusSubject = DECEMBER_SYLLABUS_IDS.includes(activeTab)
    ? syllabusSubjects[activeTab]
    : null;

  const currentPlaylistSubject = useMemo(() => {
    return playlistSubjects.find((s) => s.id === activeTab) || null;
  }, [activeTab, playlistSubjects]);

  const activePaceData = useMemo(() => {
    if (!currentPlaylistSubject) {
      return { pace: 0, color: '#4ade80', stress: 'Relaxed', trackLabel: 'Core Track', hasWarning: false };
    }
    const m = currentPlaylistSubject.metrics;
    return {
      pace: m.pace,
      color: m.paceColor,
      stress: m.stress,
      trackLabel: m.trackName,
      hasWarning: m.hasWarning
    };
  }, [currentPlaylistSubject]);

  // Filtered Video List for Active Playlist Subject
  const displayedVideos = useMemo(() => {
    if (!currentPlaylistSubject) return [];
    let items = currentPlaylistSubject.list;

    if (activeViewMode === 'study') {
      items = items.filter((v) => v.Status === 'Core' || v.Status === 'Optional');
    } else if (activeViewMode === 'core') {
      items = items.filter((v) => v.Status === 'Core');
    } else if (activeViewMode === 'optional') {
      items = items.filter((v) => v.Status === 'Optional');
    } else if (activeViewMode === 'removed') {
      items = items.filter((v) => v.Status === 'Removed');
    }

    if (selectedModule !== 'ALL') {
      items = items.filter((v) => v.Module && v.Module.includes(selectedModule));
    }

    if (searchQuery.trim() !== '') {
      const q = searchQuery.toLowerCase();
      items = items.filter(
        (v) =>
          v.Title.toLowerCase().includes(q) ||
          v.Topic.toLowerCase().includes(q) ||
          v.Reason.toLowerCase().includes(q) ||
          String(v.Index).includes(q)
      );
    }

    if (!showCompleted) {
      items = items.filter((v) => {
        const key = getItemKey(v);
        const isDone = !!completedMap[key];
        const isAnimating = !!animatingOutKeys[key];
        return !isDone || isAnimating;
      });
    }

    return items;
  }, [currentPlaylistSubject, activeViewMode, selectedModule, searchQuery, showCompleted, completedMap, animatingOutKeys]);

  // Syllabus Topic Completion Toggle (with subtopics & animation)
  const toggleSyllabusComplete = (topicId, subtopicIds = []) => {
    const willBeCompleted = !completedMap[topicId];

    if (willBeCompleted && !showCompleted) {
      setAnimatingOutKeys((prev) => ({ ...prev, [topicId]: true }));
      setCompletedMap((prev) => {
        const next = { ...prev, [topicId]: true };
        subtopicIds.forEach((sid) => {
          next[sid] = true;
        });
        return next;
      });

      setTimeout(() => {
        setAnimatingOutKeys((prev) => {
          const next = { ...prev };
          delete next[topicId];
          return next;
        });
      }, 450);
    } else {
      if (animatingOutKeys[topicId]) {
        setAnimatingOutKeys((prev) => {
          const next = { ...prev };
          delete next[topicId];
          return next;
        });
      }
      setCompletedMap((prev) => {
        const next = { ...prev };
        if (willBeCompleted) {
          next[topicId] = true;
          subtopicIds.forEach((sid) => {
            next[sid] = true;
          });
        } else {
          delete next[topicId];
          subtopicIds.forEach((sid) => {
            delete next[sid];
          });
        }
        return next;
      });
    }
  };

  // Two-way Subtopic Toggle
  const toggleSubtopic = (subtopicId, parentTopicId, siblingSubtopicIds = []) => {
    const willBeCompleted = !completedMap[subtopicId];

    setCompletedMap((prev) => {
      const next = { ...prev };
      if (willBeCompleted) {
        next[subtopicId] = true;
      } else {
        delete next[subtopicId];
      }

      if (parentTopicId && siblingSubtopicIds.length > 0) {
        const allSiblingsDone = siblingSubtopicIds.every((id) => !!next[id]);
        if (allSiblingsDone) {
          next[parentTopicId] = true;
        } else {
          delete next[parentTopicId];
        }
      }

      return next;
    });
  };

  // Playlist Video Completion Toggle
  const toggleVideoComplete = (itemKey) => {
    const willBeCompleted = !completedMap[itemKey];

    if (willBeCompleted && !showCompleted) {
      setAnimatingOutKeys((prev) => ({ ...prev, [itemKey]: true }));
      setCompletedMap((prev) => ({
        ...prev,
        [itemKey]: true
      }));

      setTimeout(() => {
        setAnimatingOutKeys((prev) => {
          const next = { ...prev };
          delete next[itemKey];
          return next;
        });
      }, 450);
    } else {
      if (animatingOutKeys[itemKey]) {
        setAnimatingOutKeys((prev) => {
          const next = { ...prev };
          delete next[itemKey];
          return next;
        });
      }
      setCompletedMap((prev) => ({
        ...prev,
        [itemKey]: !prev[itemKey]
      }));
    }
  };

  const markSyllabusBatch = (topicIds, done) => {
    setCompletedMap((prev) => {
      const next = { ...prev };
      topicIds.forEach((id) => {
        if (done) next[id] = true;
        else delete next[id];
      });
      return next;
    });
  };

  const markPlaylistBatch = (items, done) => {
    setCompletedMap((prev) => {
      const next = { ...prev };
      items.forEach((item) => {
        const key = getItemKey(item);
        if (done) next[key] = true;
        else delete next[key];
      });
      return next;
    });
  };

  const toggleTimeUnit = () => {
    setTimeUnitMode((prev) => (prev === 'days' ? 'hrs' : 'days'));
  };

  const handleManualPull = async () => {
    setCloudSyncState('syncing');
    try {
      const remote = await pullFromCloud();
      if (remote && typeof remote === 'object') {
        setCompletedMap((prev) => ({ ...prev, ...remote }));
        setCloudSyncState('synced');
        setCloudMsg(`Successfully pulled ${Object.keys(remote).length} completion records.`);
      }
    } catch (e) {
      setCloudSyncState('error');
      setCloudMsg(e.message);
    }
  };

  const handleManualPush = async () => {
    setCloudSyncState('syncing');
    try {
      await pushToCloud(completedMap);
      setCloudSyncState('synced');
      setCloudMsg(`Successfully pushed ${Object.keys(completedMap).length} records to cloud.`);
    } catch (e) {
      setCloudSyncState('error');
      setCloudMsg(e.message);
    }
  };

  const handleLockDashboard = () => {
    setIsUnlocked(false);
    setShowSettingsModal(false);
  };

  const handleUnlock = () => {
    setIsUnlocked(true);
  };

  // If locked, render Minimalist Passcode Gate
  if (!isUnlocked) {
    return (
      <PasscodeModal
        passcode={passcode}
        hasPinConfigured={hasPinConfigured}
        onUnlock={handleUnlock}
      />
    );
  }

  return (
    <div style={{ minHeight: '100vh', display: 'flex', flexDirection: 'column' }}>
      {/* 1. Global Navigation Bar */}
      <Navbar
        playbackSpeed={playbackSpeed}
        setPlaybackSpeed={setPlaybackSpeed}
        lastUpdatedDisplay={syllabusData.lastUpdatedDisplay}
        cloudSyncState={cloudSyncState}
        cloudConfig={cloudConfig}
        nextExam={nextExam}
        onOpenSettings={() => setShowSettingsModal(true)}
        onInstallApp={handleInstallApp}
        canInstall={!!deferredPrompt}
      />

      {/* 2. Primary Tab Switcher */}
      <NavigationTabs
        activeTab={activeTab}
        setActiveTab={(tabId) => {
          setActiveTab(tabId);
          setSelectedModule('ALL');
        }}
        showCompletedExams={showCompletedExams}
        setShowCompletedExams={setShowCompletedExams}
      />

      {/* 3. Main Views Container */}
      <main style={{ maxWidth: '1440px', width: '100%', margin: '1rem auto', padding: '0 1rem', flex: 1 }}>
        {activeTab === 'dashboard' && (
          <DashboardView
            syllabusSubjects={syllabusSubjects}
            playlistSubjects={playlistSubjects}
            activeViewMode={activeViewMode}
            setActiveViewMode={setActiveViewMode}
            playbackSpeed={playbackSpeed}
            timeUnitMode={timeUnitMode}
            toggleTimeUnit={toggleTimeUnit}
            timetable={UNIFIED_TIMETABLE}
            lastUpdatedDisplay={syllabusData.lastUpdatedDisplay}
            nextExam={nextExam}
            showCompletedExams={showCompletedExams}
            onNavigate={(tabId) => {
              setActiveTab(tabId);
              setSelectedModule('ALL');
            }}
          />
        )}

        {currentSyllabusSubject && (
          <SubjectSyllabusView
            subject={currentSyllabusSubject.data}
            daysLeft={currentSyllabusSubject.days}
            stats={currentSyllabusSubject.stats}
            completedMap={completedMap}
            animatingOutKeys={animatingOutKeys}
            onToggleComplete={toggleSyllabusComplete}
            onToggleSubtopic={toggleSubtopic}
            onMarkBatch={markSyllabusBatch}
            showCompleted={showCompleted}
            setShowCompleted={setShowCompleted}
            lastUpdatedDisplay={syllabusData.lastUpdatedDisplay}
          />
        )}

        {currentPlaylistSubject && (
          <SubjectView
            activeTab={activeTab}
            subjectData={currentPlaylistSubject}
            activeViewMode={activeViewMode}
            setActiveViewMode={setActiveViewMode}
            activePaceData={activePaceData}
            selectedModule={selectedModule}
            setSelectedModule={setSelectedModule}
            searchQuery={searchQuery}
            setSearchQuery={setSearchQuery}
            displayedVideos={displayedVideos}
            completedMap={completedMap}
            animatingOutKeys={animatingOutKeys}
            onToggleComplete={toggleVideoComplete}
            onMarkBatch={markPlaylistBatch}
            showCompleted={showCompleted}
            setShowCompleted={setShowCompleted}
            playbackSpeed={playbackSpeed}
            timeUnitMode={timeUnitMode}
            toggleTimeUnit={toggleTimeUnit}
            lastUpdatedDisplay={syllabusData.lastUpdatedDisplay}
            onOpenSyllabusModal={() => setExpandedSyllabus(true)}
          />
        )}

        {activeTab === 'references' && (
          <ReferencesView lastUpdatedDisplay={syllabusData.lastUpdatedDisplay} />
        )}
      </main>

      {/* Modals */}
      <SettingsModal
        isOpen={showSettingsModal}
        onClose={() => setShowSettingsModal(false)}
        passcode={passcode}
        setPasscode={setPasscode}
        onLockNow={handleLockDashboard}
        cloudConfig={cloudConfig}
        onManualPull={handleManualPull}
        onManualPush={handleManualPush}
        cloudSyncState={cloudSyncState}
        cloudMsg={cloudMsg}
        onInstallApp={handleInstallApp}
        canInstall={!!deferredPrompt}
      />

      <SyllabusModal
        isOpen={expandedSyllabus}
        onClose={() => setExpandedSyllabus(false)}
      />
    </div>
  );
}
