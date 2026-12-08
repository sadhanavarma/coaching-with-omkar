import React from 'react';
import { useNavigate } from 'react-router-dom';
import { Camera, ShieldCheck, ArrowRight, Sparkles } from 'lucide-react';
import SectionHeading from '../components/common/SectionHeading';
import Card from '../components/common/Card';
import Button from '../components/common/Button';
import Badge from '../components/common/Badge';

const Transformations = () => {
  const navigate = useNavigate();

  return (
    <div className="transformations-page">
      {/* Header */}
      <section
        style={{
          background: 'linear-gradient(180deg, #FFFFFF 0%, #FAF8F4 100%)',
          padding: '5rem 0 4rem',
          borderBottom: '1px solid var(--border-subtle)',
          textAlign: 'center',
        }}
      >
        <div className="container-narrow">
          <Badge variant="gold">Authentic Results</Badge>
          <h1 style={{ marginTop: '1rem', marginBottom: '1.25rem' }}>
            Client <span className="gold-text-gradient">Transformations</span>
          </h1>
          <p style={{ fontSize: '1.15rem', color: 'var(--text-secondary)' }}>
            Real physical results forged through disciplined execution, biomechanical precision,
            and tailored nutritional strategies.
          </p>
        </div>
      </section>

      {/* Gallery Placeholder Content */}
      <section className="section-padding">
        <div className="container">
          <SectionHeading
            tagline="Integrity In Fitness"
            title="Evidence Over Exaggeration"
            subtitle="We maintain strict client confidentiality. Verified client before-and-after galleries are curated directly from our private records with explicit authorization."
          />

          {/* Placeholder Grid */}
          <div
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))',
              gap: '2.5rem',
              marginBottom: '4rem',
            }}
          >
            {[1, 2, 3].map((slot) => (
              <Card
                key={slot}
                bordered
                style={{
                  display: 'flex',
                  flexDirection: 'column',
                  alignItems: 'center',
                  textAlign: 'center',
                  padding: '3rem 2rem',
                  background: 'linear-gradient(180deg, #FFFFFF 0%, #FAF8F5 100%)',
                }}
              >
                <div
                  style={{
                    width: '68px',
                    height: '68px',
                    borderRadius: '50%',
                    background: 'rgba(212, 175, 55, 0.1)',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    color: 'var(--gold-600)',
                    marginBottom: '1.5rem',
                  }}
                >
                  <Camera size={28} />
                </div>
                <Badge variant="gold" size="sm" style={{ marginBottom: '1rem' }}>
                  Case Study #{slot}
                </Badge>
                <h4 style={{ marginBottom: '0.75rem', fontFamily: 'var(--font-serif)' }}>
                  Verified Case Study Record
                </h4>
                <p style={{ fontSize: '0.92rem', marginBottom: '1.5rem' }}>
                  Awaiting media upload via Admin Console. Real verified client photos and
                  body composition progress milestones will appear here.
                </p>
                <span
                  style={{
                    fontSize: '0.8rem',
                    color: 'var(--text-muted)',
                    letterSpacing: '0.08em',
                    textTransform: 'uppercase',
                  }}
                >
                  Protected by Client NDA
                </span>
              </Card>
            ))}
          </div>

          {/* Trust Banner */}
          <div
            style={{
              maxWidth: '800px',
              margin: '0 auto',
              background: '#141414',
              borderRadius: '16px',
              padding: '2.5rem',
              color: '#FFFFFF',
              textAlign: 'center',
              border: '1px solid rgba(212, 175, 55, 0.3)',
            }}
          >
            <div style={{ color: 'var(--gold-400)', marginBottom: '1rem' }}>
              <ShieldCheck size={36} style={{ margin: '0 auto' }} />
            </div>
            <h3 style={{ color: '#FAF8F5', marginBottom: '0.75rem', fontSize: '1.6rem' }}>
              Our Strict Authenticity Commitment
            </h3>
            <p style={{ color: '#A8A298', fontSize: '0.96rem', lineHeight: '1.7', marginBottom: '1.5rem' }}>
              COACHING WITH OMKAR never uses misleading angles, lighting trickery, or fabricated
              stories. Every transformation showcased in our studio reflects dedicated months of
              authentic sweat and discipline.
            </p>
            <Button
              variant="primary"
              onClick={() => navigate('/contact')}
            >
              Start Your Journey
            </Button>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Transformations;
