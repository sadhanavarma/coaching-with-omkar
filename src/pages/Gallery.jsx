import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { Images, Image as ImageIcon, Film, Play, Maximize2 } from 'lucide-react';
import Loader from '../components/common/Loader';
import MediaLightbox from '../components/gallery/MediaLightbox';
import { fetchPublicGallery } from '../services/galleryService';
import { formatDuration } from '../utils/formatters';
import '../styles/public.css';

const Gallery = () => {
  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState('all'); // 'all' | 'photo' | 'video'
  const [selectedItem, setSelectedItem] = useState(null);

  useEffect(() => {
    let active = true;
    const load = async () => {
      setLoading(true);
      const data = await fetchPublicGallery();
      if (active) {
        setItems(data);
        setLoading(false);
      }
    };
    load();
    return () => {
      active = false;
    };
  }, []);

  const photoCount = items.filter((i) => i.category !== 'video').length;
  const videoCount = items.filter((i) => i.category === 'video').length;

  const filteredItems = items.filter((item) => {
    if (filter === 'all') return true;
    if (filter === 'video') return item.category === 'video';
    return item.category !== 'video';
  });

  return (
    <div>
      {/* Page Hero */}
      <section className="page-hero">
        <div className="container page-hero__inner">
          <span className="gold-tag">Visual Showcase</span>
          <h1 className="page-hero__title">Training Gallery</h1>
          <p className="page-hero__desc">
            Explore real training photographs and workout video highlights managed dynamically by
            COACHING WITH OMKAR.
          </p>
        </div>
      </section>

      <section className="section-padding">
        <div className="container">
          {/* Category Filters */}
          <div className="filter-pills" role="tablist" aria-label="Gallery media filter">
            <button
              role="tab"
              aria-selected={filter === 'all'}
              className={`filter-pill ${filter === 'all' ? 'filter-pill--active' : ''}`}
              onClick={() => setFilter('all')}
            >
              <Images size={15} />
              All ({items.length})
            </button>
            <button
              role="tab"
              aria-selected={filter === 'photo'}
              className={`filter-pill ${filter === 'photo' ? 'filter-pill--active' : ''}`}
              onClick={() => setFilter('photo')}
            >
              <ImageIcon size={15} />
              Photos ({photoCount})
            </button>
            <button
              role="tab"
              aria-selected={filter === 'video'}
              className={`filter-pill ${filter === 'video' ? 'filter-pill--active' : ''}`}
              onClick={() => setFilter('video')}
            >
              <Film size={15} />
              Videos ({videoCount})
            </button>
          </div>

          {loading ? (
            <Loader message="Loading gallery from Firebase..." />
          ) : filteredItems.length === 0 ? (
            <div className="empty-state-card">
              <div className="empty-state-card__icon">
                {filter === 'video' ? <Film size={28} /> : <Images size={28} />}
              </div>
              <h2 style={{ fontSize: '1.75rem', marginBottom: '0.6rem' }}>
                No {filter === 'all' ? 'Gallery Media' : filter === 'video' ? 'Videos' : 'Photos'}{' '}
                Uploaded Yet
              </h2>
              <p style={{ fontSize: '0.95rem', lineHeight: 1.7 }}>
                Photographs and videos uploaded in the Admin Dashboard under Gallery Management will
                appear here automatically with full-screen preview and video playback.
              </p>
            </div>
          ) : (
            <div className="gallery-grid">
              {filteredItems.map((item, idx) => {
                const isVideo = item.category === 'video';
                return (
                  <motion.article
                    key={item.id}
                    className="gallery-card"
                    initial={{ opacity: 0, y: 18 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.35, delay: idx * 0.04 }}
                    onClick={() => setSelectedItem(item)}
                    role="button"
                    tabIndex={0}
                    onKeyDown={(e) => {
                      if (e.key === 'Enter' || e.key === ' ') {
                        e.preventDefault();
                        setSelectedItem(item);
                      }
                    }}
                  >
                    <div className="gallery-card__thumb">
                      {isVideo ? (
                        item.thumbnailUrl ? (
                          <img src={item.thumbnailUrl} alt={item.title} loading="lazy" />
                        ) : (
                          <video src={item.mediaUrl} muted preload="metadata" />
                        )
                      ) : (
                        <img src={item.mediaUrl} alt={item.title} loading="lazy" />
                      )}

                      <span className="gallery-card__type-badge">
                        {isVideo ? 'Video' : 'Photo'}
                      </span>

                      {isVideo ? (
                        <>
                          <div className="gallery-card__play">
                            <span className="gallery-card__play-circle" aria-label="Play video">
                              <Play size={24} fill="currentColor" style={{ marginLeft: '3px' }} />
                            </span>
                          </div>
                          {item.duration && (
                            <span className="gallery-card__duration">
                              {formatDuration(item.duration)}
                            </span>
                          )}
                        </>
                      ) : (
                        <span
                          className="gallery-card__duration"
                          style={{ display: 'inline-flex', alignItems: 'center', gap: '0.3rem' }}
                        >
                          <Maximize2 size={12} /> View
                        </span>
                      )}
                    </div>

                    <div className="gallery-card__info">
                      <h3 style={{ fontSize: '1.3rem', marginBottom: '0.3rem' }}>{item.title}</h3>
                      {item.description && (
                        <p style={{ fontSize: '0.9rem', lineHeight: 1.6 }}>{item.description}</p>
                      )}
                    </div>
                  </motion.article>
                );
              })}
            </div>
          )}
        </div>
      </section>

      {/* Full-Screen Image Viewer & Video Modal Player */}
      <MediaLightbox item={selectedItem} onClose={() => setSelectedItem(null)} />
    </div>
  );
};

export default Gallery;
