import React from 'react';
import { Info } from 'lucide-react';

export default function SyllabusNotice({ subjectData }) {
  return (
    <div
      className="card"
      style={{
        padding: '0.65rem 0.95rem',
        marginBottom: '0.85rem',
        backgroundColor: 'var(--bg-overlay)',
        borderLeft: '3px solid var(--accent-blue)',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        flexWrap: 'wrap',
        gap: '0.5rem',
        fontSize: '0.74rem',
        color: 'var(--text-muted)'
      }}
    >
      <div style={{ display: 'flex', alignItems: 'center', gap: '0.45rem', flexWrap: 'wrap' }}>
        <Info size={14} color="var(--accent-blue)" style={{ flexShrink: 0 }} />
        <span>
          <strong>{subjectData?.title || 'Subject'} ({subjectData?.code}):</strong>{' '}
          {subjectData?.sourceNote || 'YT Playlist completion track.'}
        </span>
      </div>
    </div>
  );
}
