import { useState } from 'react'
import QueryInput from './components/QueryInput'
import SQLPanel from './components/SQLPanel'
import ResultsTable from './components/ResultsTable'
import SchemaExplorer from './components/SchemaExplorer'
import DataVisualization from './components/DataVisualization'
import LoginPage from './components/LoginPage'
import './index.css'

export default function App() {
  const [isAuthenticated, setIsAuthenticated] = useState(false)
  const [result, setResult] = useState(null)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState(null)
  const [history, setHistory] = useState([])

  const handleQuery = async (question) => {
    setLoading(true)
    setError(null)
    setResult(null)
    try {
      const res = await fetch('http://localhost:3001/api/query', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ question })
      })
      const data = await res.json()
      if (data.error) throw new Error(data.error)
      setResult(data)
      setHistory(prev => [{ question, ...data }, ...prev].slice(0, 8))
    } catch (err) {
      setError(err.message)
      } finally {
        setLoading(false)
      }
    }

  if (!isAuthenticated) {
    return <LoginPage onLogin={() => setIsAuthenticated(true)} />
  }

  return (
    <div style={{ display: 'grid', gridTemplateColumns: '280px 1fr', height: '100vh', overflow: 'hidden' }}>
      <SchemaExplorer />

      <div style={{ display: 'flex', flexDirection: 'column', overflow: 'hidden' }}>
        {/* Header */}
        <div className="glass-panel" style={{
          padding: '16px 28px',
          borderBottom: '1px solid var(--border)',
          display: 'flex', alignItems: 'center', justifyContent: 'space-between',
          flexShrink: 0, zIndex: 10
        }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '14px' }}>
            <div style={{
              width: 36, height: 36, borderRadius: 10,
              background: 'var(--accent-glow)', border: '1px solid var(--accent)',
              display: 'flex', alignItems: 'center', justifyContent: 'center',
              boxShadow: '0 0 15px var(--accent-dim)'
            }}>
              <span style={{ color: 'var(--accent)', fontSize: 18 }}>⬡</span>
            </div>
            <div>
              <div className="heading-font" style={{ fontWeight: 600, fontSize: 18, letterSpacing: '-0.02em', color: '#fff' }}>LegacyCorp</div>
              <div style={{ fontSize: 11, color: 'var(--accent)', fontFamily: 'IBM Plex Mono', letterSpacing: '0.05em', opacity: 0.9 }}>NATURAL LANGUAGE QUERY ENGINE</div>
            </div>
          </div>
          <div style={{ display: 'flex', alignItems: 'center', gap: '8px', 
            background: 'rgba(16, 185, 129, 0.1)', padding: '6px 12px', borderRadius: 20, 
            border: '1px solid rgba(16, 185, 129, 0.2)'
          }}>
            <div style={{ width: 8, height: 8, borderRadius: '50%', background: 'var(--accent)', boxShadow: '0 0 8px var(--accent)', animation: 'pulse 2s infinite' }} />
            <span style={{ fontSize: 11, color: 'var(--accent)', fontFamily: 'IBM Plex Mono', fontWeight: 500, letterSpacing: '0.5px' }}>CONNECTED</span>
          </div>
        </div>

        {/* Main content */}
        <div style={{ flex: 1, overflow: 'auto', padding: '28px' }}>
          <QueryInput onSubmit={handleQuery} loading={loading} history={history} />

          {error && (
            <div style={{
              marginTop: 20, padding: '14px 18px',
              background: 'var(--error-bg)', border: '1px solid var(--error)',
              borderRadius: 'var(--radius)', color: 'var(--error)',
              fontSize: 13, fontFamily: 'IBM Plex Mono',
              display: 'flex', alignItems: 'center', gap: 10
            }}>
              <span>✕</span> {error}
            </div>
          )}

          {loading && (
            <div style={{ marginTop: 32, display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 16 }}>
              <div style={{ display: 'flex', gap: 6 }}>
                {[0,1,2].map(i => (
                  <div key={i} style={{
                    width: 8, height: 8, borderRadius: '50%',
                    background: 'var(--accent)',
                    animation: `pulse 1.2s ease-in-out ${i * 0.2}s infinite`,
                    opacity: 0.3
                  }} />
                ))}
              </div>
              <span style={{ fontSize: 12, color: 'var(--text-muted)', fontFamily: 'IBM Plex Mono', letterSpacing: '0.1em' }}>
                TRANSLATING QUERY...
              </span>
              <style>{`@keyframes pulse { 0%,100%{opacity:.3;transform:scale(1)} 50%{opacity:1;transform:scale(1.3)} }`}</style>
            </div>
          )}

          {result && !loading && (
            <div style={{ marginTop: 24, display: 'flex', flexDirection: 'column', gap: 16, animation: 'fadeIn .3s ease' }}>
              <style>{`@keyframes fadeIn { from{opacity:0;transform:translateY(8px)} to{opacity:1;transform:translateY(0)} }`}</style>
              <SQLPanel sql={result.sql} explanation={result.explanation}
                        assumptions={result.assumptions} confidence={result.confidence} />
              <ResultsTable rows={result.results} columns={result.columns} />
              <DataVisualization rows={result.results} columns={result.columns} />
            </div>
          )}

          {!result && !loading && !error && (
            <div style={{ marginTop: '10vh', textAlign: 'center', display: 'flex', flexDirection: 'column', alignItems: 'center', animation: 'fadeIn 0.5s ease' }}>
              <div style={{
                fontSize: 64, marginBottom: 24,
                background: 'linear-gradient(135deg, var(--accent) 0%, rgba(59, 130, 246, 0.8) 100%)',
                WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent',
                filter: 'drop-shadow(0 0 20px var(--accent-dim))',
                animation: 'float 6s ease-in-out infinite'
              }}>⬡</div>
              <div className="heading-font" style={{ color: 'var(--text-primary)', fontSize: 32, fontWeight: 500, marginBottom: 16 }}>
                Ask anything about your data.
              </div>
              <div style={{ color: 'var(--text-secondary)', fontSize: 15, maxWidth: 450, lineHeight: 1.6 }}>
                Our natural language engine translates your plain English questions into optimized database queries instantly.
              </div>
              <div style={{ marginTop: 48, display: 'flex', gap: 14, justifyContent: 'center', flexWrap: 'wrap', maxWidth: 700 }}>
                {[
                  'Show me top 5 products by revenue',
                  'Which regions have the most churned customers?',
                  'Show all pending orders with customer names'
                ].map(s => (
                  <button key={s} onClick={() => handleQuery(s)} className="glass-panel" style={{
                    padding: '12px 22px',
                    border: '1px solid var(--border)', borderRadius: 24,
                    color: 'var(--text-secondary)', fontSize: 13,
                    cursor: 'pointer', transition: 'all .3s ease',
                    boxShadow: '0 4px 12px rgba(0, 0, 0, 0.1)'
                  }}
                  onMouseEnter={e => {
                    e.target.style.borderColor = 'var(--accent)';
                    e.target.style.color = '#fff';
                    e.target.style.transform = 'translateY(-2px)';
                    e.target.style.boxShadow = '0 10px 20px rgba(0, 0, 0, 0.2), 0 0 15px var(--accent-dim)';
                  }}
                  onMouseLeave={e => {
                    e.target.style.borderColor = 'var(--border)';
                    e.target.style.color = 'var(--text-secondary)';
                    e.target.style.transform = 'translateY(0)';
                    e.target.style.boxShadow = '0 4px 12px rgba(0, 0, 0, 0.1)';
                  }}>
                    {s}
                  </button>
                ))}
              </div>
              <style>{`@keyframes float { 0% { transform: translateY(0px) } 50% { transform: translateY(-10px) } 100% { transform: translateY(0px) } }`}</style>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}