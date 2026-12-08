import React from 'react';
import './Card.css';

/**
 * Reusable Luxury Card Component
 */
const Card = ({
  children,
  className = '',
  hoverEffect = true,
  glow = false,
  bordered = true,
  padding = 'default',
  ...props
}) => {
  const classes = [
    'luxury-card',
    hoverEffect ? 'luxury-card--hover' : '',
    glow ? 'luxury-card--glow' : '',
    bordered ? 'luxury-card--bordered' : '',
    `luxury-card--padding-${padding}`,
    className,
  ]
    .filter(Boolean)
    .join(' ');

  return (
    <div className={classes} {...props}>
      {children}
    </div>
  );
};

export default Card;
