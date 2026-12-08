import React from 'react';
import { useNavigate } from 'react-router-dom';
import { CheckCircle2, ArrowRight, Clock, UserCheck, Flame, Zap } from 'lucide-react';
import SectionHeading from '../components/common/SectionHeading';
import Card from '../components/common/Card';
import Button from '../components/common/Button';
import Badge from '../components/common/Badge';

const Programs = () => {
  const navigate = useNavigate();

  // Curated program tiers placeholder data
  const programsList = [
    {
      id: 'private-personal-training',
      title: 'Private 1-on-1 Training',
      tagline: 'Signature Studio Experience',
      badge: 'Most Popular',
      description:
        'Exclusively tailored in-person training designed for maximum muscle tone, posture correction, and peak athletic strength.',
      duration: '12 / 24 Weeks',
      features: [
        'Comprehensive biomechanical screening',
        'Custom progressive overload protocol',
        'Real-time posture and form correction',
        'Direct coach access & nutritional guidance',
        'Private studio floor allocation',
      ],
    },
    {
      id: 'physique-recomposition',
      title: 'Elite Body Recomposition',
      tagline: 'Metabolic Architecture',
      badge: 'Transformative',
      description:
        'A dual-focus system strategically balancing lean muscle growth and stubborn fat depletion through tailored metabolic training.',
      duration: '16 Weeks',
      features: [
        'Body composition & skinfold baseline audit',
        'Phase-based periodization model',
        'Personalized calorie & macro partitioning',
        'Weekly biometric check-in & protocol adjustments',
        'Cardiovascular conditioning integration',
      ],
    },
    {
      id: 'vip-online-coaching',
      title: 'Executive VIP Remote',
      tagline: 'Global Coaching Mentorship',
      badge: 'Flexible',
      description:
        'Complete digital lifestyle mentorship designed for busy professionals, entrepreneurs, and frequent travelers worldwide.',
      duration: 'Ongoing / 3 Month Min',
      features: [
        'Tailored workout programming via mobile app',
        'Weekly asynchronous video form feedback',
        'Dining out & travel meal frameworks',
        'Private WhatsApp / direct coach messaging',
        'Habit, sleep & recovery tracking',
      ],
    },
    {
      id: 'strength-longevity',
      title: 'Functional Longevity & Mobility',
      tagline: 'Joint Health & Vitality',
      badge: 'Holistic',
      description:
        'Built for durability, joint resilience, and functional longevity to keep you moving pain-free with uncompromised vitality.',
      duration: 'Custom Schedule',
      features: [
        'Fascial mobility & flexibility conditioning',
        'Core stability & rotational strength',
        'Postural restoration & corrective exercise',
        'Low-impact metabolic conditioning',
        'Tailored recovery & sleep hygiene protocols',
      ],
    },
  ];

  return (
    <div className="programs-page">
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
          <Badge variant="gold">Bespoke Disciplines</Badge>
          <h1 style={{ marginTop: '1rem', marginBottom: '1.25rem' }}>
            Curated <span className="gold-text-gradient">Training Programs</span>
          </h1>
          <p style={{ fontSize: '1.15rem', color: 'var(--text-secondary)' }}>
            Each discipline is tailored to your unique anatomical profile, fitness baseline, and
            lifestyle demands.
          </p>
        </div>
      </section>

      {/* Program Grid */}
      <section className="section-padding">
        <div className="container">
          <div
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))',
              gap: '2.5rem',
            }}
          >
            {programsList.map((prog) => (
              <Card
                key={prog.id}
                hoverEffect
                style={{
                  display: 'flex',
                  flexDirection: 'column',
                  justifyContent: 'space-between',
                }}
              >
                <div>
                  <div
                    style={{
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'space-between',
                      marginBottom: '1rem',
                    }}
                  >
                    <span
                      style={{
                        fontSize: '0.78rem',
                        fontWeight: 700,
                        textTransform: 'uppercase',
                        letterSpacing: '0.12em',
                        color: 'var(--gold-600)',
                      }}
                    >
                      {prog.tagline}
                    </span>
                    <Badge variant="gold" size="sm">
                      {prog.badge}
                    </Badge>
                  </div>

                  <h3 style={{ fontSize: '1.55rem', marginBottom: '0.85rem' }}>
                    {prog.title}
                  </h3>

                  <p style={{ marginBottom: '1.5rem', fontSize: '0.95rem' }}>
                    {prog.description}
                  </p>

                  <div
                    style={{
                      display: 'flex',
                      alignItems: 'center',
                      gap: '0.5rem',
                      fontSize: '0.88rem',
                      color: 'var(--text-muted)',
                      marginBottom: '1.5rem',
                      paddingBottom: '1rem',
                      borderBottom: '1px solid var(--border-subtle)',
                    }}
                  >
                    <Clock size={16} style={{ color: 'var(--gold-500)' }} />
                    <span>Typical Commitment: {prog.duration}</span>
                  </div>

                  <ul
                    style={{
                      listStyle: 'none',
                      display: 'flex',
                      flexDirection: 'column',
                      gap: '0.75rem',
                      marginBottom: '2rem',
                    }}
                  >
                    {prog.features.map((feat, idx) => (
                      <li
                        key={idx}
                        style={{
                          display: 'flex',
                          alignItems: 'flex-start',
                          gap: '0.65rem',
                          fontSize: '0.9rem',
                          color: 'var(--text-secondary)',
                        }}
                      >
                        <CheckCircle2
                          size={16}
                          style={{
                            color: 'var(--gold-500)',
                            flexShrink: 0,
                            marginTop: '0.2rem',
                          }}
                        />
                        <span>{feat}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div style={{ display: 'flex', gap: '0.75rem', flexDirection: 'column' }}>
                  <Button
                    variant="primary"
                    fullWidth
                    onClick={() => navigate('/contact')}
                  >
                    Book Consultation
                  </Button>
                  <Button
                    variant="ghost"
                    size="sm"
                    fullWidth
                    onClick={() => navigate(`/programs/${prog.id}`)}
                  >
                    Learn More & Curriculum
                  </Button>
                </div>
              </Card>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};

export default Programs;
