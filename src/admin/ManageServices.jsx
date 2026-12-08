import React, { useEffect, useState } from 'react';
import { Plus, Edit2, Trash2, Sparkles, Power } from 'lucide-react';
import Button from '../components/common/Button';
import Badge from '../components/common/Badge';
import Modal from '../components/common/Modal';
import Loader from '../components/common/Loader';
import MediaUploader from '../components/common/MediaUploader';
import {
  fetchAllServicesAdmin,
  createService,
  updateService,
  deleteService,
  seedDefaultServices,
} from '../services/servicesService';
import { useToast } from '../hooks/useToast';

const EMPTY_FORM = {
  title: '',
  shortDescription: '',
  fullDescription: '',
  imageUrl: '',
  imagePublicId: '',
  highlightsText: '',
  order: 1,
  isActive: true,
};

const ManageServices = () => {
  const toast = useToast();
  const [services, setServices] = useState([]);
  const [loading, setLoading] = useState(true);
  const [seeding, setSeeding] = useState(false);

  const [modalOpen, setModalOpen] = useState(false);
  const [editingId, setEditingId] = useState(null);
  const [form, setForm] = useState(EMPTY_FORM);
  const [saving, setSaving] = useState(false);

  const loadServices = async () => {
    setLoading(true);
    try {
      const list = await fetchAllServicesAdmin();
      setServices(list);
    } catch (err) {
      toast.error(err?.message || 'Unable to load services.');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadServices();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const handleSeedDefaults = async () => {
    setSeeding(true);
    try {
      await seedDefaultServices();
      toast.success('8 core COACHING WITH OMKAR services imported to Firestore!');
      await loadServices();
    } catch (err) {
      toast.error(err?.message || 'Failed to import default services.');
    } finally {
      setSeeding(false);
    }
  };

  const openAddModal = () => {
    setEditingId(null);
    setForm({ ...EMPTY_FORM, order: services.length + 1 });
    setModalOpen(true);
  };

  const openEditModal = (service) => {
    setEditingId(service.id);
    setForm({
      title: service.title || '',
      shortDescription: service.shortDescription || '',
      fullDescription: service.fullDescription || '',
      imageUrl: service.imageUrl || '',
      imagePublicId: service.imagePublicId || '',
      highlightsText: Array.isArray(service.highlights) ? service.highlights.join('\n') : '',
      order: service.order ?? 1,
      isActive: service.isActive !== false,
    });
    setModalOpen(true);
  };

  const handleSave = async (e) => {
    e.preventDefault();
    if (!form.title.trim() || !form.shortDescription.trim()) {
      toast.error('Please enter a service title and short description.');
      return;
    }

    const payload = {
      title: form.title.trim(),
      shortDescription: form.shortDescription.trim(),
      fullDescription: (form.fullDescription || form.shortDescription).trim(),
      imageUrl: form.imageUrl.trim(),
      imagePublicId: form.imagePublicId || '',
      highlights: form.highlightsText
        .split('\n')
        .map((line) => line.trim())
        .filter(Boolean),
      order: Number(form.order) || 1,
      isActive: Boolean(form.isActive),
    };

    setSaving(true);
    try {
      if (editingId) {
        await updateService(editingId, payload);
        toast.success('Service updated successfully.');
      } else {
        await createService(payload);
        toast.success('New service added successfully.');
      }
      setModalOpen(false);
      await loadServices();
    } catch (err) {
      toast.error(err?.message || 'Failed to save service.');
    } finally {
      setSaving(false);
    }
  };

  const handleToggleActive = async (service) => {
    const nextState = !service.isActive;
    try {
      await updateService(service.id, { isActive: nextState });
      setServices((prev) =>
        prev.map((s) => (s.id === service.id ? { ...s, isActive: nextState } : s))
      );
      toast.success(nextState ? 'Service enabled on website.' : 'Service hidden from website.');
    } catch {
      toast.error('Failed to update service visibility.');
    }
  };

  const handleDelete = async (id) => {
    if (!window.confirm('Delete this service permanently?')) return;
    try {
      await deleteService(id);
      setServices((prev) => prev.filter((s) => s.id !== id));
      toast.success('Service deleted.');
    } catch {
      toast.error('Failed to delete service.');
    }
  };

  return (
    <div>
      <div className="admin-page-header">
        <div>
          <h2>Services Management</h2>
          <p>Add, edit, upload photography, and enable or disable your training services.</p>
        </div>
        <div style={{ display: 'flex', gap: '0.75rem', flexWrap: 'wrap' }}>
          <Button
            variant="outline"
            icon={<Sparkles size={15} />}
            loading={seeding}
            onClick={handleSeedDefaults}
          >
            {services.length === 0 ? 'Import Default 8 Services' : 'Sync Default 8 Services'}
          </Button>
          <Button variant="primary" icon={<Plus size={16} />} onClick={openAddModal}>
            Add Service
          </Button>
        </div>
      </div>

      {loading ? (
        <Loader message="Loading services..." />
      ) : services.length === 0 ? (
        <div className="empty-state-card">
          <h3 style={{ marginBottom: '0.6rem' }}>No Custom Services in Firestore Yet</h3>
          <p style={{ marginBottom: '1.5rem' }}>
            The public website currently displays the 8 built-in core services. Import them into
            Firestore in one click to edit descriptions, swap images via Cloudinary, or toggle
            visibility.
          </p>
          <Button
            variant="primary"
            icon={<Sparkles size={16} />}
            loading={seeding}
            onClick={handleSeedDefaults}
          >
            Import Default 8 Services to Firestore
          </Button>
        </div>
      ) : (
        <div className="admin-card-grid">
          {services.map((service) => (
            <div key={service.id} className="admin-item-card">
              <div className="admin-item-card__media">
                <img
                  src={service.imageUrl || '/images/service-strength.jpg'}
                  alt={service.title}
                />
                <div style={{ position: 'absolute', top: 10, right: 10 }}>
                  <Badge variant={service.isActive ? 'olive' : 'neutral'} size="sm">
                    {service.isActive ? 'Enabled' : 'Disabled'}
                  </Badge>
                </div>
              </div>

              <div className="admin-item-card__body">
                <h4 style={{ fontSize: '1.35rem' }}>{service.title}</h4>
                <p style={{ fontSize: '0.88rem', lineHeight: 1.6 }}>{service.shortDescription}</p>
              </div>

              <div className="admin-item-card__actions">
                <Button
                  variant="ghost"
                  size="sm"
                  icon={<Power size={14} />}
                  onClick={() => handleToggleActive(service)}
                >
                  {service.isActive ? 'Disable' : 'Enable'}
                </Button>
                <div style={{ display: 'flex', gap: '0.45rem' }}>
                  <Button
                    variant="outline"
                    size="sm"
                    icon={<Edit2 size={14} />}
                    onClick={() => openEditModal(service)}
                  >
                    Edit
                  </Button>
                  <Button
                    variant="danger"
                    size="sm"
                    icon={<Trash2 size={14} />}
                    onClick={() => handleDelete(service.id)}
                  />
                </div>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Add / Edit Service Modal */}
      <Modal
        isOpen={modalOpen}
        onClose={() => setModalOpen(false)}
        title={editingId ? 'Edit Service' : 'Add New Service'}
        maxWidth="620px"
      >
        <form onSubmit={handleSave} style={{ display: 'flex', flexDirection: 'column', gap: '1.1rem' }}>
          <div className="form-group">
            <label className="form-label">Service Title *</label>
            <input
              type="text"
              className="form-input"
              placeholder="e.g., Strength Training"
              value={form.title}
              onChange={(e) => setForm((p) => ({ ...p, title: e.target.value }))}
              required
            />
          </div>

          <div className="form-group">
            <label className="form-label">Short Description *</label>
            <textarea
              className="form-textarea"
              style={{ minHeight: 85 }}
              placeholder="Concise summary shown on service cards..."
              value={form.shortDescription}
              onChange={(e) => setForm((p) => ({ ...p, shortDescription: e.target.value }))}
              required
            />
          </div>

          <div className="form-group">
            <label className="form-label">Detailed Description (Modal)</label>
            <textarea
              className="form-textarea"
              placeholder="Expanded coaching explanation shown when visitors click Learn More..."
              value={form.fullDescription}
              onChange={(e) => setForm((p) => ({ ...p, fullDescription: e.target.value }))}
            />
          </div>

          <div className="form-group">
            <label className="form-label">Key Highlights (one per line)</label>
            <textarea
              className="form-textarea"
              style={{ minHeight: 85 }}
              placeholder={'Customized progressive plan\nPosture & form guidance\nHome equipment friendly'}
              value={form.highlightsText}
              onChange={(e) => setForm((p) => ({ ...p, highlightsText: e.target.value }))}
            />
          </div>

          <MediaUploader
            label="Service Image"
            accept="image"
            folder="omkar-fitness/services"
            value={form.imageUrl}
            onChange={(url) => setForm((p) => ({ ...p, imageUrl: url }))}
            onUploaded={(res) => setForm((p) => ({ ...p, imagePublicId: res.publicId }))}
          />

          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem', alignItems: 'center' }}>
            <div className="form-group">
              <label className="form-label">Display Order</label>
              <input
                type="number"
                className="form-input"
                min={1}
                value={form.order}
                onChange={(e) => setForm((p) => ({ ...p, order: e.target.value }))}
              />
            </div>

            <label style={{ display: 'flex', alignItems: 'center', gap: '0.55rem', cursor: 'pointer', marginTop: '1.2rem' }}>
              <input
                type="checkbox"
                checked={form.isActive}
                onChange={(e) => setForm((p) => ({ ...p, isActive: e.target.checked }))}
              />
              <span style={{ fontSize: '0.9rem', fontWeight: 600 }}>Enabled on Public Website</span>
            </label>
          </div>

          <div style={{ display: 'flex', justifyContent: 'flex-end', gap: '0.75rem', marginTop: '0.5rem' }}>
            <Button variant="ghost" onClick={() => setModalOpen(false)}>
              Cancel
            </Button>
            <Button type="submit" variant="primary" loading={saving}>
              {editingId ? 'Save Changes' : 'Create Service'}
            </Button>
          </div>
        </form>
      </Modal>
    </div>
  );
};

export default ManageServices;
