import { useState } from 'react';

export default function LoginPage({ onLogin }) {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!email || !password) {
      setError('Please provide both email and password.');
      return;
    }
    
    setIsLoading(true);
    setError('');

    // Mock authentication delay
    setTimeout(() => {
      // Allow any combination to pass as mock authentication
      onLogin();
    }, 1200);
  };

  return (
    <div style={{
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      height: '100vh',
      width: '100vw',
      background: 'radial-gradient(ellipse at center, #0f172a 0%, #020617 100%)',
      fontFamily: 'Inter, sans-serif'
    }}>
      <div className="glass-panel" style={{
        width: '400px',
        padding: '40px 32px',
        borderRadius: '24px',
        boxShadow: '0 20px 40px rgba(0,0,0,0.4), 0 0 1px var(--accent)',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        animation: 'fadeIn .5s ease'
      }}>
        {/* Logo and Brand */}
        <div style={{
          width: 56, height: 56, borderRadius: 16,
          background: 'var(--accent-glow)', border: '1px solid var(--accent)',
          display: 'flex', alignItems: 'center', justifyContent: 'center',
          boxShadow: '0 0 20px var(--accent-dim)',
          marginBottom: '20px'
        }}>
          <span style={{ color: 'var(--accent)', fontSize: 30, animation: 'pulse 3s infinite' }}>⬡</span>
        </div>
        
        <h1 className="heading-font" style={{ 
          color: '#fff', fontSize: '24px', fontWeight: 600, letterSpacing: '-0.02em', marginBottom: '8px' 
        }}>
          LegacyCorp Sign In
        </h1>
        <p style={{ color: 'var(--text-secondary)', fontSize: '14px', marginBottom: '32px', textAlign: 'center' }}>
          Secure access gateway for internal intelligence analytics.
        </p>

        {/* Input Form */}
        <form onSubmit={handleSubmit} style={{ width: '100%', display: 'flex', flexDirection: 'column', gap: '16px' }}>
          <div>
            <label style={{ display: 'block', color: 'var(--text-primary)', fontSize: '13px', fontWeight: 500, marginBottom: '6px' }}>
              Corporate Email
            </label>
            <input 
              type="email" 
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="admin@legacycorp.com"
              style={{
                width: '100%', padding: '12px 14px',
                background: 'rgba(0,0,0,0.3)', border: '1px solid var(--border)',
                borderRadius: '8px', color: '#fff', fontSize: '14px',
                outline: 'none', transition: 'border-color .3s, box-shadow .3s',
                fontFamily: 'Inter'
              }}
              onFocus={e => {
                e.target.style.borderColor = 'var(--accent)';
                e.target.style.boxShadow = '0 0 0 1px var(--accent)';
              }}
              onBlur={e => {
                e.target.style.borderColor = 'var(--border)';
                e.target.style.boxShadow = 'none';
              }}
            />
          </div>

          <div>
            <label style={{ display: 'block', color: 'var(--text-primary)', fontSize: '13px', fontWeight: 500, marginBottom: '6px' }}>
              Password Key
            </label>
            <input 
              type="password" 
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="••••••••••"
              style={{
                width: '100%', padding: '12px 14px',
                background: 'rgba(0,0,0,0.3)', border: '1px solid var(--border)',
                borderRadius: '8px', color: '#fff', fontSize: '14px',
                outline: 'none', transition: 'border-color .3s, box-shadow .3s',
                fontFamily: 'Inter', letterSpacing: '0.1em'
              }}
              onFocus={e => {
                e.target.style.borderColor = 'var(--accent)';
                e.target.style.boxShadow = '0 0 0 1px var(--accent)';
              }}
              onBlur={e => {
                e.target.style.borderColor = 'var(--border)';
                e.target.style.boxShadow = 'none';
              }}
            />
          </div>

          {error && (
            <div style={{ color: 'var(--error)', fontSize: '13px', padding: '8px', background: 'var(--error-bg)', borderRadius: '6px', textAlign: 'center' }}>
              {error}
            </div>
          )}

          <button 
            type="submit" 
            disabled={isLoading}
            style={{
              marginTop: '12px', width: '100%', padding: '14px',
              background: isLoading ? 'rgba(0,0,0,0.5)' : 'var(--accent)',
              border: isLoading ? '1px solid var(--border)' : 'none',
              borderRadius: '8px', color: isLoading ? 'var(--text-muted)' : '#000', 
              fontSize: '14px', fontWeight: 600,fontFamily: 'Inter',
              cursor: isLoading ? 'wait' : 'pointer', transition: 'all .3s',
              boxShadow: isLoading ? 'none' : '0 4px 15px var(--accent-dim)'
            }}
            onMouseOver={e => { if(!isLoading) { e.target.style.transform = 'translateY(-1px)'; e.target.style.boxShadow = '0 6px 20px var(--accent-dim)'; } }}
            onMouseOut={e => { if(!isLoading) { e.target.style.transform = 'translateY(0)'; e.target.style.boxShadow = '0 4px 15px var(--accent-dim)'; } }}
          >
            {isLoading ? 'AUTHENTICATING...' : 'ACCESS TERMINAL'}
          </button>
        </form>

        <div style={{ marginTop: '24px', borderTop: '1px solid var(--border)', width: '100%', paddingTop: '16px', textAlign: 'center' }}>
          <span style={{ fontSize: '11px', color: 'var(--text-muted)', fontFamily: 'IBM Plex Mono', letterSpacing: '0.05em' }}>
            SECURE CONNECTION ESTABLISHED
          </span>
        </div>
      </div>
    </div>
  );
}
