/**
 * Unified Configuration for Examer:
 * - December Exams (MC, DA): Syllabus-based checklist
 * - Dec 12 Constitution MOOC: Timetable-only lightweight course (no tab/card)
 * - January Exams (DBMS, OS, COA): Playlist-based (Top Priority)
 * - GATE 2027 (Feb 1): Playlist-based (CN, DSA, General Aptitude, C Programming)
 */

export const DECEMBER_SYLLABUS_IDS = ['mc', 'da'];

export const PLAYLIST_SUBJECTS = [
  // January Top Priority Exams
  {
    id: 'dbms',
    title: 'Database Management Systems',
    shortName: 'DBMS',
    code: 'JAN 08 • Playlist',
    mode: 'playlist',
    priority: 'top',
    priorityLabel: 'TOP PRIORITY',
    badgeClass: 'badge-critical',
    accentColor: 'var(--accent-peach)',
    educator: 'Under Review / Selection TBD',
    sourceNote: 'DBMS Playlist curation — Scheduled for Jan 8, 2027.',
    examDate: '2027-01-08',
    displayDate: 'Jan 8, 2027',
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
    code: 'JAN 11 • Playlist',
    mode: 'playlist',
    priority: 'top',
    priorityLabel: 'TOP PRIORITY',
    badgeClass: 'badge-critical',
    accentColor: 'var(--accent-red)',
    educator: 'Viswadeep Gothi (VD Gothi)',
    sourceNote: 'Operating Systems by Viswadeep Gothi (VD Gothi) — High-Yield Exam & GATE Focus.',
    examDate: '2027-01-11',
    displayDate: 'Jan 11, 2027',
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
    code: 'JAN 13 • Playlist',
    mode: 'playlist',
    priority: 'top',
    priorityLabel: 'TOP PRIORITY',
    badgeClass: 'badge-critical',
    accentColor: 'var(--accent-yellow)',
    educator: 'Viswadeep Gothi (VD Gothi)',
    sourceNote: 'COA by Viswadeep Gothi (VD Gothi) — High-Yield Architecture & Hardware Fundamentals.',
    examDate: '2027-01-13',
    displayDate: 'Jan 13, 2027',
    modules: [
      'Machine Instructions & Addressing Modes',
      'ALU, Computer Arithmetic & Number Representation',
      'Hardwired & Microprogrammed Control Unit',
      'Memory Hierarchy & Cache Memory Mapping',
      'Instruction Pipelining & Pipeline Hazards',
      'I/O Organization, Programmed I/O, DMA & Interrupts'
    ]
  },

  // GATE 2027 (Feb 1) Playlist Tracks
  {
    id: 'cn',
    title: 'Computer Networks',
    shortName: 'CN',
    code: 'GATE • Playlist',
    mode: 'playlist',
    priority: 'gate',
    priorityLabel: 'GATE CORE',
    badgeClass: 'badge-theory',
    accentColor: 'var(--accent-blue)',
    educator: 'Comprehensive GATE Playlist',
    sourceNote: 'Computer Networks — Layering, Data Link, Routing Protocols, TCP/UDP & Application Protocols.',
    examDate: '2027-02-01',
    displayDate: 'Feb 1, 2027',
    modules: ['Module 1', 'Module 2', 'Module 3', 'Module 4']
  },
  {
    id: 'dsa',
    title: 'Data Structures & Algorithms',
    shortName: 'DSA',
    code: 'GATE • Playlist',
    mode: 'playlist',
    priority: 'gate',
    priorityLabel: 'GATE CORE',
    badgeClass: 'badge-theory',
    accentColor: 'var(--accent-green)',
    educator: 'Amit Khurana (Single Unified Playlist)',
    sourceNote: 'Unified Complete DSA Playlist by Amit Khurana — Single consolidated sequence.',
    examDate: '2027-02-01',
    displayDate: 'Feb 1, 2027',
    modules: [
      'Asymptotic Analysis & Recurrence Relations',
      'Arrays, Stacks, Queues & Circular Queues',
      'Linked Lists & Trees (BST, AVL, Heaps)',
      'Graphs, Greedy & Dynamic Programming'
    ]
  },
  {
    id: 'aptitude',
    title: 'General Aptitude',
    shortName: 'Aptitude',
    code: 'GATE 15M • Playlist',
    mode: 'playlist',
    priority: 'gate',
    priorityLabel: 'GATE CORE',
    badgeClass: 'badge-optional',
    accentColor: 'var(--accent-teal)',
    educator: 'Amit Khurana',
    sourceNote: 'General Aptitude (Quantitative, Analytical & Verbal) by Amit Khurana.',
    examDate: '2027-02-01',
    displayDate: 'Feb 1, 2027',
    modules: [
      'Quantitative Aptitude & Numerical Ability',
      'Analytical Reasoning & Logic',
      'Spatial & Diagrammatic Reasoning',
      'Verbal Ability & Reading Comprehension'
    ]
  },
  {
    id: 'cprog',
    title: 'C Programming',
    shortName: 'C Prog',
    code: 'GATE C • Playlist',
    mode: 'playlist',
    priority: 'gate',
    priorityLabel: 'FOUNDATIONS',
    badgeClass: 'badge-optional',
    accentColor: 'var(--accent-purple)',
    educator: "Beej's Guide to C Programming",
    sourceNote: "C Programming Reference & Problem-Solving Guide based on Beej's Guide to C.",
    examDate: '2027-02-01',
    displayDate: 'Feb 1, 2027',
    modules: [
      'C Syntax, Data Types & Control Flow',
      'Functions, Recursion & Scope',
      'Pointers, Arrays & Strings',
      'Dynamic Memory Allocation & File Handling'
    ]
  }
];

export const UNIFIED_TIMETABLE = [
  {
    date: '2026-12-03',
    displayDate: 'Dec 3',
    subject: 'Microcontrollers',
    code: 'CST309',
    type: 'Theory',
    mode: 'Syllabus',
    subjectId: 'mc'
  },
  {
    date: '2026-12-07',
    displayDate: 'Dec 7',
    subject: 'Data Analytics',
    code: 'CST311',
    type: 'Theory',
    mode: 'Syllabus',
    subjectId: 'da'
  },
  {
    date: '2026-12-12',
    displayDate: 'Dec 12',
    subject: 'Constitution MOOC',
    code: 'MOOC',
    type: 'Special',
    isLightCourse: true
  },
  {
    date: '2027-01-08',
    displayDate: 'Jan 8',
    subject: 'Database Management Systems (DBMS)',
    code: 'DBMS',
    type: 'Top Priority',
    mode: 'Playlist',
    subjectId: 'dbms'
  },
  {
    date: '2027-01-11',
    displayDate: 'Jan 11',
    subject: 'Operating Systems (OS • VD Gothi)',
    code: 'OS',
    type: 'Top Priority',
    mode: 'Playlist',
    subjectId: 'os'
  },
  {
    date: '2027-01-13',
    displayDate: 'Jan 13',
    subject: 'Computer Organization & Arch (COA • VD Gothi)',
    code: 'COA',
    type: 'Top Priority',
    mode: 'Playlist',
    subjectId: 'coa'
  },
  {
    date: '2027-02-01',
    displayDate: 'Feb 1',
    subject: 'GATE 2027 Examination',
    code: 'GATE CS',
    type: 'Milestone',
    mode: 'Playlist',
    subjectId: 'dsa'
  }
];
