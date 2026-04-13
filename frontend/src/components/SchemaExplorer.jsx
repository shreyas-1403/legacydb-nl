import { useEffect, useState } from 'react'

export default function SchemaExplorer() {
  const [tables, setTables] = useState([])
  const [open, setOpen] = useState({})

  useEffect(() => {
    fetch('http://localhost:3001/api/query/schema')
      .then(r => r.json())
      .then(d => {
        const lines = d.schema.split('\n')
        const parsed = []
        let current = null
        lines.forEach(line => {
          if (line.startsWith('Table:')) {
            if (current) parsed.push(current)
            current = { name: line.replace('Table:', '').trim(), columns: [] }
          } else if (line.trim().startsWith('Columns:') && current) {
            const cols = line.replace('Columns:', '').trim()
            current.columns = cols.split(',').map(c => c.trim()).filter(Boolean)
          }
        })
        if (current) parsed.push(current)
        setTables(parsed)
      })
      .catch(() => {})
  }, [])

  const toggle = (name) => setOpen(prev => ({ ...prev, [name]: !prev[name] }))

  return (
    <div className="glass-panel" style={{
      borderRight: '1px solid var(--border)', zIndex: 5,
      display: 'flex', flexDirection: 'column', overflow: 'hidden', height: '100vh',
      boxShadow: '4px 0 24px rgba(0, 0, 0, 0.4)'
    }}>
      {/* Sidebar header */}
      <div style={{
        padding: '24px 20px', borderBottom: '1px solid var(--border)',
        flexShrink: 0, background: 'rgba(0, 0, 0, 0.2)'
      }}>
        <div style={{ fontWeight: 600, fontSize: 12, color: 'var(--accent)', letterSpacing: '0.15em', marginBottom: 6 }}>
          SCHEMA EXPLORER
        </div>
        <div style={{ fontSize: 13, color: 'var(--text-secondary)' }}>
          <span style={{ color: '#fff', fontWeight: 500 }}>{tables.length}</span> tables mapped
        </div>
      </div>

      {/* Tables list */}
      <div style={{ overflow: 'auto', flex: 1, padding: '12px 0' }}>
        {tables.length === 0 ? (
          <div style={{ padding: '20px', fontSize: 13, color: 'var(--text-muted)' }}>
            <div style={{ width: 14, height: 14, borderRadius: '50%', border: '2px solid var(--accent)', borderTopColor: 'transparent', animation: 'spin 1s linear infinite', marginBottom: 8 }} />
            Loading schema...
            <style>{`@keyframes spin { to { transform: rotate(360deg) } }`}</style>
          </div>
        ) : tables.map(table => (
          <div key={table.name}>
            <button onClick={() => toggle(table.name)} style={{
              width: '100%', padding: '12px 20px',
              background: open[table.name] ? 'var(--bg-hover)' : 'transparent',
              border: 'none', 
              borderLeft: open[table.name] ? '3px solid var(--accent)' : '3px solid transparent',
              color: open[table.name] ? '#fff' : 'var(--text-secondary)',
              fontSize: 14, fontWeight: open[table.name] ? 500 : 400, textAlign: 'left',
              cursor: 'pointer', display: 'flex', alignItems: 'center', gap: 10,
              transition: 'all .25s ease'
            }}
            onMouseEnter={e => { if (!open[table.name]) e.currentTarget.style.color = '#fff' }}
            onMouseLeave={e => { if (!open[table.name]) e.currentTarget.style.color = 'var(--text-secondary)' }}>
              <span style={{ fontSize: 10, transition: 'transform .3s cubic-bezier(0.4, 0, 0.2, 1)', transform: open[table.name] ? 'rotate(90deg)' : 'none', color: open[table.name] ? 'var(--accent)' : 'inherit' }}>▶</span>
              <span style={{ fontSize: 12, color: open[table.name] ? 'var(--accent)' : 'inherit' }}>⬡</span>
              {table.name}
            </button>

            {open[table.name] && (
              <div style={{ paddingBottom: 10, background: 'rgba(0, 0, 0, 0.1)', animation: 'slideDown 0.3s ease' }}>
                <style>{`@keyframes slideDown { from { opacity: 0; transform: translateY(-5px) } to { opacity: 1; transform: translateY(0) } }`}</style>
                {table.columns.map((col, i) => {
                  const [name, type] = col.includes('(') ? [col.split('(')[0].trim(), col.match(/\(([^)]+)\)/)?.[1]] : [col, null]
                  
                  return (
                    <div key={i} style={{
                      padding: '6px 20px 6px 48px',
                      fontSize: 12,
                      color: 'var(--text-muted)',
                      display: 'flex', alignItems: 'center', justifyContent: 'space-between',
                      borderLeft: '1px solid var(--border)', marginLeft: 22,
                      transition: 'background 0.2s'
                    }}
                    onMouseEnter={e => e.currentTarget.style.background = 'rgba(255,255,255,0.02)'}
                    onMouseLeave={e => e.currentTarget.style.background = 'transparent'}>
                      <span style={{ color: 'var(--text-secondary)' }}>{name}</span>
                      {type && (
                        <span style={{ fontSize: 10, color: 'var(--accent)', background: 'var(--accent-dim)', padding: '2px 6px', borderRadius: 4, textTransform: 'uppercase', letterSpacing: '0.05em' }}>
                          {type}
                        </span>
                      )}
                    </div>
                  )
                })}
              </div>
            )}
          </div>
        ))}
      </div>

      {/* Footer */}
      <div style={{
        padding: '16px 20px', borderTop: '1px solid var(--border)',
        fontSize: 11, color: 'var(--text-muted)', letterSpacing: '0.1em', flexShrink: 0,
        display: 'flex', alignItems: 'center', gap: 8, background: 'rgba(0, 0, 0, 0.2)'
      }}>
        <div style={{ width: 6, height: 6, borderRadius: '50%', background: 'var(--accent)', opacity: 0.5 }} />
        LEGACYCORP v1.0
      </div>
    </div>
  )
}