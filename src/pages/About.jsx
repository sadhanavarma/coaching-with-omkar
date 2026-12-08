import React from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
  Award,
  Compass,
  HeartHandshake,
  CheckCircle2,
  MapPin,
  Calendar,
  MessageCircle,
  Dumbbell,
  Zap,
  Flame,
  Trophy,
  TrendingUp,
  Activity,
  Home as HomeIcon,
  Building2,
  Trees,
} from 'lucide-react';
import Button from '../components/common/Button';
import SectionHeading from '../components/common/SectionHeading';
import { useSiteSettings } from '../hooks/useSiteSettings';
import { buildWhatsAppUrl } from '../utils/whatsapp';
import '../styles/public.css';

const EXPERTISE_CARDS = [
  {
    icon: Zap,
    title: 'Sprinting & Speed Development',
    subtitle: 'Acceleration, stride mechanics & first-step quickness',
  },
  {
    icon: Dumbbell,
    title: 'Strength & Conditioning',
    subtitle: 'Progressive resistance & work-capacity programming',
  },
  {
    icon: Flame,
    title: 'Explosive Power & Plyometrics',
    subtitle: 'Fast-twitch force, jump height & reactive rebound',
  },
  {
    icon: Trophy,
    title: 'Athletic Performance',
    subtitle: 'Agility, deceleration & sport-ready resilience',
  },
  {
    icon: TrendingUp,
    title: 'Muscle Building & Fat Loss',
    subtitle: 'Structured hypertrophy & sustainable body recomposition',
  },
  {
    icon: Activity,
    title: 'Mobility & Flexibility',
    subtitle: 'Joint range of motion, posture & active recovery',
  },
];

const AREA_LOCATIONS = ['Bandra', 'Khar', 'Santacruz', 'Pali Hill'];

const VENUE_FORMATS = [
  { label: 'Home Training', icon: HomeIcon },
  { label: 'Residential Gyms', icon: Building2 },
  { label: 'Outdoor Grounds & Running Tracks', icon: Trees },
];

const WHY_CHOOSE = [
  {
    title: 'Exclusive 1-on-1 Attention',
    description:
      'No shared sessions or distracted floor trainers — every minute of your session is tailored exclusively to your form and goals.',
  },
  {
    title: 'Mumbai-Wide Coaching Flexibility',
    description:
      'Skip crowded gyms and traffic. Structured coaching comes directly to your home, residential gym, or outdoor track.',
  },
  {
    title: 'Science-Informed Programming',
    description:
      'Balanced progression across speed, strength, explosive power, joint mobility, and injury prevention.',
  },
  {
    title: 'Privacy, Respect & Discipline',
    description:
      'A calm, punctual, and deeply professional coaching experience built for athletes, professionals, and dedicated individuals.',
  },
];

const About = () => {
  const navigate = useNavigate();
  const { settings } = useSiteSettings();
  const whatsappUrl = buildWhatsAppUrl(settings.whatsappNumber);

  const aboutPhoto =
    settings.trainerPhotoUrl && settings.trainerPhotoUrl !== '/images/trainer-hero.jpeg'
      ? settings.trainerPhotoUrl
      : '/images/trainer-flex.jpeg';

  const displayName = settings.trainerName || 'OMKAR LENGRE';
  const displayTitle = settings.trainerTitle || 'Sports Performance & Fitness Coach';
  const displayLocation = 'Mumbai, Maharashtra';

  const hasCustomQualifications =
    Boolean(settings.qualificationsPlaceholder) &&
    !settings.qualificationsPlaceholder.toLowerCase().includes('update this');

  return (
    <div>
      {/* ── Page Hero Banner ─────────────────────────────────────── */}
      <section className="page-hero">
        <div className="container page-hero__inner">
          <span className="gold-tag">Coach Profile</span>
          <h1 className="page-hero__title">About COACHING WITH OMKAR</h1>
          <p className="page-hero__desc">
            Structured one-to-one sports performance and personal fitness coaching across Mumbai —
            designed to help you move faster, lift stronger, and perform at your peak.
          </p>
        </div>
      </section>

      {/* ── 1. Profile Introduction & 2. Experience Highlight ────── */}
      <section className="section-padding">
        <div className="container">
          <div className="about-intro-grid about-intro-grid--balanced">
            {/* LEFT — Elegant Portrait Frame */}
            <motion.div
              className="about-photo-col"
              initial={{ opacity: 0, x: -24 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
            >
              <div className="about-trainer-frame">
                <div className="about-trainer-frame__ring" aria-hidden="true" />

                <div className="about-trainer-frame__photo-wrap">
                  <img
                    src={aboutPhoto}
                    alt={`${displayName} — ${displayTitle}`}
                    className="about-trainer-frame__photo"
                  />
                </div>

                <div className="about-trainer-frame__badge">
                  <div className="about-trainer-frame__badge-icon">
                    <Dumbbell size={16} />
                  </div>
                  <div>
                    <span className="about-trainer-frame__badge-label">{displayTitle}</span>
                    <span className="about-trainer-frame__badge-sub">
                      {displayName} · Mumbai
                    </span>
                  </div>
                </div>

                <div className="about-trainer-frame__chip">
                  <MapPin size={11} aria-hidden="true" />
                  <span>{displayLocation}</span>
                </div>
              </div>
            </motion.div>

            {/* RIGHT — Editorial Identity, Bio & Experience Highlight */}
            <motion.div
              className="about-text-col about-profile-col"
              initial={{ opacity: 0, x: 24 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1], delay: 0.08 }}
            >
              <div className="about-profile__eyebrow">
                <MapPin size={14} aria-hidden="true" />
                <span>{displayLocation}</span>
              </div>

              <h2 className="about-profile__name">{displayName}</h2>

              <p className="about-profile__role">{displayTitle}</p>

              <div className="about-profile__rule" aria-hidden="true" />

              <p className="about-profile__bio">{settings.aboutIntro}</p>

              {/* Experience Highlight */}
              <div className="about-exp-highlight">
                <div className="about-exp-highlight__badge">
                  <Award size={20} />
                </div>
                <div className="about-exp-highlight__metric">4+ YEARS</div>
                <div className="about-exp-highlight__divider" aria-hidden="true" />
                <div className="about-exp-highlight__copy">
                  <span className="about-exp-highlight__label">
                    Practical Coaching Experience
                  </span>
                  <span className="about-exp-highlight__sub">
                    Athletes &amp; 1-on-1 Personal Training Clients
                  </span>
                </div>
              </div>

              {hasCustomQualifications && (
                <div className="about-qual-note">
                  <span className="about-qual-note__title">Qualifications</span>
                  <p className="about-qual-note__text">{settings.qualificationsPlaceholder}</p>
                </div>
              )}

              <div className="about-profile__actions">
                <Button
                  variant="primary"
                  size="lg"
                  icon={<Calendar size={16} />}
                  onClick={() => navigate('/contact')}
                >
                  Book a Consultation
                </Button>
                <a
                  href={whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="luxury-btn luxury-btn--outline-olive luxury-btn--lg"
                >
                  <MessageCircle size={17} />
                  <span>Message on WhatsApp</span>
                </a>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* ── 3. Expertise Grid Section ────────────────────────────── */}
      <section className="section-padding section-ivory">
        <div className="container">
          <SectionHeading
            subtitle="Coaching Specialisations"
            title="Core Training Expertise"
            description="Focused, evidence-informed coaching disciplines built around measurable speed, power, strength, and movement quality."
          />

          <div className="about-expertise-grid">
            {EXPERTISE_CARDS.map((item, idx) => {
              const Icon = item.icon;
              return (
                <motion.article
                  key={item.title}
                  className="about-expertise-card"
                  initial={{ opacity: 0, y: 18 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{ duration: 0.45, delay: idx * 0.05 }}
                >
                  <div className="about-expertise-card__icon">
                    <Icon size={20} />
                  </div>
                  <div className="about-expertise-card__content">
                    <h3 className="about-expertise-card__title">{item.title}</h3>
                    <p className="about-expertise-card__desc">{item.subtitle}</p>
                  </div>
                </motion.article>
              );
            })}
          </div>
        </div>
      </section>

      {/* ── 4. Compact Training Locations Section ────────────────── */}
      <section className="about-locations-section">
        <div className="container">
          <div className="about-locations-card">
            <div className="about-locations-card__header">
              <div>
                <span className="gold-tag" style={{ marginBottom: '0.65rem' }}>
                  Where We Train
                </span>
                <h2 className="about-locations-card__title">
                  Mumbai Locations &amp; Training Environments
                </h2>
              </div>
              <p className="about-locations-card__desc">
                Convenient 1-on-1 coaching across prime West Mumbai neighbourhoods and your
                preferred training setting.
              </p>
            </div>

            <div className="about-locations-card__rows">
              <div className="about-locations-group">
                <span className="about-locations-group__label">Neighbourhoods</span>
                <div className="about-locations-pills">
                  {AREA_LOCATIONS.map((area) => (
                    <span key={area} className="about-location-pill">
                      <MapPin size={14} aria-hidden="true" />
                      <span>{area}</span>
                    </span>
                  ))}
                </div>
              </div>

              <div className="about-locations-group">
                <span className="about-locations-group__label">Training Settings</span>
                <div className="about-locations-pills">
                  {VENUE_FORMATS.map(({ label, icon: Icon }) => (
                    <span key={label} className="about-location-pill about-location-pill--olive">
                      <Icon size={14} aria-hidden="true" />
                      <span>{label}</span>
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── Training Philosophy & Approach ───────────────────────── */}
      <section className="section-padding section-ivory">
        <div className="container">
          <div className="grid-2">
            <div className="benefit-card" style={{ padding: '2.4rem' }}>
              <div className="benefit-card__icon">
                <Compass size={24} />
              </div>
              <h3 style={{ marginBottom: '0.85rem' }}>Training Philosophy</h3>
              <p style={{ fontSize: '0.98rem', lineHeight: 1.8 }}>
                {settings.trainingPhilosophy}
              </p>
            </div>

            <div className="benefit-card" style={{ padding: '2.4rem' }}>
              <div className="benefit-card__icon">
                <HeartHandshake size={24} />
              </div>
              <h3 style={{ marginBottom: '0.85rem' }}>Personal Training Approach</h3>
              <p style={{ fontSize: '0.98rem', lineHeight: 1.8 }}>
                {settings.personalApproach}
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* ── Why Choose COACHING WITH OMKAR ───────────────────────── */}
      <section className="section-padding">
        <div className="container">
          <SectionHeading
            subtitle="The Standard"
            title="Why Choose COACHING WITH OMKAR"
            description="Thoughtful, punctual, and deeply personalized coaching across Mumbai."
          />

          <div className="grid-2">
            {WHY_CHOOSE.map((item) => (
              <div
                key={item.title}
                className="benefit-card"
                style={{ display: 'flex', gap: '1.1rem', alignItems: 'flex-start' }}
              >
                <CheckCircle2
                  size={24}
                  color="var(--olive-600)"
                  style={{ flexShrink: 0, marginTop: '3px' }}
                />
                <div>
                  <h4 style={{ fontSize: '1.35rem', marginBottom: '0.45rem' }}>{item.title}</h4>
                  <p style={{ fontSize: '0.94rem', lineHeight: 1.7 }}>{item.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};

export default About;
