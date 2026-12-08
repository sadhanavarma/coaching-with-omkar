import React, { useRef, useState } from 'react';
import { Upload, Image as ImageIcon, Film, CheckCircle2, AlertCircle, X } from 'lucide-react';
import {
  uploadImageToCloudinary,
  uploadVideoToCloudinary,
  isCloudinaryConfigured,
} from '../../services/cloudinaryService';

/**
 * Reusable Cloudinary Media Uploader for Admin Forms
 * Supports direct Cloudinary uploads (images or videos) with live progress + manual URL entry.
 */
const MediaUploader = ({
  label = 'Upload Media',
  accept = 'image', // 'image' | 'video'
  folder = 'omkar-fitness',
  value = '',
  onChange,
  onUploaded,
  helperText = '',
}) => {
  const inputRef = useRef(null);
  const [uploading, setUploading] = useState(false);
  const [progress, setProgress] = useState(0);
  const [error, setError] = useState('');

  const isVideo = accept === 'video';

  const handleFileChange = async (event) => {
    const file = event.target.files?.[0];
    if (!file) return;

    setError('');
    setUploading(true);
    setProgress(5);

    try {
      const result = isVideo
        ? await uploadVideoToCloudinary(file, folder, setProgress)
        : await uploadImageToCloudinary(file, folder, setProgress);

      if (onChange) onChange(result.url);
      if (onUploaded) onUploaded(result);
    } catch (err) {
      setError(err?.message || 'Upload failed. Please try again.');
    } finally {
      setUploading(false);
      setProgress(0);
      if (inputRef.current) inputRef.current.value = '';
    }
  };

  return (
    <div className="form-group">
      <label className="form-label">{label}</label>

      {!isCloudinaryConfigured && (
        <div className="alert-banner alert-banner--warning" style={{ padding: '0.65rem 0.9rem', fontSize: '0.8rem' }}>
          <AlertCircle size={16} style={{ flexShrink: 0, marginTop: '2px' }} />
          <span>
            Cloudinary env variables are not configured yet. Configure{' '}
            <code>VITE_CLOUDINARY_CLOUD_NAME</code> &amp; <code>VITE_CLOUDINARY_UPLOAD_PRESET</code>{' '}
            to upload files directly, or paste a hosted media URL below.
          </span>
        </div>
      )}

      <div
        className="upload-box"
        onClick={() => !uploading && inputRef.current?.click()}
        role="button"
        tabIndex={0}
        onKeyDown={(e) => {
          if (e.key === 'Enter' || e.key === ' ') {
            e.preventDefault();
            if (!uploading) inputRef.current?.click();
          }
        }}
      >
        <input
          ref={inputRef}
          type="file"
          accept={isVideo ? 'video/mp4,video/webm,video/quicktime' : 'image/jpeg,image/png,image/webp,image/avif'}
          style={{ display: 'none' }}
          onChange={handleFileChange}
        />

        <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '0.45rem' }}>
          <div
            style={{
              width: 44,
              height: 44,
              borderRadius: '50%',
              background: '#FFFFFF',
              border: '1px solid var(--border-gold)',
              color: 'var(--gold-600)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
            }}
          >
            {uploading ? (
              <Upload size={20} />
            ) : isVideo ? (
              <Film size={20} />
            ) : (
              <ImageIcon size={20} />
            )}
          </div>
          <div style={{ fontSize: '0.88rem', fontWeight: 600, color: 'var(--text-primary)' }}>
            {uploading
              ? `Uploading to Cloudinary... ${progress}%`
              : `Click to upload ${isVideo ? 'Video (MP4/WEBM)' : 'Image (JPG/PNG/WEBP)'}`}
          </div>
          <div style={{ fontSize: '0.76rem', color: 'var(--text-muted)' }}>
            {helperText ||
              (isVideo
                ? 'Stored securely on Cloudinary • Max 100MB'
                : 'Stored securely on Cloudinary • Max 10MB')}
          </div>
        </div>

        {uploading && (
          <div
            style={{
              marginTop: '0.8rem',
              height: 6,
              borderRadius: 99,
              background: '#EFE8D5',
              overflow: 'hidden',
            }}
          >
            <div
              style={{
                width: `${progress}%`,
                height: '100%',
                background: 'var(--gradient-gold)',
                transition: 'width 0.2s ease',
              }}
            />
          </div>
        )}
      </div>

      {/* Direct URL input for flexibility */}
      <div style={{ display: 'flex', gap: '0.5rem', alignItems: 'center' }}>
        <input
          type="url"
          className="form-input"
          placeholder={`Or paste ${isVideo ? 'video' : 'image'} URL (https://...)`}
          value={value}
          onChange={(e) => onChange && onChange(e.target.value)}
          style={{ fontSize: '0.84rem', padding: '0.62rem 0.85rem' }}
        />
        {value && (
          <button
            type="button"
            onClick={() => onChange && onChange('')}
            title="Clear URL"
            style={{
              padding: '0.55rem',
              borderRadius: 'var(--radius-sm)',
              border: '1px solid var(--border-light)',
              background: 'var(--bg-secondary)',
              color: 'var(--text-muted)',
            }}
          >
            <X size={16} />
          </button>
        )}
      </div>

      {error && <span className="form-error">{error}</span>}

      {/* Media Preview */}
      {value && (
        <div
          style={{
            marginTop: '0.35rem',
            borderRadius: 'var(--radius-sm)',
            overflow: 'hidden',
            border: '1px solid var(--border-light)',
            background: 'var(--bg-secondary)',
            position: 'relative',
          }}
        >
          {isVideo ? (
            <video
              src={value}
              controls
              muted
              style={{ width: '100%', maxHeight: 200, objectFit: 'cover' }}
            />
          ) : (
            <img
              src={value}
              alt="Preview"
              style={{ width: '100%', maxHeight: 190, objectFit: 'cover' }}
            />
          )}
          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: '0.35rem',
              padding: '0.4rem 0.75rem',
              fontSize: '0.75rem',
              color: 'var(--olive-600)',
              background: '#FFFFFF',
              borderTop: '1px solid var(--border-light)',
            }}
          >
            <CheckCircle2 size={14} />
            <span>Media ready</span>
          </div>
        </div>
      )}
    </div>
  );
};

export default MediaUploader;
