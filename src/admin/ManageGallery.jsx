import React, { useEffect, useState } from 'react';
import { Plus, Edit2, Trash2, Image as ImageIcon, Film, Eye, EyeOff, Play } from 'lucide-react';
import Button from '../components/common/Button';
import Badge from '../components/common/Badge';
import Modal from '../components/common/Modal';
import Loader from '../components/common/Loader';
import MediaUploader from '../components/common/MediaUploader';
import {
  fetchAllGalleryAdmin,
  createGalleryItem,
  updateGalleryItem,
  deleteGalleryItem,
} from '../services/galleryService';
import { formatDuration } from '../utils/formatters';
import { useToast } from '../hooks/useToast';

const EMPTY_FORM = {
  title: '',
  description: '',
  category: 'photo', // 'photo' | 'video'
  mediaUrl: '',
  thumbnailUrl: '',
  publicId: '',
  duration: '',
  isPublished: true,
};

const ManageGallery = () => {
  const toast = useToast();
  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState('all');

  const [modalOpen, setModalOpen] = useState(false);
  const [editingId, setEditingId] = useState(null);
  const [form, setForm] = useState(EMPTY_FORM);
  const [saving, setSaving] = useState(false);

  const loadGallery = async () => {
    setLoading(true);
    try {
      const list = await fetchAllGalleryAdmin();
      setItems(list);
    } catch (err) {
      toast.error(err?.message || 'Failed to load gallery items.');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadGallery();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const openAdd = (category = 'photo') => {
    setEditingId(null);
    setForm({ ...EMPTY_FORM, category });
    setModalOpen(true);
  };

  const openEdit = (item) => {
    setEditingId(item.id);
    setForm({
      title: item.title || '',
      description: item.description || '',
      category: item.category === 'video' ? 'video' : 'photo',
      mediaUrl: item.mediaUrl || '',
      thumbnailUrl: item.thumbnailUrl || '',
      publicId: item.publicId || '',
      duration: item.duration || '',
      isPublished: item.isPublished !== false,
    });
    setModalOpen(true);
  };

  const handleSave = async (e) => {
    e.preventDefault();
    if (!form.title.trim() || !form.mediaUrl.trim()) {
      toast.error('Please add a title and upload or provide a media URL.');
      return;
    }

    setSaving(true);
    try {
      if (editingId) {
        await updateGalleryItem(editingId, form);
        toast.success('Gallery item updated.');
      } else {
        await createGalleryItem(form);
        toast.success('Gallery item added.');
      }
      setModalOpen(false);
      await loadGallery();
    } catch (err) {
      toast.error(err?.message || 'Failed to save gallery item.');
    } finally {
      setSaving(false);
    }
  };

  const handleTogglePublish = async (item) => {
    const next = !item.isPublished;
    try {
      await updateGalleryItem(item.id, { isPublished: next });
      setItems((prev) => prev.map((i) => (i.id === item.id ? { ...i, isPublished: next } : i)));
      toast.success(next ? 'Published to public Gallery.' : 'Hidden from public Gallery.');
    } catch {
      toast.error('Failed to update gallery item.');
    }
  };

  const handleDelete = async (id) => {
    if (!window.confirm('Delete this gallery item permanently?')) return;
    try {
      await deleteGalleryItem(id);
      setItems((prev) => prev.filter((i) => i.id !== id));
      toast.success('Gallery item deleted.');
    } catch {
      toast.error('Failed to delete gallery item.');
    }
  };

  const filtered = items.filter((item) => {
    if (filter === 'all') return true;
    return (item.category === 'video' ? 'video' : 'photo') === filter;
  });

  return (
    <div>
      <div className="admin-page-header">
        <div>
          <h2>Gallery Management</h2>
          <p>Upload training photographs and workout videos via Cloudinary and manage metadata.</p>
        </div>
        <div style={{ display: 'flex', gap: '0.65rem', flexWrap: 'wrap' }}>
          <Button variant="outline" icon={<Film size={15} />} onClick={() => openAdd('video')}>
            Upload Video
          </Button>
          <Button variant="primary" icon={<Plus size={16} />} onClick={() => openAdd('photo')}>
            Upload Photo
          </Button>
        </div>
      </div>

      <div className="admin-toolbar">
        <button
          className={`filter-pill ${filter === 'all' ? 'filter-pill--active' : ''}`}
          onClick={() => setFilter('all')}
        >
          All ({items.length})
        </button>
        <button
          className={`filter-pill ${filter === 'photo' ? 'filter-pill--active' : ''}`}
          onClick={() => setFilter('photo')}
        >
          <ImageIcon size={14} /> Photos ({items.filter((i) => i.category !== 'video').length})
        </button>
        <button
          className={`filter-pill ${filter === 'video' ? 'filter-pill--active' : ''}`}
          onClick={() => setFilter('video')}
        >
          <Film size={14} /> Videos ({items.filter((i) => i.category === 'video').length})
        </button>
      </div>

      {loading ? (
        <Loader message="Loading gallery..." />
      ) : filtered.length === 0 ? (
        <div className="empty-state-card">
          <h3 style={{ marginBottom: '0.55rem' }}>No Gallery Media Yet</h3>
          <p style={{ marginBottom: '1.4rem' }}>
            Upload photos or videos using Cloudinary to dynamically populate the public Gallery
            page.
          </p>
          <div style={{ display: 'flex', justifyContent: 'center', gap: '0.75rem', flexWrap: 'wrap' }}>
            <Button variant="primary" icon={<ImageIcon size={15} />} onClick={() => openAdd('photo')}>
              Upload Photo
            </Button>
            <Button variant="outline" icon={<Film size={15} />} onClick={() => openAdd('video')}>
              Upload Video
            </Button>
          </div>
        </div>
      ) : (
        <div className="admin-card-grid">
          {filtered.map((item) => {
            const isVideo = item.category === 'video';
            return (
              <div key={item.id} className="admin-item-card">
                <div className="admin-item-card__media">
                  {isVideo ? (
                    item.thumbnailUrl ? (
                      <img src={item.thumbnailUrl} alt={item.title} />
                    ) : (
                      <video src={item.mediaUrl} muted preload="metadata" />
                    )
                  ) : (
                    <img src={item.mediaUrl} alt={item.title} />
                  )}

                  <div style={{ position: 'absolute', top: 10, left: 10 }}>
                    <Badge variant={isVideo ? 'gold' : 'olive'} size="sm">
                      {isVideo ? 'Video' : 'Photo'}
                    </Badge>
                  </div>
                  <div style={{ position: 'absolute', top: 10, right: 10 }}>
                    <Badge variant={item.isPublished ? 'success' : 'neutral'} size="sm">
                      {item.isPublished ? 'Live' : 'Hidden'}
                    </Badge>
                  </div>

                  {isVideo && (
                    <div
                      style={{
                        position: 'absolute',
                        bottom: 10,
                        right: 10,
                        padding: '0.22rem 0.6rem',
                        borderRadius: 999,
                        background: 'rgba(255,255,255,0.92)',
                        fontSize: '0.74rem',
                        fontWeight: 700,
                        display: 'inline-flex',
                        alignItems: 'center',
                        gap: 4,
                      }}
                    >
                      <Play size={11} /> {formatDuration(item.duration) || 'Video'}
                    </div>
                  )}
                </div>

                <div className="admin-item-card__body">
                  <h4 style={{ fontSize: '1.25rem' }}>{item.title}</h4>
                  {item.description && (
                    <p style={{ fontSize: '0.86rem', lineHeight: 1.55 }}>{item.description}</p>
                  )}
                </div>

                <div className="admin-item-card__actions">
                  <Button
                    variant="ghost"
                    size="sm"
                    icon={item.isPublished ? <EyeOff size={14} /> : <Eye size={14} />}
                    onClick={() => handleTogglePublish(item)}
                  >
                    {item.isPublished ? 'Hide' : 'Publish'}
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

      {/* Upload / Edit Modal */}
      <Modal
        isOpen={modalOpen}
        onClose={() => setModalOpen(false)}
        title={editingId ? 'Edit Gallery Item' : `Upload Gallery ${form.category === 'video' ? 'Video' : 'Photo'}`}
        maxWidth="620px"
      >
        <form onSubmit={handleSave} style={{ display: 'flex', flexDirection: 'column', gap: '1.1rem' }}>
          <div className="form-group">
            <label className="form-label">Category *</label>
            <select
              className="form-select"
              value={form.category}
              onChange={(e) => setForm((p) => ({ ...p, category: e.target.value }))}
            >
              <option value="photo">Photo</option>
              <option value="video">Video</option>
            </select>
          </div>

          <div className="form-group">
            <label className="form-label">Title *</label>
            <input
              type="text"
              className="form-input"
              placeholder="e.g., Kettlebell Home Strength Session"
              value={form.title}
              onChange={(e) => setForm((p) => ({ ...p, title: e.target.value }))}
              required
            />
          </div>

          <div className="form-group">
            <label className="form-label">Description</label>
            <textarea
              className="form-textarea"
              style={{ minHeight: 85 }}
              placeholder="Brief caption or workout focus..."
              value={form.description}
              onChange={(e) => setForm((p) => ({ ...p, description: e.target.value }))}
            />
          </div>

          <MediaUploader
            label={form.category === 'video' ? 'Video File (Cloudinary) *' : 'Photo File (Cloudinary) *'}
            accept={form.category === 'video' ? 'video' : 'image'}
            folder={`omkar-fitness/gallery/${form.category === 'video' ? 'videos' : 'photos'}`}
            value={form.mediaUrl}
            onChange={(url) => setForm((p) => ({ ...p, mediaUrl: url }))}
            onUploaded={(res) => {
              setForm((p) => ({
                ...p,
                publicId: res.publicId || p.publicId,
                thumbnailUrl: res.thumbnailUrl || p.thumbnailUrl,
                duration: res.duration ? formatDuration(res.duration) : p.duration,
              }));
            }}
          />

          {form.category === 'video' && (
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
              <div className="form-group">
                <label className="form-label">Video Duration (MM:SS)</label>
                <input
                  type="text"
                  className="form-input"
                  placeholder="e.g., 0:45"
                  value={form.duration}
                  onChange={(e) => setForm((p) => ({ ...p, duration: e.target.value }))}
                />
              </div>
              <div className="form-group">
                <label className="form-label">Custom Poster Thumbnail URL</label>
                <input
                  type="url"
                  className="form-input"
                  placeholder="Auto-generated on Cloudinary upload"
                  value={form.thumbnailUrl}
                  onChange={(e) => setForm((p) => ({ ...p, thumbnailUrl: e.target.value }))}
                />
              </div>
            </div>
          )}

          <label style={{ display: 'flex', alignItems: 'center', gap: '0.55rem', cursor: 'pointer' }}>
            <input
              type="checkbox"
              checked={form.isPublished}
              onChange={(e) => setForm((p) => ({ ...p, isPublished: e.target.checked }))}
            />
            <span style={{ fontSize: '0.9rem', fontWeight: 600 }}>Published on Public Gallery</span>
          </label>

          <div style={{ display: 'flex', justifyContent: 'flex-end', gap: '0.75rem' }}>
            <Button variant="ghost" onClick={() => setModalOpen(false)}>
              Cancel
            </Button>
            <Button type="submit" variant="primary" loading={saving}>
              {editingId ? 'Save Changes' : 'Add to Gallery'}
            </Button>
          </div>
        </form>
      </Modal>
    </div>
  );
};

export default ManageGallery;
