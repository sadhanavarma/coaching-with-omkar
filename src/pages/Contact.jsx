import React, { useEffect, useRef, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import {
  Phone,
  Mail,
  MapPin,
  MessageCircle,
  Clock,
  Send,
  CheckCircle2,
  AlertCircle,
  Instagram,
} from 'lucide-react';
import Button from '../components/common/Button';
import { useSiteSettings } from '../hooks/useSiteSettings';
import { useToast } from '../hooks/useToast';
import { submitEnquiry } from '../services/enquiryService';
import {
  FITNESS_GOALS,
  PREFERRED_TRAINING_TIMES,
  DEFAULT_TRAINING_LOCATIONS,
} from '../utils/constants';
import { validateEnquiryForm } from '../utils/validators';
import { buildWhatsAppUrl } from '../utils/whatsapp';
import '../styles/public.css';

const INITIAL_FORM = {
  fullName: '',
  phone: '',
  email: '',
  fitnessGoal: '',
  preferredTime: '',
  message: '',
};

const Contact = () => {
  const [searchParams] = useSearchParams();
  const { settings } = useSiteSettings();
  const toast = useToast();

  const [formData, setFormData] = useState(INITIAL_FORM);
  const [errors, setErrors] = useState({});
  const [submitting, setSubmitting] = useState(false);
  const [submittedRecord, setSubmittedRecord] = useState(null);
  const [submitError, setSubmitError] = useState('');
  const lastSubmissionHashRef = useRef('');

  // Pre-select fitness goal when navigated from Services page
  useEffect(() => {
    const goalParam = searchParams.get('goal');
    if (goalParam) {
      const matchedGoal =
        FITNESS_GOALS.find((g) => g.toLowerCase() === goalParam.toLowerCase()) ||
        (goalParam.toLowerCase().includes('weight') || goalParam.toLowerCase().includes('fat')
          ? 'Fat Loss & General Fitness'
          : goalParam.toLowerCase().includes('mobility') || goalParam.toLowerCase().includes('flexibility')
          ? 'Full-Body Mobility & Flexibility'
          : 'Other');
      setFormData((prev) => ({
        ...prev,
        fitnessGoal: prev.fitnessGoal || matchedGoal,
        message:
          prev.message ||
          `Hi, I am interested in ${goalParam} 1-on-1 coaching in Mumbai.`,
      }));
    }
  }, [searchParams]);

  const handleChange = (field, value) => {
    setFormData((prev) => ({ ...prev, [field]: value }));
    if (errors[field]) {
      setErrors((prev) => ({ ...prev, [field]: '' }));
    }
    if (submitError) setSubmitError('');
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (submitting) return; // Guard against double click

    const { isValid, errors: validationErrors } = validateEnquiryForm(formData);
    if (!isValid) {
      setErrors(validationErrors);
      toast.error('Please review the highlighted fields before submitting.');
      return;
    }

    // Prevent identical duplicate submissions in the same session
    const submissionHash = JSON.stringify({
      fullName: formData.fullName.trim().toLowerCase(),
      phone: formData.phone.replace(/[^\d]/g, ''),
      fitnessGoal: formData.fitnessGoal,
      message: formData.message.trim().toLowerCase(),
    });

    if (submissionHash === lastSubmissionHashRef.current) {
      toast.info('Your enquiry has already been submitted. We will reach out shortly.');
      return;
    }

    setSubmitting(true);
    setSubmitError('');

    try {
      await submitEnquiry(formData);
      lastSubmissionHashRef.current = submissionHash;
      setSubmittedRecord({ ...formData });
      setFormData(INITIAL_FORM);
      setErrors({});
      toast.success('Enquiry received! Omkar Lengre will contact you shortly.');
    } catch (err) {
      const msg =
        err?.message ||
        'Could not submit your enquiry right now. Please reach out directly on WhatsApp.';
      setSubmitError(msg);
      toast.error(msg);
    } finally {
      setSubmitting(false);
    }
  };

  const directWhatsAppUrl = buildWhatsAppUrl(
    settings.whatsappNumber,
    submittedRecord
      ? `Hello Omkar, I just submitted an enquiry on your website. Name: ${submittedRecord.fullName}, Goal: ${submittedRecord.fitnessGoal}, Preferred Time: ${submittedRecord.preferredTime}.`
      : 'Hello Omkar, I am interested in your personal training services.'
  );
  const locationList =
    Array.isArray(settings.trainingLocations) && settings.trainingLocations.length > 0
      ? settings.trainingLocations
      : DEFAULT_TRAINING_LOCATIONS;

  return (
    <div>
      {/* Page Hero */}
      <section className="page-hero">
        <div className="container page-hero__inner">
          <span className="gold-tag">Book Your Consultation</span>
          <h1 className="page-hero__title">Contact COACHING WITH OMKAR</h1>
          <p className="page-hero__desc">
            Start your one-to-one personal training at home in Mumbai. Send an enquiry below or
            connect directly on WhatsApp.
          </p>
        </div>
      </section>

      <section className="section-padding">
        <div className="container">
          <div
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))',
              gap: '2.5rem',
              alignItems: 'start',
            }}
          >
            {/* SECTION A: CONTACT INFORMATION */}
            <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
              <div
                style={{
                  background: 'var(--bg-secondary)',
                  border: '1px solid var(--border-gold)',
                  borderRadius: 'var(--radius-lg)',
                  padding: '2.15rem',
                  boxShadow: 'var(--shadow-xs)',
                }}
              >
                <span className="olive-tag" style={{ marginBottom: '0.85rem' }}>
                  Direct Contact
                </span>
                <h2 style={{ fontSize: '2rem', marginBottom: '0.65rem' }}>
                  Contact Information
                </h2>
                <p style={{ fontSize: '0.95rem', marginBottom: '1.75rem', lineHeight: 1.7 }}>
                  Reach out directly for availability, Mumbai service coverage, and personalized
                  home training plans.
                </p>

                <div style={{ display: 'flex', flexDirection: 'column', gap: '1.2rem' }}>
                  <a
                    href={directWhatsAppUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    style={{
                      display: 'flex',
                      alignItems: 'center',
                      gap: '1rem',
                      padding: '1rem 1.15rem',
                      borderRadius: 'var(--radius-md)',
                      background: '#FFFFFF',
                      border: '1px solid var(--border-olive)',
                    }}
                  >
                    <div
                      style={{
                        width: 44,
                        height: 44,
                        borderRadius: 10,
                        background: 'var(--olive-50)',
                        color: 'var(--olive-600)',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        flexShrink: 0,
                      }}
                    >
                      <MessageCircle size={20} />
                    </div>
                    <div>
                      <div style={{ fontSize: '0.76rem', textTransform: 'uppercase', letterSpacing: '0.1em', color: 'var(--olive-600)', fontWeight: 700 }}>
                        WhatsApp (Fastest Response)
                      </div>
                      <div style={{ fontWeight: 600, color: 'var(--text-primary)' }}>
                        Chat on WhatsApp &rarr;
                      </div>
                    </div>
                  </a>

                  <a
                    href={`tel:${settings.phone}`}
                    style={{
                      display: 'flex',
                      alignItems: 'center',
                      gap: '1rem',
                      padding: '1rem 1.15rem',
                      borderRadius: 'var(--radius-md)',
                      background: '#FFFFFF',
                      border: '1px solid var(--border-light)',
                    }}
                  >
                    <div
                      style={{
                        width: 44,
                        height: 44,
                        borderRadius: 10,
                        background: 'var(--gold-50)',
                        color: 'var(--gold-600)',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        flexShrink: 0,
                      }}
                    >
                      <Phone size={20} />
                    </div>
                    <div>
                      <div style={{ fontSize: '0.76rem', textTransform: 'uppercase', letterSpacing: '0.1em', color: 'var(--text-muted)', fontWeight: 700 }}>
                        Phone Number
                      </div>
                      <div style={{ fontWeight: 600, color: 'var(--text-primary)' }}>
                        {settings.phone}
                      </div>
                    </div>
                  </a>

                  <a
                    href={`mailto:${settings.email}`}
                    style={{
                      display: 'flex',
                      alignItems: 'center',
                      gap: '1rem',
                      padding: '1rem 1.15rem',
                      borderRadius: 'var(--radius-md)',
                      background: '#FFFFFF',
                      border: '1px solid var(--border-light)',
                    }}
                  >
                    <div
                      style={{
                        width: 44,
                        height: 44,
                        borderRadius: 10,
                        background: 'var(--gold-50)',
                        color: 'var(--gold-600)',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        flexShrink: 0,
                      }}
                    >
                      <Mail size={20} />
                    </div>
                    <div>
                      <div style={{ fontSize: '0.76rem', textTransform: 'uppercase', letterSpacing: '0.1em', color: 'var(--text-muted)', fontWeight: 700 }}>
                        Email Address
                      </div>
                      <div style={{ fontWeight: 600, color: 'var(--text-primary)' }}>
                        {settings.email}
                      </div>
                    </div>
                  </a>

                  <div
                    style={{
                      display: 'flex',
                      alignItems: 'flex-start',
                      gap: '1rem',
                      padding: '1rem 1.15rem',
                      borderRadius: 'var(--radius-md)',
                      background: '#FFFFFF',
                      border: '1px solid var(--border-light)',
                    }}
                  >
                    <div
                      style={{
                        width: 44,
                        height: 44,
                        borderRadius: 10,
                        background: 'var(--gold-50)',
                        color: 'var(--gold-600)',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        flexShrink: 0,
                      }}
                    >
                      <MapPin size={20} />
                    </div>
                    <div>
                      <div style={{ fontSize: '0.76rem', textTransform: 'uppercase', letterSpacing: '0.1em', color: 'var(--text-muted)', fontWeight: 700 }}>
                        Location &amp; Training Venues
                      </div>
                      <div style={{ fontWeight: 600, color: 'var(--text-primary)', marginBottom: '0.2rem' }}>
                        {settings.location}
                      </div>
                      {settings.serviceAreas && (
                        <div style={{ fontSize: '0.84rem', color: 'var(--text-secondary)', marginBottom: '0.45rem' }}>
                          {settings.serviceAreas}
                        </div>
                      )}
                      <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.35rem' }}>
                        {locationList.map((loc) => (
                          <span
                            key={loc}
                            style={{
                              fontSize: '0.75rem',
                              padding: '0.18rem 0.55rem',
                              borderRadius: 999,
                              background: 'var(--olive-50)',
                              border: '1px solid var(--border-olive)',
                              color: 'var(--olive-700)',
                              fontWeight: 600,
                            }}
                          >
                            {loc}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>

                  {(settings.instagramUrl || settings.instagramHandle) && (
                    <a
                      href={settings.instagramUrl || 'https://www.instagram.com/coachingwithomkar/'}
                      target="_blank"
                      rel="noopener noreferrer"
                      style={{
                        display: 'flex',
                        alignItems: 'center',
                        gap: '1rem',
                        padding: '1rem 1.15rem',
                        borderRadius: 'var(--radius-md)',
                        background: '#FFFFFF',
                        border: '1px solid var(--border-light)',
                      }}
                    >
                      <div
                        style={{
                          width: 44,
                          height: 44,
                          borderRadius: 10,
                          background: 'var(--gold-50)',
                          color: 'var(--gold-600)',
                          display: 'flex',
                          alignItems: 'center',
                          justifyContent: 'center',
                          flexShrink: 0,
                        }}
                      >
                        <Instagram size={20} />
                      </div>
                      <div>
                        <div style={{ fontSize: '0.76rem', textTransform: 'uppercase', letterSpacing: '0.1em', color: 'var(--text-muted)', fontWeight: 700 }}>
                          Instagram
                        </div>
                        <div style={{ fontWeight: 600, color: 'var(--text-primary)' }}>
                          {settings.instagramHandle || '@coachingwithomkar'}
                        </div>
                      </div>
                    </a>
                  )}

                  <div
                    style={{
                      display: 'flex',
                      alignItems: 'center',
                      gap: '1rem',
                      padding: '1rem 1.15rem',
                      borderRadius: 'var(--radius-md)',
                      background: '#FFFFFF',
                      border: '1px solid var(--border-light)',
                    }}
                  >
                    <div
                      style={{
                        width: 44,
                        height: 44,
                        borderRadius: 10,
                        background: 'var(--olive-50)',
                        color: 'var(--olive-600)',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        flexShrink: 0,
                      }}
                    >
                      <Clock size={20} />
                    </div>
                    <div>
                      <div style={{ fontSize: '0.76rem', textTransform: 'uppercase', letterSpacing: '0.1em', color: 'var(--text-muted)', fontWeight: 700 }}>
                        Training Hours
                      </div>
                      <div style={{ fontWeight: 600, color: 'var(--text-primary)' }}>
                        {settings.workingHours}
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* SECTION B: SEND AN ENQUIRY FORM */}
            <div
              style={{
                background: '#FFFFFF',
                border: '1px solid var(--border-gold)',
                borderRadius: 'var(--radius-lg)',
                padding: '2.25rem',
                boxShadow: 'var(--shadow-card)',
              }}
            >
              <h2 style={{ fontSize: '2rem', marginBottom: '0.45rem' }}>Send an Enquiry</h2>
              <p style={{ fontSize: '0.94rem', marginBottom: '1.75rem' }}>
                Share your goals and preferred schedule. Your details are stored privately and
                reviewed directly by COACHING WITH OMKAR.
              </p>

              {submittedRecord ? (
                <div style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
                  <div className="alert-banner alert-banner--success">
                    <CheckCircle2 size={22} style={{ flexShrink: 0, marginTop: '2px' }} />
                    <div>
                      <strong>Thank you, {submittedRecord.fullName}!</strong> Your personal training
                      enquiry has been received and saved. We will contact you shortly on{' '}
                      <strong>{submittedRecord.phone}</strong>.
                    </div>
                  </div>

                  <div
                    style={{
                      display: 'flex',
                      gap: '0.85rem',
                      flexWrap: 'wrap',
                    }}
                  >
                    <a
                      href={directWhatsAppUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="luxury-btn luxury-btn--olive luxury-btn--md"
                    >
                      <MessageCircle size={17} />
                      <span>Continue on WhatsApp</span>
                    </a>
                    <Button
                      variant="outline"
                      onClick={() => setSubmittedRecord(null)}
                    >
                      Submit Another Enquiry
                    </Button>
                  </div>
                </div>
              ) : (
                <form
                  onSubmit={handleSubmit}
                  noValidate
                  style={{ display: 'flex', flexDirection: 'column', gap: '1.15rem' }}
                >
                  {submitError && (
                    <div className="alert-banner alert-banner--error">
                      <AlertCircle size={18} style={{ flexShrink: 0, marginTop: '2px' }} />
                      <div>{submitError}</div>
                    </div>
                  )}

                  <div className="form-group">
                    <label className="form-label" htmlFor="enquiry-fullName">
                      Full Name <span>*</span>
                    </label>
                    <input
                      id="enquiry-fullName"
                      type="text"
                      className={`form-input ${errors.fullName ? 'form-input--error' : ''}`}
                      placeholder="Enter your full name"
                      value={formData.fullName}
                      onChange={(e) => handleChange('fullName', e.target.value)}
                      required
                    />
                    {errors.fullName && <span className="form-error">{errors.fullName}</span>}
                  </div>

                  <div
                    style={{
                      display: 'grid',
                      gridTemplateColumns: 'repeat(auto-fit, minmax(210px, 1fr))',
                      gap: '1rem',
                    }}
                  >
                    <div className="form-group">
                      <label className="form-label" htmlFor="enquiry-phone">
                        Phone Number <span>*</span>
                      </label>
                      <input
                        id="enquiry-phone"
                        type="tel"
                        className={`form-input ${errors.phone ? 'form-input--error' : ''}`}
                        placeholder="+91 9372201178"
                        value={formData.phone}
                        onChange={(e) => handleChange('phone', e.target.value)}
                        required
                      />
                      {errors.phone && <span className="form-error">{errors.phone}</span>}
                    </div>

                    <div className="form-group">
                      <label className="form-label" htmlFor="enquiry-email">
                        Email (Optional)
                      </label>
                      <input
                        id="enquiry-email"
                        type="email"
                        className={`form-input ${errors.email ? 'form-input--error' : ''}`}
                        placeholder="you@example.com"
                        value={formData.email}
                        onChange={(e) => handleChange('email', e.target.value)}
                      />
                      {errors.email && <span className="form-error">{errors.email}</span>}
                    </div>
                  </div>

                  <div
                    style={{
                      display: 'grid',
                      gridTemplateColumns: 'repeat(auto-fit, minmax(210px, 1fr))',
                      gap: '1rem',
                    }}
                  >
                    <div className="form-group">
                      <label className="form-label" htmlFor="enquiry-goal">
                        Fitness Goal <span>*</span>
                      </label>
                      <select
                        id="enquiry-goal"
                        className={`form-select ${errors.fitnessGoal ? 'form-select--error' : ''}`}
                        value={formData.fitnessGoal}
                        onChange={(e) => handleChange('fitnessGoal', e.target.value)}
                        required
                      >
                        <option value="">Select your fitness goal</option>
                        {FITNESS_GOALS.map((goal) => (
                          <option key={goal} value={goal}>
                            {goal}
                          </option>
                        ))}
                      </select>
                      {errors.fitnessGoal && (
                        <span className="form-error">{errors.fitnessGoal}</span>
                      )}
                    </div>

                    <div className="form-group">
                      <label className="form-label" htmlFor="enquiry-time">
                        Preferred Training Time <span>*</span>
                      </label>
                      <select
                        id="enquiry-time"
                        className={`form-select ${
                          errors.preferredTime ? 'form-select--error' : ''
                        }`}
                        value={formData.preferredTime}
                        onChange={(e) => handleChange('preferredTime', e.target.value)}
                        required
                      >
                        <option value="">Select preferred time slot</option>
                        {PREFERRED_TRAINING_TIMES.map((slot) => (
                          <option key={slot} value={slot}>
                            {slot}
                          </option>
                        ))}
                      </select>
                      {errors.preferredTime && (
                        <span className="form-error">{errors.preferredTime}</span>
                      )}
                    </div>
                  </div>

                  <div className="form-group">
                    <label className="form-label" htmlFor="enquiry-message">
                      Message &amp; Mumbai Locality <span>*</span>
                    </label>
                    <textarea
                      id="enquiry-message"
                      className={`form-textarea ${errors.message ? 'form-textarea--error' : ''}`}
                      placeholder="Share your area in Mumbai, current fitness level, any injuries, or goals..."
                      value={formData.message}
                      onChange={(e) => handleChange('message', e.target.value)}
                      required
                    />
                    {errors.message && <span className="form-error">{errors.message}</span>}
                  </div>

                  <div
                    style={{
                      display: 'flex',
                      gap: '0.85rem',
                      flexWrap: 'wrap',
                      alignItems: 'center',
                      marginTop: '0.35rem',
                    }}
                  >
                    <Button
                      type="submit"
                      variant="primary"
                      size="lg"
                      loading={submitting}
                      icon={<Send size={16} />}
                    >
                      Submit Enquiry
                    </Button>

                    <a
                      href={directWhatsAppUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="luxury-btn luxury-btn--outline-olive luxury-btn--md"
                    >
                      <MessageCircle size={17} />
                      <span>Or WhatsApp Us</span>
                    </a>
                  </div>
                </form>
              )}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Contact;
