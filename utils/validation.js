const NAME_REGEX = /^[A-Za-zÀ-ÖØ-öø-ÿ\s]+$/;
const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const US_PHONE_REGEX = /^\([2-9]\d{2}\) [2-9]\d{2}-\d{4}$/;

export const isValidName = (value) => NAME_REGEX.test(value.trim());
export const isValidEmail = (value) => EMAIL_REGEX.test(value.trim());
export const isValidPhone = (value) => US_PHONE_REGEX.test(value);

export const formatPhone = (value) => {
  const digits = value.replace(/\D/g, '').replace(/^1/, '').slice(0, 10);

  if (digits.length <= 3) return digits;
  if (digits.length <= 6) return `(${digits.slice(0, 3)}) ${digits.slice(3)}`;
  return `(${digits.slice(0, 3)}) ${digits.slice(3, 6)}-${digits.slice(6)}`;
};
