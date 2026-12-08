import React from 'react';
import './Button.css';

/**
 * Reusable Luxury Button Component
 * @param {'primary' | 'olive' | 'outline' | 'outline-olive' | 'ghost' | 'danger'} props.variant
 */
const Button = ({
  children,
  variant = 'primary',
  size = 'md',
  fullWidth = false,
  loading = false,
  disabled = false,
  icon = null,
  onClick,
  type = 'button',
  className = '',
  ...props
}) => {
  const classes = [
    'luxury-btn',
    `luxury-btn--${variant}`,
    `luxury-btn--${size}`,
    fullWidth ? 'luxury-btn--full' : '',
    loading ? 'luxury-btn--loading' : '',
    className,
  ]
    .filter(Boolean)
    .join(' ');

  return (
    <button
      type={type}
      className={classes}
      onClick={onClick}
      disabled={disabled || loading}
      {...props}
    >
      {loading ? (
        <span className="luxury-btn__spinner" />
      ) : (
        <>
          {icon && <span className="luxury-btn__icon">{icon}</span>}
          <span className="luxury-btn__text">{children}</span>
        </>
      )}
    </button>
  );
};

export default Button;
