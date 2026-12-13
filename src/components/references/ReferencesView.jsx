import React from 'react';
import { BookOpen, Video, Clock, Info, Layers } from 'lucide-react';

export default function ReferencesView({ lastUpdatedDisplay }) {
  const activeSupplies = [
    {
      code: 'PCCST402',
      title: 'Database Management Systems (DBMS)',
      type: 'Forenoon • YT Playlist',
      targetDate: 'Jan 8, 2027 (Fri • FN)',
      note: 'Complete DBMS Playlist — 225 lectures (44.3 hrs) linked via YT Playlist.',
      color: 'var(--accent-peach)'
    },
    {
      code: 'PCCST403',
      title: 'Operating Systems (OS)',
      type: 'Forenoon • YT Playlist',
      targetDate: 'Jan 11, 2027 (Mon • FN)',
      note: 'Operating System by Vishvadeep Gothi — 62 lectures (52.7 hrs) linked via YT Playlist.',
      color: 'var(--accent-red)'
    },
    {
      code: 'PBCST404',
      title: 'Computer Organization & Architecture (COA)',
      type: 'Forenoon • YT Playlist',
      targetDate: 'Jan 13, 2027 (Wed • FN)',
      note: 'COA 2.0 by Vishvadeep Gothi — 70 lectures (66.7 hrs) linked via YT Playlist.',
      color: 'var(--accent-yellow)'
    }
  ];

  const futureWatchlist = [
    {
      code: 'UCHUT346/347',
      shortName: 'Economics / Ethics',
      title: 'Engineering Economics & Ethics',
      semester: 'Jan 18, 2027 (Mon • FN)',
      color: 'var(--accent-pink)'
    },
    {
      code: 'CST307',
      shortName: 'S5 ML',
      title: 'Machine Learning',
      semester: 'S5 (Possible)',
      color: 'var(--accent-blue)'
    },
    {
      code: 'PCCST502',
      shortName: 'S5 DAA',
      title: 'Design & Analysis of Algorithms',
      semester: 'S5 (Possible)',
      color: 'var(--accent-purple)'
    }
  ];

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
      {/* 1. About & Current Focus Header */}
      <div className="card" style={{ padding: '1.25rem' }}>
        <div
          style={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            marginBottom: '0.65rem',
            flexWrap: 'wrap',
            gap: '0.5rem'
          }}
        >
          <div>
            <h3 style={{ fontSize: '1.05rem', fontWeight: 700, display: 'flex', alignItems: 'center', gap: '0.45rem', margin: 0 }}>
              <BookOpen size={18} color="var(--accent-purple)" /> About &amp; Supply Syllabus Overview
            </h3>
            <p style={{ color: 'var(--text-muted)', fontSize: '0.78rem', margin: '0.2rem 0 0' }}>
              Previous exam series cleared. Current active focus is strictly on COA, OS, and DBMS Supplies via YT Playlists.
            </p>
          </div>
          <span className="badge badge-optional mono">UPDATED: {lastUpdatedDisplay}</span>
        </div>

        <div
          style={{
            padding: '0.75rem',
            backgroundColor: 'var(--bg-overlay)',
            borderRadius: '6px',
            borderLeft: '3px solid var(--accent-blue)',
            fontSize: '0.76rem',
            color: 'var(--text-muted)',
            display: 'flex',
            alignItems: 'flex-start',
            gap: '0.5rem'
          }}
        >
          <Info size={15} color="var(--accent-blue)" style={{ flexShrink: 0, marginTop: '0.1rem' }} />
          <div>
            <strong style={{ color: 'var(--text-main)' }}>Completion Method:</strong> All three active Supply subjects
            (<strong>COA</strong>, <strong>OS</strong>, <strong>DBMS</strong>) are tracked using the{' '}
            <strong>YouTube Playlist</strong> method. Syllabus breakdowns and playlist items will be linked as they are added.
          </div>
        </div>
      </div>

      {/* 2. Active Focus Supply Cards */}
      <div>
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.45rem', marginBottom: '0.65rem' }}>
          <Video size={15} color="var(--accent-peach)" />
          <h3 style={{ fontSize: '0.9rem', fontWeight: 800, margin: 0, textTransform: 'uppercase', letterSpacing: '0.04em' }}>
            Current Focus • Supply Subjects
          </h3>
          <span className="badge badge-theory" style={{ fontSize: '0.6rem' }}>YT PLAYLIST</span>
        </div>

        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))',
            gap: '1rem'
          }}
        >
          {activeSupplies.map((item) => (
            <div
              key={item.code}
              className="card card-hover"
              style={{
                padding: '1.15rem',
                borderTop: `3px solid ${item.color}`,
                backgroundColor: 'var(--bg-surface)',
                display: 'flex',
                flexDirection: 'column',
                justifyContent: 'space-between',
                gap: '0.75rem'
              }}
            >
              <div>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '0.45rem' }}>
                  <span className="badge badge-module mono" style={{ fontSize: '0.68rem', fontWeight: 700, padding: '0.15rem 0.45rem' }}>
                    {item.code}
                  </span>
                  <span style={{ fontSize: '0.7rem', color: 'var(--text-dim)' }}>{item.type}</span>
                </div>
                <h4 style={{ margin: '0 0 0.25rem', fontSize: '0.98rem', fontWeight: 700, color: 'var(--text-main)' }}>
                  {item.title}
                </h4>
                <p style={{ margin: 0, fontSize: '0.75rem', color: 'var(--text-muted)', lineHeight: 1.5 }}>
                  {item.note}
                </p>
              </div>

              <div
                style={{
                  borderTop: '1px solid var(--border-subtle)',
                  paddingTop: '0.55rem',
                  display: 'flex',
                  justifyContent: 'space-between',
                  alignItems: 'center',
                  fontSize: '0.72rem',
                  color: 'var(--text-dim)'
                }}
              >
                <span>Target: {item.targetDate}</span>
                <span className="badge badge-core mono" style={{ fontSize: '0.62rem' }}>ACTIVE FOCUS</span>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* 3. Possible Future Supplies (Not Current Focus) */}
      <div className="card" style={{ padding: '1.15rem', border: '1px dashed var(--border-default)' }}>
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: '0.5rem', marginBottom: '0.75rem' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.45rem' }}>
            <Layers size={15} color="var(--text-dim)" />
            <h3 style={{ fontSize: '0.9rem', fontWeight: 800, margin: 0, textTransform: 'uppercase', letterSpacing: '0.04em', color: 'var(--text-muted)' }}>
              Possible Future Supplies (On Radar)
            </h3>
          </div>
          <span className="badge badge-optional mono" style={{ fontSize: '0.64rem' }}>
            NOT CURRENT FOCUS
          </span>
        </div>

        <p style={{ margin: '0 0 0.85rem', fontSize: '0.76rem', color: 'var(--text-dim)' }}>
          May have these papers later — kept here for reference only and excluded from active dashboard tracking:
        </p>

        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))',
            gap: '0.75rem'
          }}
        >
          {futureWatchlist.map((sub) => (
            <div
              key={sub.code}
              style={{
                padding: '0.85rem',
                backgroundColor: 'var(--bg-overlay)',
                borderRadius: '6px',
                border: '1px solid var(--border-subtle)',
                borderLeft: `3px solid ${sub.color}`
              }}
            >
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '0.35rem' }}>
                <span className="badge badge-optional mono" style={{ fontSize: '0.65rem', fontWeight: 700 }}>
                  {sub.shortName}
                </span>
                <span style={{ fontSize: '0.68rem', color: 'var(--text-dim)', display: 'inline-flex', alignItems: 'center', gap: '0.2rem' }}>
                  <Clock size={11} /> {sub.semester}
                </span>
              </div>
              <div style={{ fontSize: '0.85rem', fontWeight: 700, color: 'var(--text-main)' }}>
                {sub.title}
              </div>
              <div className="mono" style={{ fontSize: '0.7rem', color: 'var(--text-dim)', marginTop: '0.2rem' }}>
                {sub.code} • Deferred / Not Active
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
