import React, { useEffect, useState } from 'react';
import { Save, Globe, Film, UserCheck } from 'lucide-react';
import Button from '../components/common/Button';
import MediaUploader from '../components/common/MediaUploader';
import { useSiteSettings } from '../hooks/useSiteSettings';
import { useToast } from '../hooks/useToast';
import { saveSiteSettings } from '../services/settingsService';

const AdminSettings = () => {
  const { settings, setSettings, refreshSettings } = useSiteSettings();
  const toast = useToast();

  const [form, setForm] = useState(settings);
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    setForm(settings);
  }, [settings]);

  const handleChange = (field, value) => {
    setForm((prev) => ({ ...prev, [field]: value }));
  };

  const handleSave = async (e) => {
    e.preventDefault();
    setSaving(true);
    try {
      const payload = {
        ...form,
        expertiseAreas: Array.isArray(form.expertiseAreas)
          ? form.expertiseAreas
          : String(form.expertiseAreas || '')
              .split('\n')
              .map((line) => line.trim())
              .filter(Boolean),
        trainingLocations: Array.isArray(form.trainingLocations)
          ? form.trainingLocations
          : String(form.trainingLocations || '')
              .split('\n')
              .map((line) => line.trim())
              .filter(Boolean),
      };
      await saveSiteSettings(payload);
      setSettings(payload);
      await refreshSettings();
      toast.success('Website settings saved and published live!');
    } catch (err) {
      toast.error(err?.message || 'Failed to save website settings.');
    } finally {
      setSaving(false);
    }
  };

  return (
    <form onSubmit={handleSave} style={{ display: 'flex', flexDirection: 'column', gap: '1.75rem' }}>
      <div className="admin-page-header" style={{ marginBottom: 0 }}>
        <div>
          <h2>Website Settings</h2>
          <p>
            Manage contact details, social URLs, Hero video &amp; messaging, and About trainer
            details.
          </p>
        </div>
        <Button type="submit" variant="primary" icon={<Save size={16} />} loading={saving}>
          Save All Settings
        </Button>
      </div>

      {/* 1. Contact, Location & Social Links */}
      <div className="admin-panel">
        <div className="admin-panel__header">
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.6rem' }}>
            <Globe size={18} color="var(--gold-600)" />
            <h3 style={{ fontSize: '1.35rem' }}>Contact, Location &amp; Social Channels</h3>
          </div>
        </div>
        <div
          className="admin-panel__body"
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))',
            gap: '1.15rem',
          }}
        >
          <div className="form-group">
            <label className="form-label">Website Phone Number</label>
            <input
              type="text"
              className="form-input"
              value={form.phone || ''}
              onChange={(e) => handleChange('phone', e.target.value)}
              placeholder="+91 9372201178"
            />
          </div>

          <div className="form-group">
            <label className="form-label">WhatsApp Number (with country code)</label>
            <input
              type="text"
              className="form-input"
              value={form.whatsappNumber || ''}
              onChange={(e) => handleChange('whatsappNumber', e.target.value)}
              placeholder="919372201178"
            />
            <span className="form-hint">Digits only with country code (e.g., 919372201178)</span>
          </div>

          <div className="form-group">
            <label className="form-label">Email Address</label>
            <input
              type="email"
              className="form-input"
              value={form.email || ''}
              onChange={(e) => handleChange('email', e.target.value)}
              placeholder="omlengre00@gmail.com"
            />
          </div>

          <div className="form-group">
            <label className="form-label">Location</label>
            <input
              type="text"
              className="form-input"
              value={form.location || ''}
              onChange={(e) => handleChange('location', e.target.value)}
              placeholder="Mumbai, Maharashtra, India"
            />
          </div>

          <div className="form-group">
            <label className="form-label">Instagram Handle</label>
            <input
              type="text"
              className="form-input"
              value={form.instagramHandle || ''}
              onChange={(e) => handleChange('instagramHandle', e.target.value)}
              placeholder="@coachingwithomkar"
            />
          </div>

          <div className="form-group">
            <label className="form-label">Instagram URL</label>
            <input
              type="url"
              className="form-input"
              value={form.instagramUrl || ''}
              onChange={(e) => handleChange('instagramUrl', e.target.value)}
              placeholder="https://www.instagram.com/coachingwithomkar/"
            />
          </div>

          <div className="form-group">
            <label className="form-label">YouTube URL</label>
            <input
              type="url"
              className="form-input"
              value={form.youtubeUrl || ''}
              onChange={(e) => handleChange('youtubeUrl', e.target.value)}
              placeholder="https://youtube.com/@omkarfitness"
            />
          </div>

          <div className="form-group">
            <label className="form-label">Working Hours</label>
            <input
              type="text"
              className="form-input"
              value={form.workingHours || ''}
              onChange={(e) => handleChange('workingHours', e.target.value)}
              placeholder="Mon – Sat: 5:30 AM – 9:30 PM"
            />
          </div>

          <div className="form-group">
            <label className="form-label">Mumbai Service Areas</label>
            <input
              type="text"
              className="form-input"
              value={form.serviceAreas || ''}
              onChange={(e) => handleChange('serviceAreas', e.target.value)}
              placeholder="Bandra, Khar, Santacruz, Pali Hill"
            />
          </div>
        </div>
      </div>

      {/* 2. Hero Section & Background Video */}
      <div className="admin-panel">
        <div className="admin-panel__header">
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.6rem' }}>
            <Film size={18} color="var(--gold-600)" />
            <h3 style={{ fontSize: '1.35rem' }}>Hero Section &amp; Background Video</h3>
          </div>
        </div>
        <div className="admin-panel__body" style={{ display: 'flex', flexDirection: 'column', gap: '1.15rem' }}>
          <div className="form-group">
            <label className="form-label">Hero Heading</label>
            <input
              type="text"
              className="form-input"
              value={form.heroHeading || ''}
              onChange={(e) => handleChange('heroHeading', e.target.value)}
            />
          </div>

          <div className="form-group">
            <label className="form-label">Hero Tagline</label>
            <textarea
              className="form-textarea"
              style={{ minHeight: 85 }}
              value={form.heroTagline || ''}
              onChange={(e) => handleChange('heroTagline', e.target.value)}
            />
          </div>

          <div
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))',
              gap: '1.25rem',
            }}
          >
            <MediaUploader
              label="Hero Background Video (MP4 / Cloudinary)"
              accept="video"
              folder="omkar-fitness/hero"
              value={form.heroVideoUrl || ''}
              onChange={(url) => handleChange('heroVideoUrl', url)}
              helperText="Autoplays muted in continuous loop behind the Hero section."
            />

            <MediaUploader
              label="Trainer Portrait Photograph"
              accept="image"
              folder="omkar-fitness/trainer"
              value={form.trainerPhotoUrl || ''}
              onChange={(url) => handleChange('trainerPhotoUrl', url)}
              helperText="Displayed on the Home Hero and About Trainer pages."
            />
          </div>
        </div>
      </div>

      {/* 3. About Page & Trainer Profile Placeholders */}
      <div className="admin-panel">
        <div className="admin-panel__header">
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.6rem' }}>
            <UserCheck size={18} color="var(--olive-600)" />
            <h3 style={{ fontSize: '1.35rem' }}>Trainer Profile &amp; About Page Content</h3>
          </div>
        </div>
        <div className="admin-panel__body" style={{ display: 'flex', flexDirection: 'column', gap: '1.15rem' }}>
          <div
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))',
              gap: '1.15rem',
            }}
          >
            <div className="form-group">
              <label className="form-label">Trainer Name</label>
              <input
                type="text"
                className="form-input"
                value={form.trainerName || ''}
                onChange={(e) => handleChange('trainerName', e.target.value)}
              />
            </div>

            <div className="form-group">
              <label className="form-label">Professional Title</label>
              <input
                type="text"
                className="form-input"
                value={form.trainerTitle || ''}
                onChange={(e) => handleChange('trainerTitle', e.target.value)}
              />
            </div>
          </div>

          <div className="form-group">
            <label className="form-label">Trainer Introduction</label>
            <textarea
              className="form-textarea"
              style={{ minHeight: 90 }}
              value={form.aboutIntro || ''}
              onChange={(e) => handleChange('aboutIntro', e.target.value)}
            />
          </div>

          <div
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))',
              gap: '1.15rem',
            }}
          >
            <div className="form-group">
              <label className="form-label">Coaching Experience</label>
              <textarea
                className="form-textarea"
                style={{ minHeight: 95 }}
                value={form.experiencePlaceholder || ''}
                onChange={(e) => handleChange('experiencePlaceholder', e.target.value)}
              />
            </div>

            <div className="form-group">
              <label className="form-label">
                Qualifications &amp; Certifications (Optional — leave blank if none)
              </label>
              <textarea
                className="form-textarea"
                style={{ minHeight: 95 }}
                value={form.qualificationsPlaceholder || ''}
                onChange={(e) => handleChange('qualificationsPlaceholder', e.target.value)}
              />
            </div>
          </div>

          <div
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))',
              gap: '1.15rem',
            }}
          >
            <div className="form-group">
              <label className="form-label">Training Expertise Areas (one per line)</label>
              <textarea
                className="form-textarea"
                style={{ minHeight: 115 }}
                value={
                  Array.isArray(form.expertiseAreas)
                    ? form.expertiseAreas.join('\n')
                    : form.expertiseAreas || ''
                }
                onChange={(e) => handleChange('expertiseAreas', e.target.value)}
              />
            </div>

            <div className="form-group">
              <label className="form-label">Training Locations &amp; Venues (one per line)</label>
              <textarea
                className="form-textarea"
                style={{ minHeight: 115 }}
                value={
                  Array.isArray(form.trainingLocations)
                    ? form.trainingLocations.join('\n')
                    : form.trainingLocations || ''
                }
                onChange={(e) => handleChange('trainingLocations', e.target.value)}
              />
            </div>
          </div>

          <div
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))',
              gap: '1.15rem',
            }}
          >
            <div className="form-group">
              <label className="form-label">Training Philosophy</label>
              <textarea
                className="form-textarea"
                style={{ minHeight: 95 }}
                value={form.trainingPhilosophy || ''}
                onChange={(e) => handleChange('trainingPhilosophy', e.target.value)}
              />
            </div>

            <div className="form-group">
              <label className="form-label">Personal Training Approach</label>
              <textarea
                className="form-textarea"
                style={{ minHeight: 95 }}
                value={form.personalApproach || ''}
                onChange={(e) => handleChange('personalApproach', e.target.value)}
              />
            </div>
          </div>
        </div>
      </div>

      <div style={{ display: 'flex', justifyContent: 'flex-end' }}>
        <Button type="submit" variant="primary" size="lg" icon={<Save size={17} />} loading={saving}>
          Save All Website Settings
        </Button>
      </div>
    </form>
  );
};

export default AdminSettings;
