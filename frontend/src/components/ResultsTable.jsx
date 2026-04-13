export default function ResultsTable({ rows, columns }) {
  if (!rows || rows.length === 0)
    return (
      <div className="glass-panel" style={{
        padding: '32px', borderRadius: 'var(--radius)',
        color: 'var(--text-muted)', fontSize: 14, textAlign: 'center',
        fontFamily: 'Inter', letterSpacing: '0.05em'
      }}>
        <div style={{ fontSize: 24, marginBottom: 8, opacity: 0.5 }}>⬡</div>
        NO RESULTS RETURNED
      </div>
    )

  return (
    <div className="glass-panel" style={{ borderRadius: 'var(--radius)', overflow: 'hidden', boxShadow: '0 4px 20px rgba(0,0,0,0.2)' }}>
      <div style={{
        padding: '16px 20px', background: 'rgba(0, 0, 0, 0.2)',
        borderBottom: '1px solid var(--border)',
        display: 'flex', alignItems: 'center', justifyContent: 'space-between'
      }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
          <span style={{ width: 8, height: 8, borderRadius: '50%', background: 'var(--accent)', boxShadow: '0 0 5px var(--accent)', animation: 'pulse 2s infinite' }} />
          <span style={{ fontFamily: 'Inter', fontWeight: 600, fontSize: 13, color: 'var(--text-primary)', letterSpacing: '0.1em' }}>
            QUERY RESULTS
          </span>
        </div>
        <span style={{
          fontSize: 11, fontFamily: 'IBM Plex Mono', fontWeight: 600,
          background: 'var(--accent-glow)', color: 'var(--accent)', border: '1px solid var(--accent-dim)',
          padding: '4px 12px', borderRadius: 20
        }}>
          {rows.length} ROW{rows.length !== 1 ? 'S' : ''}
        </span>
      </div>

      <div style={{ overflowX: 'auto', maxHeight: '400px' }}>
        <table style={{ width: '100%', borderCollapse: 'separate', borderSpacing: 0, fontSize: 14 }}>
          <thead>
            <tr>
              {columns.map(col => (
                <th key={col} style={{
                  padding: '14px 20px', textAlign: 'left',
                  background: 'rgba(20, 20, 30, 0.85)',
                  borderBottom: '1px solid var(--border)',
                  fontFamily: 'Inter', fontSize: 12,
                  color: 'var(--text-secondary)', fontWeight: 600,
                  letterSpacing: '0.05em', whiteSpace: 'nowrap',
                  position: 'sticky', top: 0, zIndex: 2,
                  backdropFilter: 'blur(8px)'
                }}>
                  {col.toUpperCase()}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {rows.map((row, i) => (
              <tr key={i} style={{
                background: i % 2 === 0 ? 'transparent' : 'rgba(0,0,0,0.1)',
                transition: 'all .25s ease',
              }}
              onMouseEnter={e => {
                e.currentTarget.style.background = 'var(--bg-hover)';
                e.currentTarget.style.boxShadow = 'inset 3px 0 0 var(--accent)';
              }}
              onMouseLeave={e => {
                e.currentTarget.style.background = i % 2 === 0 ? 'transparent' : 'rgba(0,0,0,0.1)';
                e.currentTarget.style.boxShadow = 'none';
              }}>
                {columns.map((col, index) => (
                  <td key={col} style={{
                    padding: '14px 20px',
                    borderBottom: i === rows.length - 1 ? 'none' : '1px solid rgba(255,255,255,0.02)',
                    color: index === 0 ? 'var(--accent)' : 'var(--text-primary)', 
                    fontFamily: index === 0 ? 'IBM Plex Mono' : 'Inter',
                    fontWeight: index === 0 ? 500 : 400,
                    fontSize: 14,
                    whiteSpace: 'nowrap'
                  }}>
                    {row[col] ?? <span style={{ color: 'var(--text-muted)', fontStyle: 'italic' }}>null</span>}
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  )
}