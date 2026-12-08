import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Award, Trophy, TrendingUp, Calendar } from 'lucide-react';
import Button from '../components/common/Button';
import Loader from '../components/common/Loader';
import { fetchPublicResults } from '../services/resultsService';
import '../styles/public.css';

const Results = () => {
  const navigate = useNavigate();
  const [results, setResults] = useState([]);
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState('all'); // 'all' | 'transformation' | 'achievement'

  useEffect(() => {
    let active = true;
    const load = async () => {
      setLoading(true);
      const data = await fetchPublicResults();
      if (active) {
        setResults(data);
        setLoading(false);
      }
    };
    load();
    return () => {
      active = false;
    };
  }, []);

  const filtered = results.filter((item) => {
    if (filter === 'all') return true;
    const itemType = item.type === 'achievement' ? 'achievement' : 'transformation';
    return itemType === filter;
  });

  const transformations = filtered.filter((i) => i.type !== 'achievement');
  const achievements = filtered.filter((i) => i.type === 'achievement');

  return (
    <div>
      {/* Page Hero */}
      <section className="page-hero">
        <div className="container page-hero__inner">
          <span className="gold-tag">Real Progress Only</span>
          <h1 className="page-hero__title">Client Results &amp; Athlete Achievements</h1>
          <p className="page-hero__desc">
            Authentic before-and-after client transformations, sports medals, and verified training
            milestones uploaded directly from COACHING WITH OMKAR.
          </p>
        </div>
      </section>

      <section className="section-padding">
        <div className="container">
          {/* Category Filter Pills */}
          <div className="filter-pills">
            <button
              className={`filter-pill ${filter === 'all' ? 'filter-pill--active' : ''}`}
              onClick={() => setFilter('all')}
            >
              All Results ({results.length})
            </button>
            <button
              className={`filter-pill ${filter === 'transformation' ? 'filter-pill--active' : ''}`}
              onClick={() => setFilter('transformation')}
            >
              <TrendingUp size={15} />
              Client Transformations
            </button>
            <button
              className={`filter-pill ${filter === 'achievement' ? 'filter-pill--active' : ''}`}
              onClick={() => setFilter('achievement')}
            >
              <Trophy size={15} />
              Athlete Achievements &amp; Medals
            </button>
          </div>

          {loading ? (
            <Loader message="Loading verified results..." />
          ) : filtered.length === 0 ? (
            <div className="empty-state-card">
              <div className="empty-state-card__icon">
                <Award size={28} />
              </div>
              <h2 style={{ fontSize: '1.8rem', marginBottom: '0.65rem' }}>
                Verified Results Will Appear Here
              </h2>
              <p style={{ fontSize: '0.96rem', marginBottom: '1.65rem', lineHeight: 1.7 }}>
                COACHING WITH OMKAR displays only real, client-approved transformations and authentic
                sports achievements published through the admin dashboard — never stock or invented
                results.
              </p>
              <Button
                variant="primary"
                icon={<Calendar size={16} />}
                onClick={() => navigate('/contact')}
              >
                Start Your Personal Training
              </Button>
            </div>
          ) : (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '3.5rem' }}>
              {/* Client Transformations */}
              {transformations.length > 0 && (
                <div>
                  <h2 style={{ marginBottom: '1.75rem', fontSize: '2rem' }}>
                    Client Transformations
                  </h2>
                  <div className="grid-2">
                    {transformations.map((item, idx) => (
                      <motion.article
                        key={item.id}
                        className="result-card"
                        initial={{ opacity: 0, y: 18 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.4, delay: idx * 0.06 }}
                      >
                        <div className="result-card__compare">
                          <div className="result-card__photo-box">
                            {item.beforeImageUrl ? (
                              <img
                                src={item.beforeImageUrl}
                                alt={`${item.clientName} before`}
                                loading="lazy"
                              />
                            ) : (
                              <div
                                style={{
                                  height: '100%',
                                  display: 'flex',
                                  alignItems: 'center',
                                  justifyContent: 'center',
                                  color: 'var(--text-muted)',
                                  fontSize: '0.85rem',
                                }}
                              >
                                Before Photo
                              </div>
                            )}
                            <span className="result-card__label">Before</span>
                          </div>
                          <div className="result-card__photo-box">
                            {item.afterImageUrl ? (
                              <img
                                src={item.afterImageUrl}
                                alt={`${item.clientName} after`}
                                loading="lazy"
                              />
                            ) : (
                              <div
                                style={{
                                  height: '100%',
                                  display: 'flex',
                                  alignItems: 'center',
                                  justifyContent: 'center',
                                  color: 'var(--text-muted)',
                                  fontSize: '0.85rem',
                                }}
                              >
                                After Photo
                              </div>
                            )}
                            <span className="result-card__label">After</span>
                          </div>
                        </div>

                        <div style={{ padding: '1.5rem' }}>
                          <div
                            style={{
                              display: 'flex',
                              alignItems: 'center',
                              justifyContent: 'space-between',
                              gap: '0.75rem',
                              marginBottom: '0.5rem',
                              flexWrap: 'wrap',
                            }}
                          >
                            <h3 style={{ fontSize: '1.5rem' }}>{item.clientName}</h3>
                            {item.duration && <span className="olive-tag">{item.duration}</span>}
                          </div>
                          {item.title && (
                            <div
                              style={{
                                fontSize: '0.88rem',
                                fontWeight: 600,
                                color: 'var(--gold-700)',
                                marginBottom: '0.5rem',
                              }}
                            >
                              {item.title}
                            </div>
                          )}
                          <p style={{ fontSize: '0.94rem', lineHeight: 1.7 }}>
                            {item.description}
                          </p>
                        </div>
                      </motion.article>
                    ))}
                  </div>
                </div>
              )}

              {/* Athlete Achievements & Sports Medals */}
              {achievements.length > 0 && (
                <div>
                  <h2 style={{ marginBottom: '1.75rem', fontSize: '2rem' }}>
                    Athlete Achievements &amp; Sports Medals
                  </h2>
                  <div className="grid-3">
                    {achievements.map((item, idx) => (
                      <motion.article
                        key={item.id}
                        className="service-card"
                        initial={{ opacity: 0, y: 18 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.4, delay: idx * 0.06 }}
                      >
                        {(item.achievementImageUrl || item.afterImageUrl) && (
                          <div className="service-card__media">
                            <img
                              src={item.achievementImageUrl || item.afterImageUrl}
                              alt={item.title || item.clientName}
                              loading="lazy"
                            />
                          </div>
                        )}
                        <div className="service-card__body">
                          {item.medalOrAward && (
                            <span
                              className="gold-tag"
                              style={{ alignSelf: 'flex-start', marginBottom: '0.75rem' }}
                            >
                              <Trophy size={13} />
                              {item.medalOrAward}
                            </span>
                          )}
                          <h3 className="service-card__title">
                            {item.title || item.clientName}
                          </h3>
                          {item.title && item.clientName && (
                            <div
                              style={{
                                fontSize: '0.86rem',
                                fontWeight: 600,
                                color: 'var(--olive-600)',
                                marginBottom: '0.5rem',
                              }}
                            >
                              {item.clientName}
                            </div>
                          )}
                          <p className="service-card__desc">{item.description}</p>
                        </div>
                      </motion.article>
                    ))}
                  </div>
                </div>
              )}
            </div>
          )}
        </div>
      </section>
    </div>
  );
};

export default Results;
