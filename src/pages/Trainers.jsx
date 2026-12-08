import React from 'react';
import { useNavigate } from 'react-router-dom';
import { UserCheck, Award, Dumbbell, ShieldCheck, Mail } from 'lucide-react';
import SectionHeading from '../components/common/SectionHeading';
import Card from '../components/common/Card';
import Button from '../components/common/Button';
import Badge from '../components/common/Badge';

const Trainers = () => {
  const navigate = useNavigate();

  return (
    <div className="trainers-page">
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
          <Badge variant="gold">Master Coaching Staff</Badge>
          <h1 style={{ marginTop: '1rem', marginBottom: '1.25rem' }}>
            Meet The <span className="gold-text-gradient">Coaching Leadership</span>
          </h1>
          <p style={{ fontSize: '1.15rem', color: 'var(--text-secondary)' }}>
            Guidance from practitioners committed to biomechanical precision, evidence-based
            programming, and personal attention.
          </p>
        </div>
      </section>

      {/* Trainers Showcase Placeholder */}
      <section className="section-padding">
        <div className="container">
          <SectionHeading
            tagline="Instructional Excellence"
            title="Elite Studio Trainers"
            subtitle="Our coaches are selected for deep anatomical knowledge, ethical standards, and dedication to your long-term athletic development."
          />

          <div
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))',
              gap: '2.5rem',
              maxWidth: '900px',
              margin: '0 auto 4rem',
            }}
          >
            {/* Head Coach Profile Placeholder */}
            <Card hoverEffect bordered>
              <div
                style={{
                  width: '100%',
                  height: '240px',
                  borderRadius: '10px',
                  background: 'linear-gradient(135deg, #222222 0%, #111111 100%)',
                  display: 'flex',
                  flexDirection: 'column',
                  alignItems: 'center',
                  justifyContent: 'center',
                  color: 'var(--gold-400)',
                  marginBottom: '1.5rem',
                  border: '1px solid rgba(212, 175, 55, 0.2)',
                }}
              >
                <UserCheck size={54} />
                <span
                  style={{
                    marginTop: '0.75rem',
                    fontSize: '0.8rem',
                    letterSpacing: '0.14em',
                    textTransform: 'uppercase',
                    color: '#FAF8F4',
                  }}
                >
                  Head Coach Profile Photo
                </span>
              </div>

              <div style={{ marginBottom: '1rem' }}>
                <Badge variant="gold" size="sm">Head Coach & Founder</Badge>
                <h3 style={{ fontSize: '1.6rem', marginTop: '0.5rem', marginBottom: '0.25rem' }}>
                  Omkar
                </h3>
                <span style={{ fontSize: '0.88rem', color: 'var(--gold-600)', fontWeight: 600 }}>
                  Lead Biomechanics & Physique Architect
                </span>
              </div>

              <p style={{ fontSize: '0.94rem', color: 'var(--text-secondary)', marginBottom: '1.5rem' }}>
                Dedicated to helping clients unlock structural strength and athletic aesthetics
                through meticulous technique, personalized periodization, and uncompromising dedication.
              </p>

              <div
                style={{
                  paddingTop: '1rem',
                  borderTop: '1px solid var(--border-subtle)',
                }}
              >
                <Button
                  variant="outline"
                  size="sm"
                  fullWidth
                  onClick={() => navigate('/contact')}
                >
                  Request Consultation with Omkar
                </Button>
              </div>
            </Card>

            {/* Associate Coach Placeholder */}
            <Card hoverEffect bordered>
              <div
                style={{
                  width: '100%',
                  height: '240px',
                  borderRadius: '10px',
                  background: 'linear-gradient(135deg, #222222 0%, #111111 100%)',
                  display: 'flex',
                  flexDirection: 'column',
                  alignItems: 'center',
                  justifyContent: 'center',
                  color: 'var(--gold-400)',
                  marginBottom: '1.5rem',
                  border: '1px solid rgba(212, 175, 55, 0.2)',
                }}
              >
                <Dumbbell size={54} />
                <span
                  style={{
                    marginTop: '0.75rem',
                    fontSize: '0.8rem',
                    letterSpacing: '0.14em',
                    textTransform: 'uppercase',
                    color: '#FAF8F4',
                  }}
                >
                  Senior Coach Profile Photo
                </span>
              </div>

              <div style={{ marginBottom: '1rem' }}>
                <Badge variant="dark" size="sm">Associate Coach</Badge>
                <h3 style={{ fontSize: '1.6rem', marginTop: '0.5rem', marginBottom: '0.25rem' }}>
                  Senior Associate Trainer
                </h3>
                <span style={{ fontSize: '0.88rem', color: 'var(--gold-600)', fontWeight: 600 }}>
                  Strength & Conditioning Specialist
                </span>
              </div>

              <p style={{ fontSize: '0.94rem', color: 'var(--text-secondary)', marginBottom: '1.5rem' }}>
                Profile details, verified credentials, and specialized training niches can be
                customized and updated directly from the studio administration dashboard.
              </p>

              <div
                style={{
                  paddingTop: '1rem',
                  borderTop: '1px solid var(--border-subtle)',
                }}
              >
                <Button
                  variant="outline"
                  size="sm"
                  fullWidth
                  onClick={() => navigate('/contact')}
                >
                  Inquire About Availability
                </Button>
              </div>
            </Card>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Trainers;
