import React from 'react';

const Loader = ({ size = 'md', fullScreen = false, message = 'Loading...' }) => {
  const pixelSizes = {
    sm: 24,
    md: 44,
    lg: 64,
  }[size] || 44;

  const content = (
    <div
      style={{
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        gap: '1.25rem',
        padding: '2rem',
      }}
    >
      <div
        style={{
          width: `${pixelSizes}px`,
          height: `${pixelSizes}px`,
          border: '3px solid rgba(212, 175, 55, 0.2)',
          borderTopColor: '#D4AF37',
          borderRadius: '50%',
          animation: 'omkar-spin 0.8s linear infinite',
        }}
      />
      {message && (
        <span
          style={{
            fontSize: '0.85rem',
            letterSpacing: '0.15em',
            textTransform: 'uppercase',
            color: 'var(--gold-600, #A07C1C)',
            fontWeight: 600,
          }}
        >
          {message}
        </span>
      )}
      <style>{`
        @keyframes omkar-spin {
          to { transform: rotate(360deg); }
        }
      `}</style>
    </div>
  );

  if (fullScreen) {
    return (
      <div
        style={{
          position: 'fixed',
          inset: 0,
          backgroundColor: 'rgba(255, 255, 255, 0.92)',
          backdropFilter: 'blur(6px)',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          zIndex: 9999,
        }}
      >
        {content}
      </div>
    );
  }

  return content;
};

export default Loader;
