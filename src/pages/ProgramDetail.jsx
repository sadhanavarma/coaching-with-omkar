import React from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import { ArrowLeft, CheckCircle2, Shield, Calendar, Users, Award } from 'lucide-react';
import SectionHeading from '../components/common/SectionHeading';
import Card from '../components/common/Card';
import Button from '../components/common/Button';
import Badge from '../components/common/Badge';

const ProgramDetail = () => {
  const { programId } = useParams();
  const navigate = useNavigate();

  // Formatted title from slug
  const formattedTitle = programId
    ? programId
        .split('-')
        .map((word) => word.charAt(0).toUpperCase() + word.slice(1))
        .join(' ')
    : 'Bespoke Training Program';

  return (
    <div className="program-detail-page">
      <section
        style={{
          background: 'linear-gradient(180deg, #FFFFFF 0%, #FAF8F4 100%)',
          padding: '4rem 0 3.5rem',
          borderBottom: '1px solid var(--border-subtle)',
        }}
      >
        <div className="container">
          <Link
            to="/programs"
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: '0.4rem',
              color: 'var(--gold-600)',
              fontSize: '0.88rem',
              fontWeight: 600,
              marginBottom: '1.5rem',
            }}
          >
            <ArrowLeft size={16} /> Back to All Programs
          </Link>

          <Badge variant="gold">Program Curriculum</Badge>
          <h1 style={{ marginTop: '0.75rem', marginBottom: '1rem' }}>
            {formattedTitle}
          </h1>
          <p style={{ maxWidth: '700px', fontSize: '1.1rem', color: 'var(--text-secondary)' }}>
            A comprehensive overview of our training methodology, anatomical considerations,
            and phase-by-phase execution plan.
          </p>
        </div>
      </section>

      <section className="section-padding">
        <div className="container">
          <div
            style={{
              display: 'grid',
              gridTemplateColumns: '2fr 1fr',
              gap: '3rem',
            }}
          >
            {/* Main Content */}
            <div>
              <Card style={{ marginBottom: '2rem' }}>
                <h3 style={{ fontSize: '1.5rem', marginBottom: '1rem' }}>
                  Phase 1: Foundation & Mobility Screening
                </h3>
                <p style={{ marginBottom: '1rem' }}>
                  Every client begins with a comprehensive physical evaluation. We analyze movement
                  limitations, joint stabilization, and baseline strength to ensure an injury-free
                  foundation.
                </p>
                <ul
                  style={{
                    listStyle: 'none',
                    display: 'flex',
                    flexDirection: 'column',
                    gap: '0.6rem',
                  }}
                >
                  <li style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                    <CheckCircle2 size={16} color="var(--gold-500)" />
                    <span>Joint mobility & hip-spine decoupling assessments</span>
                  </li>
                  <li style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                    <CheckCircle2 size={16} color="var(--gold-500)" />
                    <span>Core activation & postural recalibration drills</span>
                  </li>
                </ul>
              </Card>

              <Card style={{ marginBottom: '2rem' }}>
                <h3 style={{ fontSize: '1.5rem', marginBottom: '1rem' }}>
                  Phase 2: Progressive Hypertrophy & Neuromuscular Drive
                </h3>
                <p style={{ marginBottom: '1rem' }}>
                  Once movement integrity is solidified, we initiate targeted progressive overload
                  focused on muscular symmetry, density, and metabolic efficiency.
                </p>
                <ul
                  style={{
                    listStyle: 'none',
                    display: 'flex',
                    flexDirection: 'column',
                    gap: '0.6rem',
                  }}
                >
                  <li style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                    <CheckCircle2 size={16} color="var(--gold-500)" />
                    <span>Calculated time-under-tension protocols</span>
                  </li>
                  <li style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                    <CheckCircle2 size={16} color="var(--gold-500)" />
                    <span>Compound movement mastery under strict supervision</span>
                  </li>
                </ul>
              </Card>
            </div>

            {/* Sidebar CTA Card */}
            <div>
              <Card
                bordered
                glow
                style={{
                  position: 'sticky',
                  top: '100px',
                  background: '#FFFFFF',
                }}
              >
                <Badge variant="gold" size="sm">Enrollment</Badge>
                <h3 style={{ fontSize: '1.4rem', margin: '0.75rem 0 1rem' }}>
                  Limited Studio Availability
                </h3>
                <p style={{ fontSize: '0.92rem', marginBottom: '1.5rem' }}>
                  To maintain the utmost quality of instruction and privacy, COACHING WITH OMKAR accepts
                  a strictly limited number of private clients per training cycle.
                </p>
                <Button
                  variant="primary"
                  fullWidth
                  onClick={() => navigate('/contact')}
                  style={{ marginBottom: '0.75rem' }}
                >
                  Request Consultation
                </Button>
                <p
                  style={{
                    fontSize: '0.78rem',
                    color: 'var(--text-muted)',
                    textAlign: 'center',
                  }}
                >
                  Confidential & No-Obligation Consultation
                </p>
              </Card>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default ProgramDetail;
