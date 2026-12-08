import React, { useEffect, useState } from 'react';
import { Plus, Edit2, Trash2, Trophy, TrendingUp, Eye, EyeOff } from 'lucide-react';
import Button from '../components/common/Button';
import Badge from '../components/common/Badge';
import Modal from '../components/common/Modal';
import Loader from '../components/common/Loader';
import MediaUploader from '../components/common/MediaUploader';
import {
  fetchAllResultsAdmin,
  createResult,
  updateResult,
  deleteResult,
} from '../services/resultsService';
import { useToast } from '../hooks/useToast';

const EMPTY_FORM = {
  type: 'transformation', // 'transformation' | 'achievement'
  clientName: '',
  title: '',
  duration: '',
  medalOrAward: '',
  description: '',
  beforeImageUrl: '',
  beforePublicId: '',
  afterImageUrl: '',
  afterPublicId: '',
  achievementImageUrl: '',
  achievementPublicId: '',
  isPublished: true,
};

const ManageResults = () => {
  const toast = useToast();
  const [results, setResults] = useState([]);
  const [loading, setLoading] = useState(true);
  const [filterType, setFilterType] = useState('all');

  const [modalOpen, setModalOpen] = useState(false);
  const [editingId, setEditingId] = useState(null);
  const [form, setForm] = useState(EMPTY_FORM);
  const [saving, setSaving] = useState(false);

  const loadResults = async () => {
    setLoading(true);
    try {
      const list = await fetchAllResultsAdmin();
      setResults(list);
    } catch (err) {
      toast.error(err?.message || 'Unable to load results.');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadResults();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const openAdd = (defaultType = 'transformation') => {
    setEditingId(null);
    setForm({ ...EMPTY_FORM, type: defaultType });
    setModalOpen(true);
  };

  const openEdit = (item) => {
    setEditingId(item.id);
    setForm({
      type: item.type === 'achievement' ? 'achievement' : 'transformation',
      clientName: item.clientName || '',
      title: item.title || '',
      duration: item.duration || '',
      medalOrAward: item.medalOrAward || '',
      description: item.description || '',
      beforeImageUrl: item.beforeImageUrl || '',
      beforePublicId: item.beforePublicId || '',
      afterImageUrl: item.afterImageUrl || '',
      afterPublicId: item.afterPublicId || '',
      achievementImageUrl: item.achievementImageUrl || '',
      achievementPublicId: item.achievementPublicId || '',
      isPublished: item.isPublished !== false,
    });
    setModalOpen(true);
  };

  const handleSave = async (e) => {
    e.preventDefault();
    if (!form.clientName.trim() || !form.description.trim()) {
      toast.error('Please enter client/athlete name and transformation description.');
      return;
    }

    setSaving(true);
    try {
      if (editingId) {
        await updateResult(editingId, form);
        toast.success('Result updated.');
      } else {
        await createResult(form);
        toast.success('New result added.');
      }
      setModalOpen(false);
      await loadResults();
    } catch (err) {
      toast.error(err?.message || 'Failed to save result.');
    } finally {
      setSaving(false);
    }
  };

  const handleTogglePublish = async (item) => {
    const nextPub = !item.isPublished;
    try {
      await updateResult(item.id, { isPublished: nextPub });
      setResults((prev) =>
        prev.map((r) => (r.id === item.id ? { ...r, isPublished: nextPub } : r))
      );
      toast.success(nextPub ? 'Published to Results page.' : 'Moved to draft.');
    } catch {
      toast.error('Failed to update publish state.');
    }
  };

  const handleDelete = async (id) => {
    if (!window.confirm('Delete this result permanently?')) return;
    try {
      await deleteResult(id);
      setResults((prev) => prev.filter((r) => r.id !== id));
      toast.success('Result deleted.');
    } catch {
      toast.error('Failed to delete result.');
    }
  };

  const filtered = results.filter((item) => {
    if (filterType === 'all') return true;
    return (item.type === 'achievement' ? 'achievement' : 'transformation') === filterType;
  });

  return (
    <div>
      <div className="admin-page-header">
        <div>
          <h2>Results Management</h2>
          <p>
            Upload real client before/after transformations and athlete sports achievements via
            Cloudinary.
          </p>
        </div>
        <div style={{ display: 'flex', gap: '0.65rem', flexWrap: 'wrap' }}>
          <Button
            variant="outline"
            icon={<Trophy size={15} />}
            onClick={() => openAdd('achievement')}
          >
            Add Achievement
          </Button>
          <Button
            variant="primary"
            icon={<Plus size={16} />}
            onClick={() => openAdd('transformation')}
          >
            Add Transformation
          </Button>
        </div>
      </div>

      {/* Filter Bar */}
      <div className="admin-toolbar">
        <button
          className={`filter-pill ${filterType === 'all' ? 'filter-pill--active' : ''}`}
          onClick={() => setFilterType('all')}
        >
          All ({results.length})
        </button>
        <button
          className={`filter-pill ${filterType === 'transformation' ? 'filter-pill--active' : ''}`}
          onClick={() => setFilterType('transformation')}
        >
          <TrendingUp size={14} /> Transformations
        </button>
        <button
          className={`filter-pill ${filterType === 'achievement' ? 'filter-pill--active' : ''}`}
          onClick={() => setFilterType('achievement')}
        >
          <Trophy size={14} /> Athlete Achievements
        </button>
      </div>

      {loading ? (
        <Loader message="Loading results..." />
      ) : filtered.length === 0 ? (
        <div className="empty-state-card">
          <h3 style={{ marginBottom: '0.55rem' }}>No Results Uploaded Yet</h3>
          <p style={{ marginBottom: '1.4rem' }}>
            Add verified client transformations (with Before &amp; After photos) or athlete medals
            and sports achievements to showcase them on the public Results page.
          </p>
          <Button
            variant="primary"
            icon={<Plus size={16} />}
            onClick={() => openAdd('transformation')}
          >
            Add First Result
          </Button>
        </div>
      ) : (
        <div className="admin-card-grid">
          {filtered.map((item) => {
            const isAchievement = item.type === 'achievement';
            return (
              <div key={item.id} className="admin-item-card">
                <div className="admin-item-card__media">
                  {isAchievement ? (
                    item.achievementImageUrl ? (
                      <img src={item.achievementImageUrl} alt={item.title || item.clientName} />
                    ) : (
                      <div style={{ height: '100%', display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'var(--text-muted)' }}>
                        No Photo
                      </div>
                    )
                  ) : (
                    <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', height: '100%', gap: 2 }}>
                      <img
                        src={item.beforeImageUrl || '/images/hero-poster.jpg'}
                        alt="Before"
                        style={{ height: '100%', objectFit: 'cover' }}
                      />
                      <img
                        src={item.afterImageUrl || '/images/hero-poster.jpg'}
                        alt="After"
                        style={{ height: '100%', objectFit: 'cover' }}
                      />
                    </div>
                  )}
                  <div style={{ position: 'absolute', top: 10, left: 10 }}>
                    <Badge variant={isAchievement ? 'gold' : 'olive'} size="sm">
                      {isAchievement ? 'Achievement' : 'Transformation'}
                    </Badge>
                  </div>
                  <div style={{ position: 'absolute', top: 10, right: 10 }}>
                    <Badge variant={item.isPublished ? 'success' : 'neutral'} size="sm">
                      {item.isPublished ? 'Published' : 'Draft'}
                    </Badge>
                  </div>
                </div>

                <div className="admin-item-card__body">
                  <h4 style={{ fontSize: '1.3rem' }}>{item.clientName}</h4>
                  {(item.medalOrAward || item.duration) && (
                    <div style={{ fontSize: '0.8rem', fontWeight: 600, color: 'var(--gold-700)' }}>
                      {item.medalOrAward || item.duration}
                    </div>
                  )}
                  <p style={{ fontSize: '0.88rem', lineHeight: 1.58 }}>{item.description}</p>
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
            );
          })}
        </div>
      )}

      {/* Add / Edit Modal */}
      <Modal
        isOpen={modalOpen}
        onClose={() => setModalOpen(false)}
        title={editingId ? 'Edit Result' : 'Add Result'}
        maxWidth="660px"
      >
        <form onSubmit={handleSave} style={{ display: 'flex', flexDirection: 'column', gap: '1.1rem' }}>
          <div className="form-group">
            <label className="form-label">Result Category</label>
            <select
              className="form-select"
              value={form.type}
              onChange={(e) => setForm((p) => ({ ...p, type: e.target.value }))}
            >
              <option value="transformation">Client Transformation (Before &amp; After)</option>
              <option value="achievement">Athlete Achievement / Sports Medal</option>
            </select>
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
            <div className="form-group">
              <label className="form-label">Client / Athlete Display Name *</label>
              <input
                type="text"
                className="form-input"
                placeholder="Approved display name"
                value={form.clientName}
                onChange={(e) => setForm((p) => ({ ...p, clientName: e.target.value }))}
                required
              />
            </div>

            {form.type === 'transformation' ? (
              <div className="form-group">
                <label className="form-label">Duration / Timeline</label>
                <input
                  type="text"
                  className="form-input"
                  placeholder="e.g., 16 Weeks"
                  value={form.duration}
                  onChange={(e) => setForm((p) => ({ ...p, duration: e.target.value }))}
                />
              </div>
            ) : (
              <div className="form-group">
                <label className="form-label">Medal / Award Title</label>
                <input
                  type="text"
                  className="form-input"
                  placeholder="e.g., Gold Medal • District Athletics"
                  value={form.medalOrAward}
                  onChange={(e) => setForm((p) => ({ ...p, medalOrAward: e.target.value }))}
                />
              </div>
            )}
          </div>

          <div className="form-group">
            <label className="form-label">Headline / Progress Title (Optional)</label>
            <input
              type="text"
              className="form-input"
              placeholder="e.g., Fat Loss & Strength Recomposition"
              value={form.title}
              onChange={(e) => setForm((p) => ({ ...p, title: e.target.value }))}
            />
          </div>

          <div className="form-group">
            <label className="form-label">Transformation / Achievement Description *</label>
            <textarea
              className="form-textarea"
              placeholder="Describe verified training progress, milestones, and approach..."
              value={form.description}
              onChange={(e) => setForm((p) => ({ ...p, description: e.target.value }))}
              required
            />
          </div>

          {form.type === 'transformation' ? (
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))', gap: '1rem' }}>
              <MediaUploader
                label="Before Photo"
                accept="image"
                folder="omkar-fitness/results"
                value={form.beforeImageUrl}
                onChange={(url) => setForm((p) => ({ ...p, beforeImageUrl: url }))}
                onUploaded={(res) => setForm((p) => ({ ...p, beforePublicId: res.publicId }))}
              />
              <MediaUploader
                label="After Photo"
                accept="image"
                folder="omkar-fitness/results"
                value={form.afterImageUrl}
                onChange={(url) => setForm((p) => ({ ...p, afterImageUrl: url }))}
                onUploaded={(res) => setForm((p) => ({ ...p, afterPublicId: res.publicId }))}
              />
            </div>
          ) : (
            <MediaUploader
              label="Achievement / Medal Photo"
              accept="image"
              folder="omkar-fitness/achievements"
              value={form.achievementImageUrl}
              onChange={(url) => setForm((p) => ({ ...p, achievementImageUrl: url }))}
              onUploaded={(res) => setForm((p) => ({ ...p, achievementPublicId: res.publicId }))}
            />
          )}

          <label style={{ display: 'flex', alignItems: 'center', gap: '0.55rem', cursor: 'pointer' }}>
            <input
              type="checkbox"
              checked={form.isPublished}
              onChange={(e) => setForm((p) => ({ ...p, isPublished: e.target.checked }))}
            />
            <span style={{ fontSize: '0.9rem', fontWeight: 600 }}>Publish immediately on Results page</span>
          </label>

          <div style={{ display: 'flex', justifyContent: 'flex-end', gap: '0.75rem' }}>
            <Button variant="ghost" onClick={() => setModalOpen(false)}>
              Cancel
            </Button>
            <Button type="submit" variant="primary" loading={saving}>
              {editingId ? 'Update Result' : 'Save Result'}
            </Button>
          </div>
        </form>
      </Modal>
    </div>
  );
};

export default ManageResults;
