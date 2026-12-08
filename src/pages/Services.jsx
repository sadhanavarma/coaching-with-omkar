import React, { useEffect, useState } from 'react';
import { useNavigate, useSearchParams } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowRight, CheckCircle2, Calendar, MessageCircle } from 'lucide-react';
import Button from '../components/common/Button';
import Modal from '../components/common/Modal';
import Loader from '../components/common/Loader';
import { fetchPublicServices } from '../services/servicesService';
import { useSiteSettings } from '../hooks/useSiteSettings';
import { buildWhatsAppUrl } from '../utils/whatsapp';
import '../styles/public.css';

const Services = () => {
  const navigate = useNavigate();
  const [searchParams, setSearchParams] = useSearchParams();
  const { settings } = useSiteSettings();

  const [services, setServices] = useState([]);
  const [loading, setLoading] = useState(true);
  const [selectedService, setSelectedService] = useState(null);

  useEffect(() => {
    let active = true;
    const load = async () => {
      setLoading(true);
      const data = await fetchPublicServices();
      if (!active) return;
      setServices(data);
      setLoading(false);

      const requestedTitle = searchParams.get('service');
      if (requestedTitle) {
        const match = data.find(
          (s) => s.title.toLowerCase() === requestedTitle.toLowerCase()
        );
        if (match) setSelectedService(match);
      }
    };
    load();
    return () => {
      active = false;
    };
  }, [searchParams]);

  const closeModal = () => {
    setSelectedService(null);
    if (searchParams.has('service')) {
      setSearchParams({});
    }
  };

  const handleBookService = (serviceTitle) => {
    closeModal();
    navigate(`/contact?goal=${encodeURIComponent(serviceTitle)}`);
  };

  return (
    <div>
      {/* Page Hero */}
      <section className="page-hero">
        <div className="container page-hero__inner">
          <span className="gold-tag">1-on-1 Coaching Programmes</span>
          <h1 className="page-hero__title">Training Services</h1>
          <p className="page-hero__desc">
            Every programme is crafted for your goals and schedule across Bandra, Khar, Santacruz,
            and Pali Hill — at home, residential gyms, and outdoor running tracks.
          </p>
        </div>
      </section>

      {/* Services Grid */}
      <section className="section-padding">
        <div className="container">
          {loading ? (
            <Loader message="Loading training services..." />
          ) : (
            <div className="grid-3">
              {services.map((service, index) => (
                <motion.article
                  key={service.id}
                  className="service-card"
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.45, delay: index * 0.06 }}
                >
                  <div className="service-card__media">
                    <img
                      src={service.imageUrl || '/images/service-strength.jpg'}
                      alt={service.title}
                      loading="lazy"
                    />
                  </div>
                  <div className="service-card__body">
                    <h2 className="service-card__title">{service.title}</h2>
                    <p className="service-card__desc">{service.shortDescription}</p>
                    <div style={{ display: 'flex', gap: '0.65rem', flexWrap: 'wrap' }}>
                      <Button
                        variant="outline"
                        size="sm"
                        onClick={() => setSelectedService(service)}
                      >
                        Learn More <ArrowRight size={14} />
                      </Button>
                      <Button
                        variant="primary"
                        size="sm"
                        onClick={() => handleBookService(service.title)}
                      >
                        Enquire
                      </Button>
                    </div>
                  </div>
                </motion.article>
              ))}
            </div>
          )}
        </div>
      </section>

      {/* Service Detail Modal */}
      <Modal
        isOpen={Boolean(selectedService)}
        onClose={closeModal}
        title={selectedService?.title || 'Service Details'}
        maxWidth="640px"
      >
        {selectedService && (
          <div style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
            {selectedService.imageUrl && (
              <div
                style={{
                  borderRadius: 'var(--radius-md)',
                  overflow: 'hidden',
                  height: 240,
                  border: '1px solid var(--border-light)',
                }}
              >
                <img
                  src={selectedService.imageUrl}
                  alt={selectedService.title}
                  style={{ width: '100%', height: '100%', objectFit: 'cover' }}
                />
              </div>
            )}

            <p style={{ fontSize: '0.98rem', lineHeight: 1.75 }}>
              {selectedService.fullDescription || selectedService.shortDescription}
            </p>

            {Array.isArray(selectedService.highlights) &&
              selectedService.highlights.length > 0 && (
                <div
                  style={{
                    background: 'var(--bg-secondary)',
                    border: '1px solid var(--border-light)',
                    borderRadius: 'var(--radius-md)',
                    padding: '1.2rem',
                  }}
                >
                  <div
                    style={{
                      fontWeight: 700,
                      fontSize: '0.82rem',
                      textTransform: 'uppercase',
                      letterSpacing: '0.1em',
                      color: 'var(--olive-700)',
                      marginBottom: '0.75rem',
                    }}
                  >
                    What&apos;s Included
                  </div>
                  <ul style={{ listStyle: 'none', display: 'grid', gap: '0.55rem' }}>
                    {selectedService.highlights.map((point, idx) => (
                      <li
                        key={idx}
                        style={{
                          display: 'flex',
                          alignItems: 'center',
                          gap: '0.55rem',
                          fontSize: '0.92rem',
                          color: 'var(--text-primary)',
                        }}
                      >
                        <CheckCircle2 size={16} color="var(--olive-600)" />
                        <span>{point}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              )}

            <div style={{ display: 'flex', gap: '0.85rem', flexWrap: 'wrap', marginTop: '0.25rem' }}>
              <Button
                variant="primary"
                icon={<Calendar size={16} />}
                onClick={() => handleBookService(selectedService.title)}
              >
                Book a Session
              </Button>
              <a
                href={buildWhatsAppUrl(
                  settings.whatsappNumber,
                  `Hello Coaching With Omkar, I would like to learn more about ${selectedService.title} personal training at home in Mumbai.`
                )}
                target="_blank"
                rel="noopener noreferrer"
                className="luxury-btn luxury-btn--outline-olive luxury-btn--md"
              >
                <MessageCircle size={17} />
                <span>Ask on WhatsApp</span>
              </a>
            </div>
          </div>
        )}
      </Modal>
    </div>
  );
};

export default Services;
