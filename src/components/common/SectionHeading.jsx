import React from 'react';
import './SectionHeading.css';

/**
 * Reusable Luxury Section Heading
 * Supports both (tagline, title, subtitle) and (subtitle, title, description) prop styles.
 */
const SectionHeading = ({
  tagline,
  title,
  subtitle,
  description,
  align = 'center',
  className = '',
}) => {
  const eyebrow = tagline || (description ? subtitle : null);
  const bodyCopy = description || (!tagline ? subtitle : null);

  return (
    <div className={`section-heading section-heading--${align} ${className}`}>
      {eyebrow && <span className="section-heading__tagline">{eyebrow}</span>}
      {title && <h2 className="section-heading__title">{title}</h2>}
      <div className="section-heading__divider" />
      {bodyCopy && <p className="section-heading__subtitle">{bodyCopy}</p>}
    </div>
  );
};

export default SectionHeading;
