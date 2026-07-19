/**
 * Custom Regex Validators for Marathon Registration
 */

// Matches: First Last (letters only, min 2 chars each, single space separation)
// e.g. "John Doe" is valid. "J D" is invalid. "John" is invalid. "John 123" is invalid.
export const NAME_REGEX = /^[A-Za-z]{2,50}(?:\s[A-Za-z]{2,50})+$/;

// Standard email regex
export const EMAIL_REGEX = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;

// Matches standard 10 digit phone number or optional E.164 international format
export const PHONE_REGEX = /^\+?[1-9]\d{1,14}$|^\d{10}$/;

/**
 * Validates the full name using NAME_REGEX.
 * @param {string} name 
 * @returns {boolean}
 */
export const validateFullName = (name) => {
  if (!name) return false;
  return NAME_REGEX.test(name.trim());
};

/**
 * Validates the email using EMAIL_REGEX.
 * @param {string} email 
 * @returns {boolean}
 */
export const validateEmail = (email) => {
  if (!email) return false;
  return EMAIL_REGEX.test(email.trim());
};

/**
 * Validates the phone number using PHONE_REGEX.
 * @param {string} phone 
 * @returns {boolean}
 */
export const validatePhone = (phone) => {
  if (!phone) return false;
  // Strip spaces, dashes, parentheses before validation to be user-friendly
  const cleanPhone = phone.replace(/[\s()-]/g, '');
  return PHONE_REGEX.test(cleanPhone);
};

/**
 * Validates that the runner is between 18 and 100 years old.
 * @param {string} dobString - YYYY-MM-DD
 * @returns {boolean}
 */
export const validateDOB = (dobString) => {
  if (!dobString) return false;
  const dob = new Date(dobString);
  if (isNaN(dob.getTime())) return false;

  const today = new Date();
  let age = today.getFullYear() - dob.getFullYear();
  const m = today.getMonth() - dob.getMonth();
  if (m < 0 || (m === 0 && today.getDate() < dob.getDate())) {
    age--;
  }
  return age >= 18 && age <= 100;
};

/**
 * Validates that the digital signature matches the full name exactly.
 * @param {string} signature 
 * @param {string} fullName 
 * @returns {boolean}
 */
export const validateSignature = (signature, fullName) => {
  if (!signature || !fullName) return false;
  return signature.trim().toLowerCase() === fullName.trim().toLowerCase();
};
