/**
 * Unified Configuration for Examer:
 * - Current Focus: DBMS, OS, COA Supplies (2024 Scheme • CSE • Forenoon)
 * - Ordered chronologically by exam date from the official Jan 2027 timetable.
 */

export const PLAYLIST_SUBJECTS = [
  {
    id: 'dbms',
    title: 'Database Management Systems',
    shortName: 'DBMS',
    code: 'PCCST402',
    mode: 'playlist',
    group: 'supply',
    badgeClass: 'badge-theory',
    accentColor: 'var(--accent-peach)',
    educator: 'Complete DBMS Playlist',
    sourceNote: 'Databases (DBMS) Complete Playlist — 225 lectures (44.3 hrs) • Forenoon Exam.',
    examDate: '2027-01-08',
    displayDate: 'Jan 8, 2027 (Fri • FN)',
    modules: [
      'ER Model & Relational Model',
      'Relational Algebra & Tuple Calculus',
      'Structured Query Language (SQL)',
      'Functional Dependencies & Normalization (1NF-BCNF)',
      'Transaction Processing & ACID Properties',
      'Concurrency Control & Serializability',
      'File Organization, Indexing & B/B+ Trees'
    ]
  },
  {
    id: 'os',
    title: 'Operating Systems',
    shortName: 'OS',
    code: 'PCCST403',
    mode: 'playlist',
    group: 'supply',
    badgeClass: 'badge-theory',
    accentColor: 'var(--accent-red)',
    educator: 'Vishvadeep Gothi (OS)',
    sourceNote: 'Operating System by Vishvadeep Gothi — 62 lectures (52.7 hrs) • Forenoon Exam.',
    examDate: '2027-01-11',
    displayDate: 'Jan 11, 2027 (Mon • FN)',
    modules: [
      'Process Management & Threads',
      'CPU Scheduling Algorithms',
      'Process Synchronization & Semaphores',
      'Classical IPC Problems & Deadlocks',
      'Main Memory Management & Paging',
      'Virtual Memory & Page Replacement',
      'File Systems & Disk Scheduling'
    ]
  },
  {
    id: 'coa',
    title: 'Computer Organization & Architecture',
    shortName: 'COA',
    code: 'PBCST404',
    mode: 'playlist',
    group: 'supply',
    badgeClass: 'badge-theory',
    accentColor: 'var(--accent-yellow)',
    educator: 'Vishvadeep Gothi (COA 2.0)',
    sourceNote: 'COA 2.0 by Vishvadeep Gothi — 70 lectures (66.7 hrs) • Forenoon Exam.',
    examDate: '2027-01-13',
    displayDate: 'Jan 13, 2027 (Wed • FN)',
    modules: [
      'Machine Instructions & Addressing Modes',
      'ALU, Computer Arithmetic & Number Representation',
      'Hardwired & Microprogrammed Control Unit',
      'Memory Hierarchy & Cache Memory Mapping',
      'Instruction Pipelining & Pipeline Hazards',
      'I/O Organization, Programmed I/O, DMA & Interrupts'
    ]
  }
];

export const UNIFIED_TIMETABLE = [
  {
    date: '2027-01-08',
    displayDate: 'Jan 8 (Fri)',
    subject: 'Database Management Systems (DBMS)',
    code: 'PCCST402',
    type: 'Forenoon',
    mode: 'Playlist',
    subjectId: 'dbms'
  },
  {
    date: '2027-01-11',
    displayDate: 'Jan 11 (Mon)',
    subject: 'Operating Systems (OS)',
    code: 'PCCST403',
    type: 'Forenoon',
    mode: 'Playlist',
    subjectId: 'os'
  },
  {
    date: '2027-01-13',
    displayDate: 'Jan 13 (Wed)',
    subject: 'Computer Organization & Architecture (COA)',
    code: 'PBCST404',
    type: 'Forenoon',
    mode: 'Playlist',
    subjectId: 'coa'
  }
];
