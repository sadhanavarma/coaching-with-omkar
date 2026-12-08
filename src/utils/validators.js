/**
 * Form Validation Utilities for OMKAR FITNESS
 */

export const validateEnquiryForm = (values) => {
  const errors = {};

  const fullName = (values.fullName || '').trim();
  const phone = (values.phone || '').trim();
  const email = (values.email || '').trim();
  const fitnessGoal = (values.fitnessGoal || '').trim();
  const preferredTime = (values.preferredTime || '').trim();
  const message = (values.message || '').trim();

  if (!fullName) {
    errors.fullName = 'Please enter your full name.';
  } else if (fullName.length < 2) {
    errors.fullName = 'Full name must be at least 2 characters.';
  } else if (fullName.length > 120) {
    errors.fullName = 'Full name is too long.';
  }

  const phoneDigits = phone.replace(/[^\d]/g, '');
  if (!phone) {
    errors.phone = 'Please enter your phone or WhatsApp number.';
  } else if (phoneDigits.length < 10 || phoneDigits.length > 15) {
    errors.phone = 'Please enter a valid 10–15 digit phone number.';
  }

  if (email) {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      errors.email = 'Please enter a valid email address.';
    }
  }

  if (!fitnessGoal) {
    errors.fitnessGoal = 'Please select your primary fitness goal.';
  }

  if (!preferredTime) {
    errors.preferredTime = 'Please select your preferred training time.';
  }

  if (!message) {
    errors.message = 'Please share a brief note about your goals or Mumbai locality.';
  } else if (message.length < 5) {
    errors.message = 'Message should be at least 5 characters.';
  } else if (message.length > 2000) {
    errors.message = 'Message cannot exceed 2000 characters.';
  }

  return {
    isValid: Object.keys(errors).length === 0,
    errors,
  };
};
