import React, { useEffect } from 'react';
import { X, Film, Image as ImageIcon, Clock } from 'lucide-react';
import { formatDuration } from '../../utils/formatters';

/**
 * Full-screen Image Viewer & Video Modal Player for OMKAR FITNESS Gallery
 */
const MediaLightbox = ({ item, onClose }) => {
  useEffect(() => {
    if (!item) return undefined;
    const onKeyDown = (e) => {
      if (e.key === 'Escape') onClose();
    };
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [item, onClose]);

  if (!item) return null;

  const isVideo = item.category === 'video';

  return (
    <div className="media-lightbox" onClick={onClose} role="dialog" aria-modal="true">
      <div className="media-lightbox__dialog" onClick={(e) => e.stopPropagation()}>
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            padding: '1rem 1.4rem',
            borderBottom: '1px solid var(--border-light)',
            background: 'linear-gradient(180deg, #FFFFFF 0%, #FAF8F3 100%)',
          }}
        >
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.6rem' }}>
            <span className="olive-tag" style={{ padding: '0.28rem 0.72rem' }}>
              {isVideo ? <Film size={13} /> : <ImageIcon size={13} />}
              {isVideo ? 'Video' : 'Photo'}
            </span>
            {isVideo && item.duration && (
              <span
                style={{
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: '0.3rem',
                  fontSize: '0.8rem',
                  color: 'var(--text-muted)',
                  fontWeight: 600,
                }}
              >
                <Clock size={13} />
                {formatDuration(item.duration)}
              </span>
            )}
          </div>

          <button
            onClick={onClose}
            aria-label="Close viewer"
            style={{
              width: 36,
              height: 36,
              borderRadius: '50%',
              background: 'var(--bg-secondary)',
              border: '1px solid var(--border-light)',
              color: 'var(--text-primary)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
            }}
          >
            <X size={18} />
          </button>
        </div>

        <div
          style={{
            background: '#FAF8F4',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            maxHeight: '68vh',
            overflow: 'hidden',
          }}
        >
          {isVideo ? (
            <video
              src={item.mediaUrl}
              poster={item.thumbnailUrl || undefined}
              controls
              autoPlay
              playsInline
              style={{ width: '100%', maxHeight: '68vh', objectFit: 'contain' }}
            />
          ) : (
            <img
              src={item.mediaUrl}
              alt={item.title || 'Gallery photo'}
              style={{ width: '100%', maxHeight: '68vh', objectFit: 'contain' }}
            />
          )}
        </div>

        {(item.title || item.description) && (
          <div style={{ padding: '1.25rem 1.5rem', background: '#FFFFFF' }}>
            {item.title && (
              <h3 style={{ fontSize: '1.45rem', marginBottom: '0.35rem' }}>{item.title}</h3>
            )}
            {item.description && (
              <p style={{ fontSize: '0.94rem', lineHeight: 1.65 }}>{item.description}</p>
            )}
          </div>
        )}
      </div>
    </div>
  );
};

export default MediaLightbox;
