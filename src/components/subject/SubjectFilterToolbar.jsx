import React from 'react';
import { Search, Filter, CheckCircle2, RotateCcw, Eye, EyeOff } from 'lucide-react';

export default function SubjectFilterToolbar({
  modules,
  selectedModule,
  setSelectedModule,
  searchQuery,
  setSearchQuery,
  displayedVideos,
  onMarkBatch,
  showCompleted,
  setShowCompleted
}) {
  return (
    <div
      className="card"
      style={{
        padding: '0.75rem',
        marginBottom: '0.85rem',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        flexWrap: 'wrap',
        gap: '0.65rem'
      }}
    >
      {/* Left: Search & Module Filter */}
      <div className="mobile-toolbar-inputs" style={{ display: 'flex', alignItems: 'center', gap: '0.45rem', flexWrap: 'wrap', flex: '1 1 auto', minWidth: 0 }}>
        <div
          className="mobile-toolbar-search"
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: '0.35rem',
            backgroundColor: 'var(--bg-overlay)',
            padding: '0.25rem 0.55rem',
            borderRadius: '5px',
            border: '1px solid var(--border-default)',
            flexGrow: 1,
            maxWidth: '280px',
            minWidth: 0
          }}
        >
          <Search size={13} color="var(--text-dim)" />
          <input
            type="text"
            placeholder="Search videos..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            style={{
              background: 'none',
              border: 'none',
              outline: 'none',
              color: 'var(--text-main)',
              fontSize: '0.75rem',
              width: '100%'
            }}
          />
        </div>

        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: '0.35rem',
            backgroundColor: 'var(--bg-overlay)',
            padding: '0.25rem 0.55rem',
            borderRadius: '5px',
            border: '1px solid var(--border-default)',
            minWidth: 0,
            maxWidth: '100%',
            flex: '1 1 180px'
          }}
        >
          <Filter size={12} color="var(--text-dim)" style={{ flexShrink: 0 }} />
          <select
            value={selectedModule}
            onChange={(e) => setSelectedModule(e.target.value)}
            style={{
              background: 'none',
              border: 'none',
              color: 'var(--text-main)',
              fontSize: '0.75rem',
              outline: 'none',
              cursor: 'pointer',
              width: '100%',
              minWidth: 0,
              textOverflow: 'ellipsis'
            }}
          >
            <option value="ALL" style={{ background: 'var(--bg-surface)' }}>All Modules</option>
            {modules.map((m) => (
              <option key={m} value={m} style={{ background: 'var(--bg-surface)' }}>
                {m}
              </option>
            ))}
          </select>
        </div>
      </div>

      {/* Right: Batch Actions & Show Completed */}
      <div className="mobile-toolbar-actions" style={{ display: 'flex', alignItems: 'center', gap: '0.45rem', flexWrap: 'wrap' }}>
        <button
          onClick={() => onMarkBatch(displayedVideos, true)}
          title="Mark visible videos completed"
          style={{
            backgroundColor: 'var(--bg-active)',
            border: '1px solid var(--border-default)',
            color: 'var(--accent-green)',
            borderRadius: '4px',
            padding: '0.25rem 0.5rem',
            fontSize: '0.72rem',
            cursor: 'pointer',
            display: 'flex',
            alignItems: 'center',
            gap: '0.25rem'
          }}
        >
          <CheckCircle2 size={12} /> Check All
        </button>

        <button
          onClick={() => onMarkBatch(displayedVideos, false)}
          title="Uncheck visible videos"
          style={{
            backgroundColor: 'var(--bg-active)',
            border: '1px solid var(--border-default)',
            color: 'var(--text-dim)',
            borderRadius: '4px',
            padding: '0.25rem 0.5rem',
            fontSize: '0.72rem',
            cursor: 'pointer',
            display: 'flex',
            alignItems: 'center',
            gap: '0.25rem'
          }}
        >
          <RotateCcw size={12} /> Reset
        </button>

        <button
          type="button"
          onClick={() => setShowCompleted((prev) => !prev)}
          title={showCompleted ? 'Click to hide completed videos' : 'Click to show completed videos'}
          style={{
            backgroundColor: showCompleted ? 'rgba(56, 189, 248, 0.14)' : 'rgba(248, 113, 113, 0.1)',
            border: showCompleted ? '1px solid var(--accent-blue)' : '1px solid rgba(248, 113, 113, 0.35)',
            color: showCompleted ? 'var(--accent-blue)' : 'var(--accent-red)',
            borderRadius: '4px',
            padding: '0.25rem 0.55rem',
            fontSize: '0.72rem',
            cursor: 'pointer',
            display: 'flex',
            alignItems: 'center',
            gap: '0.3rem',
            fontWeight: 600,
            transition: 'all 0.15s ease'
          }}
        >
          {showCompleted ? <Eye size={12} /> : <EyeOff size={12} />}
          <span>{showCompleted ? 'Completed: Shown' : 'Completed: Hidden'}</span>
        </button>
      </div>
    </div>
  );
}
