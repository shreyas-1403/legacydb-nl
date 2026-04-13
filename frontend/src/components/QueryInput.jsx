import { useState } from 'react'

export default function QueryInput({ onSubmit, loading, history }) {
  const [question, setQuestion] = useState('')
  const [isFocused, setIsFocused] = useState(false)

  const handle = () => { if (question.trim() && !loading) onSubmit(question.trim()) }

  return (
    <div style={{ maxWidth: 900, margin: '0 auto' }}>
      <div className="glass-panel" style={{
        position: 'relative', borderRadius: 16, padding: '6px',
        boxShadow: isFocused ? '0 15px 35px -5px rgba(0, 0, 0, 0.5), 0 0 25px var(--accent-dim)' : '0 10px 25px -5px rgba(0, 0, 0, 0.3)',
        transition: 'all 0.3s cubic-bezier(0.4, 0, 0.2, 1)',
        border: `1px solid ${isFocused ? 'var(--accent)' : 'var(--border)'}`,
      }}>
        <span style={{
          position: 'absolute', left: 24, top: '50%', transform: 'translateY(-50%)',
          color: 'var(--accent)', fontSize: 20, pointerEvents: 'none',
          filter: isFocused ? 'drop-shadow(0 0 8px var(--accent-glow))' : 'none',
          transition: 'all 0.3s ease'
        }}>✦</span>
        <input
          value={question}
          onChange={e => setQuestion(e.target.value)}
          onKeyDown={e => e.key === 'Enter' && handle()}
          placeholder='Ask your database anything in plain English...'
          style={{
            width: '100%', padding: '16px 140px 16px 56px',
            background: 'transparent', border: 'none',
            color: 'var(--text-primary)',
            fontSize: 16, outline: 'none',
          }}
          onFocus={() => setIsFocused(true)}
          onBlur={() => setIsFocused(false)}
        />
        <button onClick={handle} disabled={loading || !question.trim()} style={{
          position: 'absolute', right: 8, top: '50%', transform: 'translateY(-50%)',
          padding: '10px 24px', 
          background: question.trim() ? 'linear-gradient(135deg, var(--accent) 0%, rgba(59, 130, 246, 0.9) 100%)' : 'var(--bg-hover)',
          border: 'none', borderRadius: 10, 
          color: question.trim() ? '#fff' : 'var(--text-muted)',
          fontSize: 14, fontWeight: 600, 
          cursor: question.trim() ? 'pointer' : 'not-allowed',
          transition: 'all .25s ease', letterSpacing: '0.05em',
          boxShadow: question.trim() ? '0 4px 12px var(--accent-dim)' : 'none'
        }}
        onMouseEnter={e => {
          if (question.trim()) e.target.style.transform = 'translateY(-50%) scale(1.05)';
        }}
        onMouseLeave={e => {
          if (question.trim()) e.target.style.transform = 'translateY(-50%) scale(1)';
        }}>
          {loading ? 'RUNNING...' : 'RUN'}
        </button>
      </div>

      {history.length > 0 && (
        <div style={{ marginTop: 16, display: 'flex', gap: 10, flexWrap: 'wrap', alignItems: 'center' }}>
          <span style={{ fontSize: 11, color: 'var(--text-muted)', fontWeight: 600, letterSpacing: '0.1em' }}>RECENT</span>
          {history.slice(0, 4).map((h, i) => (
            <button key={i} onClick={() => setQuestion(h.question)} style={{
              fontSize: 12, padding: '6px 14px',
              background: 'var(--bg-card)', border: '1px solid var(--border)',
              borderRadius: 20, color: 'var(--text-secondary)',
              cursor: 'pointer', transition: 'all .2s ease',
              boxShadow: '0 2px 4px rgba(0,0,0,0.1)'
            }}
            onMouseEnter={e => { 
              e.target.style.borderColor = 'var(--text-secondary)'; 
              e.target.style.color = 'var(--text-primary)'; 
              e.target.style.background = 'var(--bg-hover)';
            }}
            onMouseLeave={e => { 
              e.target.style.borderColor = 'var(--border)'; 
              e.target.style.color = 'var(--text-secondary)'; 
              e.target.style.background = 'var(--bg-card)';
            }}>
              {h.question.slice(0, 35)}{h.question.length > 35 ? '…' : ''}
            </button>
          ))}
        </div>
      )}
    </div>
  )
}