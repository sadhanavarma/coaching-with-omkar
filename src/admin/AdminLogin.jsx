import React, { useEffect, useState } from 'react';
import { useNavigate, useLocation, Link } from 'react-router-dom';
import { Lock, Mail, Eye, EyeOff, ArrowLeft, AlertCircle, CheckCircle2 } from 'lucide-react';
import Button from '../components/common/Button';
import { loginAdmin, resetAdminPassword } from '../firebase/authService';
import { isFirebaseConfigured } from '../firebase/firebaseConfig';
import { useAuth } from '../context/AuthContext';

const AdminLogin = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const { isAuthenticated } = useAuth();

  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [resetSending, setResetSending] = useState(false);
  const [error, setError] = useState('');
  const [infoMessage, setInfoMessage] = useState('');

  const destination = location.state?.from?.pathname || '/admin/dashboard';

  useEffect(() => {
    if (isAuthenticated) {
      navigate(destination, { replace: true });
    }
  }, [isAuthenticated, navigate, destination]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setInfoMessage('');

    if (!email.trim() || !password) {
      setError('Please enter both your admin email and password.');
      return;
    }

    setLoading(true);
    const { user, error: loginError } = await loginAdmin(email, password);
    setLoading(false);

    if (loginError || !user) {
      setError(loginError || 'Unable to sign in.');
      return;
    }

    navigate(destination, { replace: true });
  };

  const handleForgotPassword = async () => {
    setError('');
    setInfoMessage('');
    if (!email.trim()) {
      setError('Enter your registered admin email address first to receive a password reset link.');
      return;
    }
    setResetSending(true);
    const { success, error: resetErr } = await resetAdminPassword(email);
    setResetSending(false);
    if (success) {
      setInfoMessage('Password reset email sent. Please check your inbox.');
    } else {
      setError(resetErr || 'Failed to send password reset email.');
    }
  };

  return (
    <div
      style={{
        minHeight: '100vh',
        background: 'var(--gradient-linen)',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        padding: '2rem 1.25rem',
      }}
    >
      <div
        style={{
          width: '100%',
          maxWidth: 440,
          background: '#FFFFFF',
          borderRadius: 'var(--radius-lg)',
          border: '1px solid var(--border-gold)',
          boxShadow: '0 24px 60px rgba(154, 116, 31, 0.12)',
          padding: '2.5rem 2.25rem',
        }}
      >
        {/* Header */}
        <div style={{ textAlign: 'center', marginBottom: '2rem' }}>
          <div
            style={{
              width: 54,
              height: 54,
              borderRadius: 14,
              background: 'var(--gradient-gold)',
              color: '#FFFFFF',
              fontFamily: 'var(--font-serif)',
              fontSize: '1.5rem',
              fontWeight: 700,
              display: 'inline-flex',
              alignItems: 'center',
              justifyContent: 'center',
              marginBottom: '1rem',
              boxShadow: '0 8px 20px rgba(207, 165, 68, 0.34)',
            }}
          >
            OF
          </div>
          <h1 style={{ fontSize: '2rem', marginBottom: '0.35rem' }}>Admin Sign In</h1>
          <p style={{ fontSize: '0.9rem', color: 'var(--text-muted)' }}>
            COACHING WITH OMKAR • Secure Management Console
          </p>
        </div>

        {!isFirebaseConfigured && (
          <div className="alert-banner alert-banner--warning" style={{ marginBottom: '1.25rem', fontSize: '0.84rem' }}>
            <AlertCircle size={18} style={{ flexShrink: 0, marginTop: '2px' }} />
            <span>
              Firebase environment variables are not set yet. Copy <code>.env.example</code> to{' '}
              <code>.env</code> and add your Firebase Web App credentials to enable admin login.
            </span>
          </div>
        )}

        {error && (
          <div className="alert-banner alert-banner--error" style={{ marginBottom: '1.25rem' }}>
            <AlertCircle size={18} style={{ flexShrink: 0, marginTop: '2px' }} />
            <span>{error}</span>
          </div>
        )}

        {infoMessage && (
          <div className="alert-banner alert-banner--success" style={{ marginBottom: '1.25rem' }}>
            <CheckCircle2 size={18} style={{ flexShrink: 0, marginTop: '2px' }} />
            <span>{infoMessage}</span>
          </div>
        )}

        <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '1.15rem' }}>
          <div className="form-group">
            <label className="form-label" htmlFor="admin-email">
              Admin Email
            </label>
            <div style={{ position: 'relative' }}>
              <Mail
                size={17}
                color="var(--text-muted)"
                style={{ position: 'absolute', left: 13, top: '50%', transform: 'translateY(-50%)' }}
              />
              <input
                id="admin-email"
                type="email"
                className="form-input"
                style={{ paddingLeft: '2.55rem' }}
                placeholder="Enter admin email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                autoComplete="email"
                required
              />
            </div>
          </div>

          <div className="form-group">
            <label className="form-label" htmlFor="admin-password">
              Password
            </label>
            <div style={{ position: 'relative' }}>
              <Lock
                size={17}
                color="var(--text-muted)"
                style={{ position: 'absolute', left: 13, top: '50%', transform: 'translateY(-50%)' }}
              />
              <input
                id="admin-password"
                type={showPassword ? 'text' : 'password'}
                className="form-input"
                style={{ paddingLeft: '2.55rem', paddingRight: '2.65rem' }}
                placeholder="Enter your password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                autoComplete="current-password"
                required
              />
              <button
                type="button"
                onClick={() => setShowPassword((prev) => !prev)}
                aria-label={showPassword ? 'Hide password' : 'Show password'}
                style={{
                  position: 'absolute',
                  right: 10,
                  top: '50%',
                  transform: 'translateY(-50%)',
                  color: 'var(--text-muted)',
                  padding: 4,
                }}
              >
                {showPassword ? <EyeOff size={17} /> : <Eye size={17} />}
              </button>
            </div>
          </div>

          <div style={{ display: 'flex', justifyContent: 'flex-end' }}>
            <button
              type="button"
              onClick={handleForgotPassword}
              disabled={resetSending}
              style={{
                fontSize: '0.82rem',
                color: 'var(--gold-700)',
                fontWeight: 600,
              }}
            >
              {resetSending ? 'Sending reset link...' : 'Forgot password?'}
            </button>
          </div>

          <Button type="submit" variant="primary" size="lg" fullWidth loading={loading}>
            Sign In to Dashboard
          </Button>
        </form>

        <div
          style={{
            marginTop: '1.75rem',
            paddingTop: '1.25rem',
            borderTop: '1px solid var(--border-light)',
            textAlign: 'center',
          }}
        >
          <p style={{ fontSize: '0.78rem', color: 'var(--text-muted)', marginBottom: '0.8rem' }}>
            Authorized trainer access only. Public registration is disabled.
          </p>
          <Link
            to="/"
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: '0.4rem',
              fontSize: '0.85rem',
              fontWeight: 600,
              color: 'var(--olive-600)',
            }}
          >
            <ArrowLeft size={15} />
            <span>Back to Public Website</span>
          </Link>
        </div>
      </div>
    </div>
  );
};

export default AdminLogin;
