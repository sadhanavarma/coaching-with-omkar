/**
 * WhatsApp Link Utility for COACHING WITH OMKAR
 */

/**
 * Sanitize phone number into digits only suitable for wa.me links
 */
export const sanitizeWhatsAppNumber = (rawNumber = '919372201178') => {
  const digits = String(rawNumber).replace(/[^\d]/g, '');
  if (digits.length === 10) {
    return `91${digits}`;
  }
  return digits || '919372201178';
};

/**
 * Build a WhatsApp chat URL with an optional pre-filled message
 */
export const buildWhatsAppUrl = (
  whatsappNumber,
  message = 'Hello Omkar, I am interested in your personal training services.'
) => {
  const cleanNumber = sanitizeWhatsAppNumber(whatsappNumber);
  const encodedMsg = encodeURIComponent(message);
  return `https://wa.me/${cleanNumber}?text=${encodedMsg}`;
};
