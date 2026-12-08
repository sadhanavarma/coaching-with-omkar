import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Star, MapPin, Quote, Calendar } from 'lucide-react';
import Button from '../components/common/Button';
import Loader from '../components/common/Loader';
import { fetchPublicTestimonials } from '../services/testimonialsService';
import '../styles/public.css';

const Testimonials = () => {
  const navigate = useNavigate();
  const [testimonials, setTestimonials] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let active = true;
    const load = async () => {
      setLoading(true);
      const data = await fetchPublicTestimonials();
      if (active) {
        setTestimonials(data);
        setLoading(false);
      }
    };
    load();
    return () => {
      active = false;
    };
  }, []);

  return (
    <div>
      {/* Page Hero */}
      <section className="page-hero">
        <div className="container page-hero__inner">
          <span className="gold-tag">Verified Client Stories</span>
          <h1 className="page-hero__title">Client Testimonials</h1>
          <p className="page-hero__desc">
            Genuine feedback from clients experiencing private one-to-one personal training at home
            across Mumbai.
          </p>
        </div>
      </section>

      <section className="section-padding">
        <div className="container">
          {loading ? (
            <Loader message="Loading client testimonials..." />
          ) : testimonials.length === 0 ? (
            <div className="empty-state-card">
              <div className="empty-state-card__icon">
                <Star size={28} />
              </div>
              <h2 style={{ fontSize: '1.75rem', marginBottom: '0.6rem' }}>
                Authentic Client Reviews Coming Soon
              </h2>
              <p style={{ fontSize: '0.96rem', lineHeight: 1.7, marginBottom: '1.65rem' }}>
                COACHING WITH OMKAR publishes only genuine, admin-verified testimonials from real personal
                training clients — we never fabricate customer reviews.
              </p>
              <Button
                variant="primary"
                icon={<Calendar size={16} />}
                onClick={() => navigate('/contact')}
              >
                Book Your Introductory Session
              </Button>
            </div>
          ) : (
            <div className="grid-3">
              {testimonials.map((item, idx) => (
                <motion.article
                  key={item.id}
                  className="testimonial-card"
                  initial={{ opacity: 0, y: 18 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.4, delay: idx * 0.05 }}
                >
                  <div
                    style={{
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'space-between',
                    }}
                  >
                    <div style={{ display: 'flex', gap: '3px', color: 'var(--gold-500)' }}>
                      {Array.from({ length: item.rating || 5 }).map((_, i) => (
                        <Star key={i} size={16} fill="currentColor" />
                      ))}
                    </div>
                    <Quote size={20} color="var(--gold-300)" />
                  </div>

                  <p style={{ fontSize: '0.97rem', lineHeight: 1.78, flex: 1 }}>
                    &ldquo;{item.feedback}&rdquo;
                  </p>

                  <div className="testimonial-card__header" style={{ paddingTop: '0.65rem', borderTop: '1px solid #F2EEE6' }}>
                    {item.photoUrl ? (
                      <img
                        src={item.photoUrl}
                        alt={item.clientName}
                        className="testimonial-card__avatar"
                        loading="lazy"
                      />
                    ) : (
                      <div className="testimonial-card__avatar-fallback">
                        {(item.clientName || 'C').charAt(0).toUpperCase()}
                      </div>
                    )}
                    <div>
                      <div style={{ fontWeight: 700, fontSize: '0.96rem', color: 'var(--text-primary)' }}>
                        {item.clientName}
                      </div>
                      <div
                        style={{
                          display: 'inline-flex',
                          alignItems: 'center',
                          gap: '0.3rem',
                          fontSize: '0.82rem',
                          color: 'var(--olive-600)',
                        }}
                      >
                        <MapPin size={13} />
                        <span>{item.location || 'Mumbai'}</span>
                      </div>
                    </div>
                  </div>
                </motion.article>
              ))}
            </div>
          )}
        </div>
      </section>
    </div>
  );
};

export default Testimonials;
