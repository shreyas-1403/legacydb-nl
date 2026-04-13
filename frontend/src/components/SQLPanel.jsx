import { useState } from 'react'

const confidenceConfig = {
  high:   { color: '#10b981', label: 'HIGH CONFIDENCE', bg: 'rgba(16, 185, 129, 0.15)' },
  medium: { color: '#f59e0b', label: 'MEDIUM CONFIDENCE', bg: 'rgba(245, 158, 11, 0.15)' },
  low:    { color: '#ef4444', label: 'LOW CONFIDENCE',  bg: 'rgba(239, 68, 68, 0.15)' }
}

export default function SQLPanel({ sql, explanation, assumptions, confidence }) {
  const [copied, setCopied] = useState(false)
  const c = confidenceConfig[confidence] || confidenceConfig.medium

  const copy = () => {
    navigator.clipboard.writeText(sql)
    setCopied(true)
    setTimeout(() => setCopied(false), 2000)
  }

  return (
    <div className="glass-panel" style={{ borderRadius: 'var(--radius)', overflow: 'hidden', boxShadow: '0 4px 20px rgba(0,0,0,0.2)' }}>
      {/* Header */}
      <div style={{
        padding: '12px 20px', borderBottom: '1px solid var(--border)',
        display: 'flex', alignItems: 'center', justifyContent: 'space-between',
        background: 'rgba(0, 0, 0, 0.3)'
      }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
          <div style={{ display: 'flex', gap: 6 }}>
            <div style={{ width: 12, height: 12, borderRadius: '50%', background: '#ff5f56' }} />
            <div style={{ width: 12, height: 12, borderRadius: '50%', background: '#ffbd2e' }} />
            <div style={{ width: 12, height: 12, borderRadius: '50%', background: '#27c93f' }} />
          </div>
          <span style={{ fontFamily: 'Inter', fontWeight: 600, fontSize: 13, color: 'var(--text-muted)', letterSpacing: '0.05em', marginLeft: 8 }}>GENERATED SQL</span>
          <span style={{
            fontSize: 10, padding: '4px 10px', borderRadius: 20, fontFamily: 'Inter', fontWeight: 600,
            background: c.bg, color: c.color, letterSpacing: '0.05em', border: `1px solid ${c.color}33`
          }}>{c.label}</span>
        </div>
        <button onClick={copy} style={{
          padding: '6px 14px', background: copied ? 'var(--accent-glow)' : 'rgba(255, 255, 255, 0.05)',
          border: `1px solid ${copied ? 'var(--accent)' : 'var(--border)'}`,
          borderRadius: 8, color: copied ? 'var(--accent)' : 'var(--text-secondary)',
          fontSize: 12, fontWeight: 600, cursor: 'pointer', fontFamily: 'Inter', transition: 'all .2s ease'
        }}
        onMouseEnter={e => { if(!copied) e.target.style.background = 'rgba(255, 255, 255, 0.1)' }}
        onMouseLeave={e => { if(!copied) e.target.style.background = 'rgba(255, 255, 255, 0.05)' }}>
          {copied ? 'COPIED ✓' : 'COPY CODE'}
        </button>
      </div>

      {/* SQL Code */}
      <pre style={{
        margin: 0, padding: '24px 20px',
        background: 'rgba(0, 0, 0, 0.5)', color: '#38bdf8',
        fontSize: 14, fontFamily: 'IBM Plex Mono, monospace',
        overflowX: 'auto', lineHeight: 1.6,
        borderBottom: '1px solid var(--border)'
      }}>
        {sql}
      </pre>

      {/* Explanation */}
      <div style={{ padding: '20px' }}>
        <div style={{ fontSize: 14, color: 'var(--text-primary)', lineHeight: 1.7, fontFamily: 'Inter' }}>
          {explanation}
        </div>
        {assumptions && assumptions !== 'None' && (
          <div style={{
            marginTop: 16, padding: '12px 16px',
            background: 'rgba(245, 158, 11, 0.1)', borderRadius: 8,
            borderLeft: '4px solid var(--warning)',
            fontSize: 13, color: 'var(--text-secondary)', fontFamily: 'Inter'
          }}>
            <span style={{ fontWeight: 600, color: 'var(--warning)', marginRight: 4 }}>Note:</span> 
            {assumptions}
          </div>
        )}
      </div>
    </div>
  )
}