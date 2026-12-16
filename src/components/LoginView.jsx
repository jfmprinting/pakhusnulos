import React, { useState } from 'react';
import { LockKeyhole, LogIn, AlertTriangle } from 'lucide-react';
import { useApp } from '../context/AppContext';

export default function LoginView() {
  const { signIn, enterTransitionMode, showToast } = useApp();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const handleSubmit = async (event) => {
    event.preventDefault();
    setLoading(true);
    setError('');
    const result = await signIn(email.trim(), password);
    setLoading(false);
    if (result?.error) {
      setError(result.error.message || 'Login gagal. Periksa email dan password admin Supabase.');
      return;
    }
    showToast('Login admin berhasil');
  };

  return (
    <div style={{ minHeight: '100dvh', display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '20px', background: 'var(--bg-app)' }}>
      <div className="os-card" style={{ width: '100%', maxWidth: '440px', padding: '24px' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '16px' }}>
          <div style={{ width: '42px', height: '42px', borderRadius: '10px', background: 'rgba(16,185,129,.15)', color: 'var(--color-revenue)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
            <LockKeyhole size={22} />
          </div>
          <div>
            <h1 style={{ fontSize: '19px', fontWeight: 800, color: 'var(--text-primary)' }}>Pak Husnul OS</h1>
            <p style={{ fontSize: '12px', color: 'var(--text-secondary)' }}>Lead Funnel & Revenue 300K/hari</p>
          </div>
        </div>

        <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
          <label style={{ fontSize: '12px', color: 'var(--text-secondary)', fontWeight: 600 }}>
            Email admin Supabase
            <input className="input-field" type="email" autoComplete="email" required value={email} onChange={e => setEmail(e.target.value)} style={{ width: '100%', marginTop: '5px' }} />
          </label>
          <label style={{ fontSize: '12px', color: 'var(--text-secondary)', fontWeight: 600 }}>
            Password
            <input className="input-field" type="password" autoComplete="current-password" required value={password} onChange={e => setPassword(e.target.value)} style={{ width: '100%', marginTop: '5px' }} />
          </label>
          {error && <div style={{ fontSize: '12px', color: '#FCA5A5', background: 'rgba(239,68,68,.1)', border: '1px solid rgba(239,68,68,.3)', borderRadius: 'var(--radius-md)', padding: '10px' }}>{error}</div>}
          <button className="btn-primary" type="submit" disabled={loading} style={{ width: '100%', padding: '11px', justifyContent: 'center', opacity: loading ? .65 : 1 }}>
            <LogIn size={16} /> {loading ? 'Memproses...' : 'Login Admin'}
          </button>
        </form>

        <div style={{ borderTop: '1px solid var(--border-subtle)', marginTop: '18px', paddingTop: '14px' }}>
          <div style={{ display: 'flex', gap: '8px', fontSize: '12px', lineHeight: 1.5, color: '#FDE68A', background: 'rgba(245,158,11,.09)', border: '1px solid rgba(245,158,11,.28)', borderRadius: 'var(--radius-md)', padding: '10px', marginBottom: '10px' }}>
            <AlertTriangle size={16} style={{ flexShrink: 0, marginTop: '1px' }} />
            <span>Mode transisi hanya untuk masa sebelum akun admin dan migration 004 siap. Setelah tabel internal dikunci, mode ini tidak bisa membaca data internal.</span>
          </div>
          <button className="btn-secondary" type="button" onClick={enterTransitionMode} style={{ width: '100%', padding: '10px', justifyContent: 'center' }}>
            Lanjut Mode Transisi
          </button>
        </div>
      </div>
    </div>
  );
}
