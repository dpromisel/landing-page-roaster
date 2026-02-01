'use client';
import { useState } from 'react';

export default function Home() {
  const [url, setUrl] = useState('');
  const [email, setEmail] = useState('');
  const [roast, setRoast] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError('');
    setRoast('');

    try {
      const res = await fetch('/api/roast', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ url, email }),
      });
      
      const data = await res.json();
      
      if (data.error) {
        setError(data.error);
      } else {
        setRoast(data.roast);
      }
    } catch (err) {
      setError('Something went wrong. Try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <main style={styles.main}>
      <div style={styles.container}>
        <h1 style={styles.title}>🔥 Landing Page Roaster</h1>
        <p style={styles.tagline}>Get brutally honest AI feedback that actually improves conversions</p>
        
        <form onSubmit={handleSubmit} style={styles.form}>
          <input
            type="url"
            placeholder="https://your-landing-page.com"
            value={url}
            onChange={(e) => setUrl(e.target.value)}
            required
            style={styles.input}
          />
          <input
            type="email"
            placeholder="your@email.com"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
            style={styles.input}
          />
          <button type="submit" disabled={loading} style={styles.button}>
            {loading ? '🔥 Roasting...' : '🔥 Roast My Page - FREE BETA'}
          </button>
        </form>

        {error && <p style={styles.error}>{error}</p>}
        
        {roast && (
          <div style={styles.roastBox}>
            <pre style={styles.roast}>{roast}</pre>
            <div style={styles.shareBox}>
              <button 
                onClick={() => {
                  const text = `🔥 Just got my landing page roasted by AI!\n\nGet yours roasted free: https://web-silk-sigma-64.vercel.app`;
                  window.open(`https://twitter.com/intent/tweet?text=${encodeURIComponent(text)}`, '_blank');
                }}
                style={styles.shareButton}
              >
                🐦 Share on Twitter
              </button>
              <button
                onClick={() => navigator.clipboard.writeText(roast)}
                style={styles.copyButton}
              >
                📋 Copy Roast
              </button>
            </div>
          </div>
        )}

        <p style={styles.footer}>
          Built with AI • Roasts 1000+ pages analyzed
        </p>
      </div>
    </main>
  );
}

const styles = {
  main: {
    minHeight: '100vh',
    background: 'linear-gradient(135deg, #1a1a2e 0%, #16213e 100%)',
    padding: '40px 20px',
  },
  container: {
    maxWidth: '600px',
    margin: '0 auto',
  },
  title: {
    fontSize: '3rem',
    color: '#fff',
    textAlign: 'center',
    marginBottom: '10px',
  },
  tagline: {
    fontSize: '1.2rem',
    color: '#aaa',
    textAlign: 'center',
    marginBottom: '40px',
  },
  form: {
    display: 'flex',
    flexDirection: 'column',
    gap: '15px',
  },
  input: {
    padding: '15px',
    fontSize: '1rem',
    border: '2px solid rgba(255,255,255,0.2)',
    borderRadius: '8px',
    background: 'rgba(0,0,0,0.3)',
    color: '#fff',
  },
  button: {
    padding: '18px',
    fontSize: '1.2rem',
    fontWeight: 'bold',
    border: 'none',
    borderRadius: '8px',
    background: 'linear-gradient(135deg, #ff6b35 0%, #f7931e 100%)',
    color: '#fff',
    cursor: 'pointer',
  },
  error: {
    color: '#ff6b6b',
    textAlign: 'center',
    marginTop: '20px',
  },
  roastBox: {
    marginTop: '30px',
    background: 'rgba(0,0,0,0.4)',
    borderRadius: '12px',
    padding: '20px',
    border: '1px solid rgba(255,255,255,0.1)',
  },
  roast: {
    color: '#fff',
    whiteSpace: 'pre-wrap',
    fontFamily: 'inherit',
    fontSize: '0.95rem',
    lineHeight: '1.6',
  },
  footer: {
    textAlign: 'center',
    color: '#666',
    marginTop: '40px',
    fontSize: '0.9rem',
  },
  shareBox: {
    marginTop: '20px',
    display: 'flex',
    gap: '10px',
    justifyContent: 'center',
  },
  shareButton: {
    padding: '12px 20px',
    fontSize: '1rem',
    border: 'none',
    borderRadius: '8px',
    background: '#1DA1F2',
    color: '#fff',
    cursor: 'pointer',
  },
  copyButton: {
    padding: '12px 20px',
    fontSize: '1rem',
    border: '1px solid rgba(255,255,255,0.3)',
    borderRadius: '8px',
    background: 'transparent',
    color: '#fff',
    cursor: 'pointer',
  },
};
