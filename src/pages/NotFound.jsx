import React from 'react';
import { useNavigate } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';
import Button from '../components/common/Button';

const NotFound = () => {
  const navigate = useNavigate();

  return (
    <section
      className="section-padding"
      style={{
        minHeight: '65vh',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        textAlign: 'center',
        background: 'var(--gradient-linen)',
      }}
    >
      <div className="container" style={{ maxWidth: 560 }}>
        <span className="gold-tag" style={{ marginBottom: '1rem' }}>
          404 • Page Not Found
        </span>
        <h1 style={{ marginBottom: '0.85rem' }}>We Couldn&apos;t Find That Page</h1>
        <p style={{ marginBottom: '2rem', fontSize: '1rem' }}>
          The page you&apos;re looking for may have moved or does not exist. Return to COACHING WITH
          OMKAR home to explore our personal training services in Mumbai.
        </p>
        <Button variant="primary" icon={<ArrowLeft size={16} />} onClick={() => navigate('/')}>
          Return to Home
        </Button>
      </div>
    </section>
  );
};

export default NotFound;
