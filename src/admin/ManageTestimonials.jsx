import React, { useEffect, useState } from 'react';
import { Plus, Edit2, Trash2, Star, Eye, EyeOff, MapPin } from 'lucide-react';
import Button from '../components/common/Button';
import Badge from '../components/common/Badge';
import Modal from '../components/common/Modal';
import Loader from '../components/common/Loader';
import MediaUploader from '../components/common/MediaUploader';
import {
  fetchAllTestimonialsAdmin,
  createTestimonial,
  updateTestimonial,
  deleteTestimonial,
} from '../services/testimonialsService';
import { useToast } from '../hooks/useToast';

const EMPTY_FORM = {
  clientName: '',
  location: 'Mumbai',
  rating: 5,
  feedback: '',
  photoUrl: '',
  photoPublicId: '',
  isPublished: true,
};

const ManageTestimonials = () => {
  const toast = useToast();
  const [testimonials, setTestimonials] = useState([]);
  const [loading, setLoading] = useState(true);

  const [modalOpen, setModalOpen] = useState(false);
  const [editingId, setEditingId] = useState(null);
  const [form, setForm] = useState(EMPTY_FORM);
  const [saving, setSaving] = useState(false);

  const loadTestimonials = async () => {
    setLoading(true);
    try {
      const list = await fetchAllTestimonialsAdmin();
      setTestimonials(list);
    } catch (err) {
      toast.error(err?.message || 'Unable to load testimonials.');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadTestimonials();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const openAdd = () => {
    setEditingId(null);
    setForm(EMPTY_FORM);
    setModalOpen(true);
  };

  const openEdit = (item) => {
    setEditingId(item.id);
    setForm({
      clientName: item.clientName || '',
      location: item.location || 'Mumbai',
      rating: item.rating || 5,
      feedback: item.feedback || '',
      photoUrl: item.photoUrl || '',
      photoPublicId: item.photoPublicId || '',
      isPublished: item.isPublished !== false,
    });
    setModalOpen(true);
  };

  const handleSave = async (e) => {
    e.preventDefault();
    if (!form.clientName.trim() || !form.feedback.trim()) {
      toast.error('Please enter client name and review feedback.');
      return;
    }

    setSaving(true);
    try {
      if (editingId) {
        await updateTestimonial(editingId, form);
        toast.success('Testimonial updated.');
      } else {
        await createTestimonial(form);
        toast.success('Testimonial added.');
      }
      setModalOpen(false);
      await loadTestimonials();
    } catch (err) {
      toast.error(err?.message || 'Failed to save testimonial.');
    } finally {
      setSaving(false);
    }
  };

  const handleTogglePublish = async (item) => {
    const next = !item.isPublished;
    try {
      await updateTestimonial(item.id, { isPublished: next });
      setTestimonials((prev) =>
        prev.map((t) => (t.id === item.id ? { ...t, isPublished: next } : t))
      );
      toast.success(next ? 'Testimonial published.' : 'Testimonial unpublished.');
    } catch {
      toast.error('Failed to update publish status.');
    }
  };

  const handleDelete = async (id) => {
    if (!window.confirm('Delete this testimonial permanently?')) return;
    try {
      await deleteTestimonial(id);
      setTestimonials((prev) => prev.filter((t) => t.id !== id));
      toast.success('Testimonial deleted.');
    } catch {
      toast.error('Failed to delete testimonial.');
    }
  };

  return (
    <div>
      <div className="admin-page-header">
        <div>
          <h2>Testimonials Management</h2>
          <p>Add verified client testimonials, upload client photos, and control publishing.</p>
        </div>
        <Button variant="primary" icon={<Plus size={16} />} onClick={openAdd}>
          Add Testimonial
        </Button>
      </div>

      {loading ? (
        <Loader message="Loading testimonials..." />
      ) : testimonials.length === 0 ? (
        <div className="empty-state-card">
          <h3 style={{ marginBottom: '0.55rem' }}>No Testimonials Added Yet</h3>
          <p style={{ marginBottom: '1.4rem' }}>
            Add genuine client reviews with ratings and optional profile photos to display them on
            the website.
          </p>
          <Button variant="primary" icon={<Plus size={16} />} onClick={openAdd}>
            Add First Testimonial
          </Button>
        </div>
      ) : (
        <div className="admin-card-grid">
          {testimonials.map((item) => (
            <div key={item.id} className="admin-item-card">
              <div className="admin-item-card__body" style={{ padding: '1.4rem' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '0.4rem' }}>
                  <div style={{ display: 'flex', gap: 2, color: 'var(--gold-500)' }}>
                    {Array.from({ length: item.rating || 5 }).map((_, i) => (
                      <Star key={i} size={15} fill="currentColor" />
                    ))}
                  </div>
                  <Badge variant={item.isPublished ? 'success' : 'neutral'} size="sm">
                    {item.isPublished ? 'Published' : 'Unpublished'}
                  </Badge>
                </div>

                <p style={{ fontSize: '0.92rem', lineHeight: 1.65, flex: 1 }}>
                  &ldquo;{item.feedback}&rdquo;
                </p>

                <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', paddingTop: '0.75rem', borderTop: '1px solid #F2EEE6' }}>
                  {item.photoUrl ? (
                    <img
                      src={item.photoUrl}
                      alt={item.clientName}
                      style={{
                        width: 44,
                        height: 44,
                        borderRadius: '50%',
                        objectFit: 'cover',
                        border: '1.5px solid var(--gold-300)',
                      }}
                    />
                  ) : (
                    <div
                      style={{
                        width: 44,
                        height: 44,
                        borderRadius: '50%',
                        background: 'var(--gold-50)',
                        border: '1px solid var(--border-gold)',
                        color: 'var(--gold-700)',
                        fontFamily: 'var(--font-serif)',
                        fontWeight: 700,
                        fontSize: '1.15rem',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                      }}
                    >
                      {(item.clientName || 'C').charAt(0).toUpperCase()}
                    </div>
                  )}
                  <div>
                    <div style={{ fontWeight: 700, fontSize: '0.92rem' }}>{item.clientName}</div>
                    <div style={{ display: 'inline-flex', alignItems: 'center', gap: 3, fontSize: '0.78rem', color: 'var(--olive-600)' }}>
                      <MapPin size={12} /> {item.location || 'Mumbai'}
                    </div>
                  </div>
                </div>
              </div>

              <div className="admin-item-card__actions">
                <Button
                  variant="ghost"
                  size="sm"
                  icon={item.isPublished ? <EyeOff size={14} /> : <Eye size={14} />}
                  onClick={() => handleTogglePublish(item)}
                >
                  {item.isPublished ? 'Unpublish' : 'Publish'}
                </Button>
                <div style={{ display: 'flex', gap: '0.45rem' }}>
                  <Button
                    variant="outline"
                    size="sm"
                    icon={<Edit2 size={14} />}
                    onClick={() => openEdit(item)}
                  >
                    Edit
                  </Button>
                  <Button
                    variant="danger"
                    size="sm"
                    icon={<Trash2 size={14} />}
                    onClick={() => handleDelete(item.id)}
                  />
                </div>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Add / Edit Testimonial Modal */}
      <Modal
        isOpen={modalOpen}
        onClose={() => setModalOpen(false)}
        title={editingId ? 'Edit Testimonial' : 'Add Client Testimonial'}
        maxWidth="580px"
      >
        <form onSubmit={handleSave} style={{ display: 'flex', flexDirection: 'column', gap: '1.1rem' }}>
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
            <div className="form-group">
              <label className="form-label">Client Name *</label>
              <input
                type="text"
                className="form-input"
                placeholder="Client's name"
                value={form.clientName}
                onChange={(e) => setForm((p) => ({ ...p, clientName: e.target.value }))}
                required
              />
            </div>

            <div className="form-group">
              <label className="form-label">Location</label>
              <input
                type="text"
                className="form-input"
                placeholder="e.g., Bandra West, Mumbai"
                value={form.location}
                onChange={(e) => setForm((p) => ({ ...p, location: e.target.value }))}
              />
            </div>
          </div>

          <div className="form-group">
            <label className="form-label">Rating (1 – 5 Stars)</label>
            <div style={{ display: 'flex', gap: '0.45rem' }}>
              {[1, 2, 3, 4, 5].map((star) => (
                <button
                  key={star}
                  type="button"
                  onClick={() => setForm((p) => ({ ...p, rating: star }))}
                  style={{
                    padding: '0.45rem 0.7rem',
                    borderRadius: 'var(--radius-sm)',
                    border:
                      form.rating >= star
                        ? '1px solid var(--gold-400)'
                        : '1px solid var(--border-light)',
                    background: form.rating >= star ? 'var(--gold-50)' : '#FFFFFF',
                    color: form.rating >= star ? 'var(--gold-600)' : 'var(--text-muted)',
                    display: 'inline-flex',
                    alignItems: 'center',
                    gap: 4,
                    fontWeight: 600,
                    fontSize: '0.84rem',
                  }}
                >
                  <Star size={14} fill={form.rating >= star ? 'currentColor' : 'none'} />
                  {star}
                </button>
              ))}
            </div>
          </div>

          <div className="form-group">
            <label className="form-label">Client Feedback *</label>
            <textarea
              className="form-textarea"
              placeholder="Client's authentic review of their home training experience..."
              value={form.feedback}
              onChange={(e) => setForm((p) => ({ ...p, feedback: e.target.value }))}
              required
            />
          </div>

          <MediaUploader
            label="Client Profile Photo (Optional)"
            accept="image"
            folder="omkar-fitness/testimonials"
            value={form.photoUrl}
            onChange={(url) => setForm((p) => ({ ...p, photoUrl: url }))}
            onUploaded={(res) => setForm((p) => ({ ...p, photoPublicId: res.publicId }))}
          />

          <label style={{ display: 'flex', alignItems: 'center', gap: '0.55rem', cursor: 'pointer' }}>
            <input
              type="checkbox"
              checked={form.isPublished}
              onChange={(e) => setForm((p) => ({ ...p, isPublished: e.target.checked }))}
            />
            <span style={{ fontSize: '0.9rem', fontWeight: 600 }}>Publish on Public Website</span>
          </label>

          <div style={{ display: 'flex', justifyContent: 'flex-end', gap: '0.75rem' }}>
            <Button variant="ghost" onClick={() => setModalOpen(false)}>
              Cancel
            </Button>
            <Button type="submit" variant="primary" loading={saving}>
              {editingId ? 'Save Changes' : 'Add Testimonial'}
            </Button>
          </div>
        </form>
      </Modal>
    </div>
  );
};

export default ManageTestimonials;
