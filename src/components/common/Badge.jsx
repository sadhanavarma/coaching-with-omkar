import React from 'react';

const VARIANT_MAP = {
  gold: {
    backgroundColor: 'rgba(207, 165, 68, 0.14)',
    color: '#8C6514',
    borderColor: 'rgba(207, 165, 68, 0.38)',
  },
  olive: {
    backgroundColor: '#F3F6F0',
    color: '#48583F',
    borderColor: 'rgba(93, 112, 82, 0.3)',
  },
  success: {
    backgroundColor: '#EBF4EC',
    color: '#2F6B3B',
    borderColor: 'rgba(47, 107, 59, 0.28)',
  },
  warning: {
    backgroundColor: '#FEF6E4',
    color: '#9C6B10',
    borderColor: 'rgba(156, 107, 16, 0.28)',
  },
  danger: {
    backgroundColor: '#FDEEEC',
    color: '#B5382A',
    borderColor: 'rgba(181, 56, 42, 0.28)',
  },
  info: {
    backgroundColor: '#EEF4FA',
    color: '#25638F',
    borderColor: 'rgba(37, 99, 143, 0.28)',
  },
  neutral: {
    backgroundColor: '#F3EFE6',
    color: '#565249',
    borderColor: '#E5DEC9',
  },
};

const SIZE_MAP = {
  sm: { padding: '0.22rem 0.62rem', fontSize: '0.68rem' },
  md: { padding: '0.35rem 0.88rem', fontSize: '0.75rem' },
};

const Badge = ({ children, variant = 'gold', size = 'md', className = '', style = {} }) => {
  const colors = VARIANT_MAP[variant] || VARIANT_MAP.gold;
  const sizing = SIZE_MAP[size] || SIZE_MAP.md;

  return (
    <span
      className={`luxury-badge ${className}`}
      style={{
        display: 'inline-flex',
        alignItems: 'center',
        gap: '0.35rem',
        borderRadius: '9999px',
        fontWeight: 600,
        letterSpacing: '0.07em',
        textTransform: 'uppercase',
        border: '1px solid',
        whiteSpace: 'nowrap',
        ...colors,
        ...sizing,
        ...style,
      }}
    >
      {children}
    </span>
  );
};

export default Badge;
