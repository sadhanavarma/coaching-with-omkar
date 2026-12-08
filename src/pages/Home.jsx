import React, { useEffect, useRef, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
  MapPin,
  MessageCircle,
  Calendar,
  ArrowRight,
  Home as HomeIcon,
  ShieldCheck,
  Clock,
  Sparkles,
  Award,
  Trophy,
  Star,
  Play,
  Images,
  CheckCircle2,
  ChevronDown,
  Dumbbell,
  Users,
  Zap,
} from 'lucide-react';
import Button from '../components/common/Button';
import SectionHeading from '../components/common/SectionHeading';
import MediaLightbox from '../components/gallery/MediaLightbox';
import { useSiteSettings } from '../hooks/useSiteSettings';
import { fetchPublicServices } from '../services/servicesService';
import { fetchPublicResults } from '../services/resultsService';
import { fetchPublicGallery } from '../services/galleryService';
import { fetchPublicTestimonials } from '../services/testimonialsService';
import { buildWhatsAppUrl } from '../utils/whatsapp';
import { formatDuration } from '../utils/formatters';
import '../styles/public.css';

/* ─────────────────────────────────────────────────────────────────
   Static content — never fabricated client data or credentials
───────────────────────────────────────────────────────────────── */
const HOME_BENEFITS = [
  {
    icon: HomeIcon,
    title: 'Zero Mumbai Commute',
    description:
      'Train in the comfort and privacy of your home without spending hours in Mumbai traffic or waiting for gym equipment.',
  },
  {
    icon: ShieldCheck,
    title: '100% Undivided 1-on-1 Coaching',
    description:
      'Every repetition, posture cue, and breathing pattern is personally supervised to ensure safe, effective progression.',
  },
  {
    icon: Clock,
    title: 'Schedule Around Your Life',
    description:
      'Early morning, mid-day, or evening slots tailored around demanding corporate, entrepreneurial, or family routines.',
  },
  {
    icon: Sparkles,
    title: 'Minimal Space, Maximum Results',
    description:
      'Structured workouts intelligently adapted to your living space, home gym, or society fitness area with smart equipment.',
  },
];

const HERO_DISCIPLINES = [
  { icon: Dumbbell, label: 'Strength & Conditioning' },
  { icon: Users,   label: 'Private 1-on-1 Sessions'  },
  { icon: Zap,     label: 'Goal-Driven Programming'  },
];

const VIDEO_BULLETS = [
  'Full-movement biomechanics supervision every session',
  'Adapts to any Mumbai home environment seamlessly',
  'Progressive overload tracked rep-by-rep',
];

/* ─────────────────────────────────────────────────────────────────
   Animation helpers
───────────────────────────────────────────────────────────────── */
const fadeUp = (delay = 0) => ({
  initial:    { opacity: 0, y: 28 },
  animate:    { opacity: 1, y: 0  },
  transition: { duration: 0.65, ease: [0.22, 1, 0.36, 1], delay },
});

const slideIn = (direction = 'left', delay = 0) => ({
  initial:    { opacity: 0, x: direction === 'left' ? -28 : 28 },
  whileInView:{ opacity: 1, x: 0 },
  viewport:   { once: true },
  transition: { duration: 0.62, ease: [0.22, 1, 0.36, 1], delay },
});

/* ═══════════════════════════════════════════════════════════════ */

const Home = () => {
  const navigate     = useNavigate();
  const videoRef     = useRef(null);
  const { settings } = useSiteSettings();

  const [services,     setServices]     = useState([]);
  const [results,      setResults]      = useState([]);
  const [gallery,      setGallery]      = useState([]);
  const [testimonials, setTestimonials] = useState([]);
  const [videoFailed,  setVideoFailed]  = useState(false);
  const [activeMedia,  setActiveMedia]  = useState(null);

  useEffect(() => {
    let mounted = true;
    const loadHomeData = async () => {
      const [svcData, resData, galData, testData] = await Promise.all([
        fetchPublicServices(),
        fetchPublicResults(),
        fetchPublicGallery(),
        fetchPublicTestimonials(),
      ]);
      if (!mounted) return;
      setServices(svcData.slice(0, 8));
      setResults(resData);
      setGallery(galData.slice(0, 6));
      setTestimonials(testData.slice(0, 3));
    };
    loadHomeData();
    return () => { mounted = false; };
  }, []);

  const whatsappUrl     = buildWhatsAppUrl(settings.whatsappNumber);
  const transformations = results.filter((r) => r.type !== 'achievement').slice(0, 2);
  const achievements    = results.filter((r) => r.type === 'achievement').slice(0, 3);

  /* ─── RENDER ─────────────────────────────────────────────────── */
  return (
    <div>

      {/* ══════════════════════════════════════════════════════════
          1 · HERO
      ══════════════════════════════════════════════════════════ */}
      <section className="hv2-hero">

        {/* Background video — warm ivory overlay, never dark */}
        <div className="hv2-hero__bg" aria-hidden="true">
          {!videoFailed && settings.heroVideoUrl ? (
            <video
              ref={videoRef}
              key={settings.heroVideoUrl}
              autoPlay
              muted
              loop
              playsInline
              poster={settings.heroPosterUrl || '/images/hero-poster.jpg'}
              onError={() => setVideoFailed(true)}
            >
              <source src={settings.heroVideoUrl} type="video/mp4" />
            </video>
          ) : (
            <img
              src={settings.heroPosterUrl || '/images/hero-poster.jpg'}
              alt=""
            />
          )}
          <div className="hv2-hero__overlay" />
        </div>

        {/* Two-column grid */}
        <div className="container hv2-hero__grid">

          {/* ── LEFT: text ── */}
          <div className="hv2-hero__content">

            {/* Brand pill */}
            <motion.div {...fadeUp(0)}>
              <div className="hv2-brand-pill">
                <span className="hv2-brand-pill__mark">OF</span>
                <span className="hv2-brand-pill__name">COACHING WITH OMKAR</span>
                <span className="hv2-brand-pill__sep" aria-hidden="true" />
                <MapPin size={12} style={{ color: 'var(--gold-600)', flexShrink: 0 }} />
                <span className="hv2-brand-pill__city">Mumbai</span>
              </div>
            </motion.div>

            {/* Headline */}
            <motion.h1 className="hv2-hero__headline" {...fadeUp(0.08)}>
              {settings.heroHeading ? (
                settings.heroHeading
              ) : (
                <>
                  Private 1-on-1<br />
                  <em>Personal Training</em><br />
                  at Your Home
                </>
              )}
            </motion.h1>

            {/* Tagline */}
            <motion.p className="hv2-hero__tagline" {...fadeUp(0.15)}>
              {settings.heroTagline ||
                'Structured 1-on-1 training in Mumbai — helping athletes and individuals become faster, stronger, fitter, and more explosive at home, residential gyms, and running tracks.'}
            </motion.p>

            {/* Discipline chips */}
            <motion.div className="hv2-hero__chips" {...fadeUp(0.21)}>
              {HERO_DISCIPLINES.map(({ icon: Icon, label }) => (
                <span key={label} className="hv2-hero__chip">
                  <Icon size={13} aria-hidden="true" />
                  {label}
                </span>
              ))}
            </motion.div>

            {/* CTA row */}
            <motion.div className="hv2-hero__cta-row" {...fadeUp(0.27)}>
              <Button
                variant="primary"
                size="lg"
                icon={<Calendar size={17} />}
                onClick={() => navigate('/contact')}
              >
                Book a Session
              </Button>
              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="luxury-btn luxury-btn--olive luxury-btn--lg"
              >
                <MessageCircle size={18} />
                <span>WhatsApp Now</span>
              </a>
            </motion.div>

            {/* Scroll nudge */}
            <motion.div
              className="hv2-hero__scroll-nudge"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.6, delay: 1.2 }}
            >
              <ChevronDown size={18} aria-hidden="true" />
              <span>Explore Services</span>
            </motion.div>

          </div>{/* /content */}

          {/* ── RIGHT: portrait card ── */}
          <motion.div
            className="hv2-portrait-wrap"
            initial={{ opacity: 0, scale: 0.95, y: 20 }}
            animate={{ opacity: 1, scale: 1,    y: 0  }}
            transition={{ duration: 0.78, delay: 0.18, ease: [0.22, 1, 0.36, 1] }}
          >
            <div className="hv2-portrait-card">

              {/* Decorative ring behind card */}
              <div className="hv2-portrait-card__ring" aria-hidden="true" />

              {/* Photo */}
              <div className="hv2-portrait-card__photo-wrap">
                <img
                  src={settings.trainerPhotoUrl || '/images/trainer-hero.jpeg'}
                  alt={`${settings.trainerName || 'OMKAR LENGRE'} — ${settings.trainerTitle || 'Sports Performance & Fitness Coach'}`}
                  className="hv2-portrait-card__photo"
                />
              </div>

              {/* Floating coach name badge */}
              <div className="hv2-portrait-card__badge">
                <div className="hv2-portrait-card__badge-icon">
                  <HomeIcon size={17} />
                </div>
                <div>
                  <div className="hv2-portrait-card__badge-name">
                    {settings.trainerName || 'OMKAR LENGRE'}
                  </div>
                  <div className="hv2-portrait-card__badge-role">
                    {settings.trainerTitle || 'Sports Performance & Fitness Coach'} · Mumbai
                  </div>
                </div>
              </div>

              {/* Floating stat chips */}
              <div className="hv2-portrait-card__stat hv2-portrait-card__stat--top">
                <ShieldCheck size={12} aria-hidden="true" />
                <span>Dedicated 1-on-1</span>
              </div>
              <div className="hv2-portrait-card__stat hv2-portrait-card__stat--side">
                <MapPin size={12} aria-hidden="true" />
                <span>At-Home Sessions</span>
              </div>

            </div>
          </motion.div>

        </div>{/* /grid */}
      </section>
      {/* /HERO */}


      {/* ══════════════════════════════════════════════════════════
          2 · VIDEO SHOWCASE STRIP
      ══════════════════════════════════════════════════════════ */}
      <section className="hv2-video-strip">
        <div className="container hv2-video-strip__inner">

          {/* Meta column */}
          <motion.div className="hv2-video-strip__meta" {...slideIn('left', 0)}>
            <span className="gold-tag" style={{ marginBottom: '1.1rem' }}>Training in Action</span>
            <h2 className="hv2-video-strip__heading">
              Watch the Coaching Philosophy
            </h2>
            <p className="hv2-video-strip__desc">
              Every session is built around your body, your space, and your goals —
              no crowd, no waiting, nothing but focused private coaching.
            </p>
            <ul className="hv2-video-strip__bullets">
              {VIDEO_BULLETS.map((pt) => (
                <li key={pt}>
                  <CheckCircle2 size={15} aria-hidden="true" />
                  <span>{pt}</span>
                </li>
              ))}
            </ul>
            <Button
              variant="outline"
              icon={<ArrowRight size={15} />}
              onClick={() => navigate('/services')}
            >
              Explore All Services
            </Button>
          </motion.div>

          {/* Video player column */}
          <motion.div className="hv2-video-strip__player-col" {...slideIn('right', 0.08)}>
            <div className="hv2-video-player">
              {!videoFailed && settings.heroVideoUrl ? (
                <video
                  autoPlay
                  muted
                  loop
                  playsInline
                  poster={settings.heroPosterUrl || '/images/hero-poster.jpg'}
                  onError={() => setVideoFailed(true)}
                  className="hv2-video-player__video"
                >
                  <source src={settings.heroVideoUrl} type="video/mp4" />
                </video>
              ) : (
                <img
                  src={settings.heroPosterUrl || '/images/hero-poster.jpg'}
                  alt="Training session preview"
                  className="hv2-video-player__video"
                />
              )}
              {/* Gold corner accents */}
              <span className="hv2-video-player__corner hv2-video-player__corner--tl" aria-hidden="true" />
              <span className="hv2-video-player__corner hv2-video-player__corner--br" aria-hidden="true" />
              {/* Play badge */}
              <div className="hv2-video-player__badge" aria-hidden="true">
                <Play size={14} fill="currentColor" />
                <span>Live Training</span>
              </div>
            </div>
          </motion.div>

        </div>
      </section>
      {/* /VIDEO STRIP */}


      {/* ══════════════════════════════════════════════════════════
          3 · SERVICES PREVIEW
      ══════════════════════════════════════════════════════════ */}
      <section className="section-padding section-ivory">
        <div className="container">
          <SectionHeading
            subtitle="Tailored Coaching"
            title="Training Services"
            description="Eight structured training programmes across Bandra, Khar, Santacruz & Pali Hill — at home, residential gyms, and running tracks."
          />

          <div className="grid-3">
            {services.map((service, index) => (
              <motion.article
                key={service.id}
                className="service-card"
                initial={{ opacity: 0, y: 22 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{ duration: 0.48, delay: index * 0.07 }}
              >
                <div className="service-card__media">
                  <img
                    src={service.imageUrl || '/images/service-strength.jpg'}
                    alt={service.title}
                    loading="lazy"
                  />
                </div>
                <div className="service-card__body">
                  <h3 className="service-card__title">{service.title}</h3>
                  <p className="service-card__desc">{service.shortDescription}</p>
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={() =>
                      navigate(`/services?service=${encodeURIComponent(service.title)}`)
                    }
                  >
                    Learn More <ArrowRight size={14} />
                  </Button>
                </div>
              </motion.article>
            ))}
          </div>

          <div style={{ textAlign: 'center', marginTop: '2.75rem' }}>
            <Button variant="primary" onClick={() => navigate('/services')}>
              Explore All Services <ArrowRight size={16} />
            </Button>
          </div>
        </div>
      </section>


      {/* ══════════════════════════════════════════════════════════
          4 · HOME TRAINING BENEFITS
      ══════════════════════════════════════════════════════════ */}
      <section className="section-padding">
        <div className="container">
          <SectionHeading
            subtitle="The In-Home Advantage"
            title="Why Clients Choose Home Personal Training"
            description="Luxury convenience meets structured accountability — designed specifically for Mumbai lifestyles."
          />

          <div className="grid-4">
            {HOME_BENEFITS.map((benefit, idx) => {
              const Icon = benefit.icon;
              return (
                <motion.div
                  key={benefit.title}
                  className="benefit-card"
                  initial={{ opacity: 0, y: 18 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.45, delay: idx * 0.07 }}
                >
                  <div className="benefit-card__icon">
                    <Icon size={23} />
                  </div>
                  <h4 style={{ fontSize: '1.35rem', marginBottom: '0.55rem' }}>{benefit.title}</h4>
                  <p style={{ fontSize: '0.92rem', lineHeight: 1.68 }}>{benefit.description}</p>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>


      {/* ══════════════════════════════════════════════════════════
          5 · CLIENT TRANSFORMATIONS & ATHLETE ACHIEVEMENTS
      ══════════════════════════════════════════════════════════ */}
      <section className="section-padding section-ivory">
        <div className="container">
          <SectionHeading
            subtitle="Verified Progress"
            title="Client Transformations & Achievements"
            description="Authentic, admin-verified client transformations and athlete milestones from COACHING WITH OMKAR."
          />

          {transformations.length > 0 || achievements.length > 0 ? (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '2.5rem' }}>
              {transformations.length > 0 && (
                <div className="grid-2">
                  {transformations.map((item) => (
                    <article key={item.id} className="result-card">
                      <div className="result-card__compare">
                        <div className="result-card__photo-box">
                          {item.beforeImageUrl && (
                            <img src={item.beforeImageUrl} alt={`${item.clientName} before`} />
                          )}
                          <span className="result-card__label">Before</span>
                        </div>
                        <div className="result-card__photo-box">
                          {item.afterImageUrl && (
                            <img src={item.afterImageUrl} alt={`${item.clientName} after`} />
                          )}
                          <span className="result-card__label">After</span>
                        </div>
                      </div>
                      <div style={{ padding: '1.4rem' }}>
                        <div style={{ display: 'flex', justifyContent: 'space-between', gap: '0.75rem', alignItems: 'center', marginBottom: '0.45rem' }}>
                          <h3 style={{ fontSize: '1.45rem' }}>{item.clientName}</h3>
                          {item.duration && <span className="olive-tag">{item.duration}</span>}
                        </div>
                        <p style={{ fontSize: '0.93rem' }}>{item.description}</p>
                      </div>
                    </article>
                  ))}
                </div>
              )}

              {achievements.length > 0 && (
                <div>
                  <h3 style={{ textAlign: 'center', marginBottom: '1.5rem', fontSize: '1.75rem' }}>
                    Athlete Achievements &amp; Medals
                  </h3>
                  <div className="grid-3">
                    {achievements.map((item) => (
                      <article key={item.id} className="service-card">
                        {item.achievementImageUrl && (
                          <div className="service-card__media" style={{ height: 210 }}>
                            <img src={item.achievementImageUrl} alt={item.title || item.clientName} />
                          </div>
                        )}
                        <div className="service-card__body">
                          {item.medalOrAward && (
                            <span className="gold-tag" style={{ alignSelf: 'flex-start', marginBottom: '0.7rem' }}>
                              <Trophy size={13} /> {item.medalOrAward}
                            </span>
                          )}
                          <h4 style={{ fontSize: '1.35rem', marginBottom: '0.4rem' }}>
                            {item.title || item.clientName}
                          </h4>
                          <p style={{ fontSize: '0.9rem' }}>{item.description}</p>
                        </div>
                      </article>
                    ))}
                  </div>
                </div>
              )}

              <div style={{ textAlign: 'center' }}>
                <Button variant="outline" onClick={() => navigate('/results')}>
                  View Full Results Showcase <ArrowRight size={15} />
                </Button>
              </div>
            </div>
          ) : (
            <div className="empty-state-card">
              <div className="empty-state-card__icon"><Award size={28} /></div>
              <h3 style={{ fontSize: '1.65rem', marginBottom: '0.6rem' }}>
                Verified Transformations &amp; Athlete Milestones
              </h3>
              <p style={{ fontSize: '0.95rem', marginBottom: '1.5rem' }}>
                We publish only authentic, client-approved transformations and real sports
                achievements directly from our admin console — never stock or fabricated photos.
              </p>
              <div style={{ display: 'flex', justifyContent: 'center', gap: '0.85rem', flexWrap: 'wrap' }}>
                <Button variant="outline" onClick={() => navigate('/results')}>
                  Visit Results Page
                </Button>
                <Button variant="primary" onClick={() => navigate('/contact')}>
                  Start Your Transformation
                </Button>
              </div>
            </div>
          )}
        </div>
      </section>


      {/* ══════════════════════════════════════════════════════════
          6 · GALLERY PREVIEW
      ══════════════════════════════════════════════════════════ */}
      <section className="section-padding section-olive-tint">
        <div className="container">
          <SectionHeading
            subtitle="Training In Action"
            title="Photo & Video Gallery"
            description="Snapshots and workout highlights from personal home training sessions."
          />

          {gallery.length > 0 ? (
            <>
              <div className="gallery-grid">
                {gallery.map((item) => {
                  const isVideo = item.category === 'video';
                  return (
                    <div
                      key={item.id}
                      className="gallery-card"
                      onClick={() => setActiveMedia(item)}
                      role="button"
                      tabIndex={0}
                      onKeyDown={(e) => {
                        if (e.key === 'Enter' || e.key === ' ') {
                          e.preventDefault();
                          setActiveMedia(item);
                        }
                      }}
                    >
                      <div className="gallery-card__thumb">
                        {isVideo ? (
                          item.thumbnailUrl ? (
                            <img src={item.thumbnailUrl} alt={item.title} loading="lazy" />
                          ) : (
                            <video src={item.mediaUrl} muted preload="metadata" />
                          )
                        ) : (
                          <img src={item.mediaUrl} alt={item.title} loading="lazy" />
                        )}
                        <span className="gallery-card__type-badge">
                          {isVideo ? 'Video' : 'Photo'}
                        </span>
                        {isVideo && (
                          <div className="gallery-card__play">
                            <span className="gallery-card__play-circle">
                              <Play size={24} fill="currentColor" style={{ marginLeft: '3px' }} />
                            </span>
                          </div>
                        )}
                        {isVideo && item.duration && (
                          <span className="gallery-card__duration">
                            {formatDuration(item.duration)}
                          </span>
                        )}
                      </div>
                      <div className="gallery-card__info">
                        <h4 style={{ fontSize: '1.22rem', marginBottom: '0.25rem' }}>{item.title}</h4>
                        {item.description && (
                          <p style={{ fontSize: '0.88rem' }}>{item.description}</p>
                        )}
                      </div>
                    </div>
                  );
                })}
              </div>
              <div style={{ textAlign: 'center', marginTop: '2.5rem' }}>
                <Button variant="outline" onClick={() => navigate('/gallery')}>
                  Open Full Gallery <ArrowRight size={15} />
                </Button>
              </div>
            </>
          ) : (
            <div className="empty-state-card">
              <div className="empty-state-card__icon"><Images size={26} /></div>
              <h3 style={{ fontSize: '1.55rem', marginBottom: '0.5rem' }}>
                Training Gallery Coming Soon
              </h3>
              <p style={{ fontSize: '0.94rem', marginBottom: '1.4rem' }}>
                Workout photos and training videos uploaded through the COACHING WITH OMKAR admin panel
                appear here automatically.
              </p>
              <Link to="/gallery" className="luxury-btn luxury-btn--outline luxury-btn--sm">
                View Gallery Page
              </Link>
            </div>
          )}
        </div>
      </section>


      {/* ══════════════════════════════════════════════════════════
          7 · TESTIMONIALS PREVIEW
      ══════════════════════════════════════════════════════════ */}
      <section className="section-padding">
        <div className="container">
          <SectionHeading
            subtitle="Client Voices"
            title="What Clients Say"
            description="Verified reviews shared by clients training 1-on-1 at home across Mumbai."
          />

          {testimonials.length > 0 ? (
            <>
              <div className="grid-3">
                {testimonials.map((item) => (
                  <article key={item.id} className="testimonial-card">
                    <div style={{ display: 'flex', gap: '3px', color: 'var(--gold-500)' }}>
                      {Array.from({ length: item.rating || 5 }).map((_, i) => (
                        <Star key={i} size={16} fill="currentColor" />
                      ))}
                    </div>
                    <p style={{ fontSize: '0.96rem', lineHeight: 1.75, flex: 1 }}>
                      &ldquo;{item.feedback}&rdquo;
                    </p>
                    <div className="testimonial-card__header">
                      {item.photoUrl ? (
                        <img
                          src={item.photoUrl}
                          alt={item.clientName}
                          className="testimonial-card__avatar"
                        />
                      ) : (
                        <div className="testimonial-card__avatar-fallback">
                          {(item.clientName || 'C').charAt(0).toUpperCase()}
                        </div>
                      )}
                      <div>
                        <div style={{ fontWeight: 700, color: 'var(--text-primary)' }}>
                          {item.clientName}
                        </div>
                        <div style={{ fontSize: '0.82rem', color: 'var(--olive-600)' }}>
                          {item.location || 'Mumbai'}
                        </div>
                      </div>
                    </div>
                  </article>
                ))}
              </div>
              <div style={{ textAlign: 'center', marginTop: '2.5rem' }}>
                <Button variant="outline" onClick={() => navigate('/testimonials')}>
                  Read All Testimonials <ArrowRight size={15} />
                </Button>
              </div>
            </>
          ) : (
            <div className="empty-state-card">
              <div className="empty-state-card__icon"><Star size={26} /></div>
              <h3 style={{ fontSize: '1.55rem', marginBottom: '0.5rem' }}>
                Verified Client Testimonials
              </h3>
              <p style={{ fontSize: '0.94rem', marginBottom: '1.4rem' }}>
                Only real, published client reviews added by the trainer are displayed here.
                We never publish fake reviews.
              </p>
              <Link to="/testimonials" className="luxury-btn luxury-btn--outline luxury-btn--sm">
                Visit Testimonials Page
              </Link>
            </div>
          )}
        </div>
      </section>


      {/* ══════════════════════════════════════════════════════════
          8 · FINAL BOOKING CTA
      ══════════════════════════════════════════════════════════ */}
      <section className="section-padding section-ivory">
        <div className="container">
          <div className="cta-luxury-box">
            <span className="gold-tag" style={{ marginBottom: '1rem' }}>
              Private Mumbai Home Training
            </span>
            <h2 style={{ maxWidth: 680, margin: '0 auto 1rem' }}>
              Ready to Begin Your 1-on-1 Fitness Journey at Home?
            </h2>
            <p style={{ maxWidth: 580, margin: '0 auto 2.2rem', fontSize: '1.02rem' }}>
              Schedule an introductory consultation to discuss your fitness goals, home space, and
              preferred training schedule in Mumbai.
            </p>
            <div style={{ display: 'flex', justifyContent: 'center', gap: '1rem', flexWrap: 'wrap' }}>
              <Button
                variant="primary"
                size="lg"
                icon={<Calendar size={17} />}
                onClick={() => navigate('/contact')}
              >
                Book a Session
              </Button>
              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="luxury-btn luxury-btn--olive luxury-btn--lg"
              >
                <MessageCircle size={18} />
                <span>WhatsApp Directly</span>
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Lightbox */}
      <MediaLightbox item={activeMedia} onClose={() => setActiveMedia(null)} />
    </div>
  );
};

export default Home;
