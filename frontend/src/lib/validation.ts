// @specs/1-frontend-phase-ii/spec.md - Validation utilities
// Data model: https://specs/1-frontend-phase-ii/data-model.md

/**
 * Email validation regex
 */
const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

/**
 * Validate email format
 */
export const validateEmail = (email: string): { valid: boolean; error?: string } => {
  if (!email) {
    return { valid: false, error: 'Email is required' };
  }

  const trimmed = email.trim();
  if (!trimmed) {
    return { valid: false, error: 'Email cannot be empty' };
  }

  if (!EMAIL_REGEX.test(trimmed)) {
    return { valid: false, error: 'Please enter a valid email address' };
  }

  return { valid: true };
};

/**
 * Validate password strength
 * Requirements:
 * - Minimum 8 characters
 * - Should ideally have mix of cases and numbers (but not required for MVP)
 */
export const validatePassword = (password: string): { valid: boolean; error?: string } => {
  if (!password) {
    return { valid: false, error: 'Password is required' };
  }

  if (password.length < 8) {
    return { valid: false, error: 'Password must be at least 8 characters' };
  }

  return { valid: true };
};

/**
 * Validate password confirmation matches
 */
export const validatePasswordMatch = (
  password: string,
  confirmation: string
): { valid: boolean; error?: string } => {
  if (password !== confirmation) {
    return { valid: false, error: 'Passwords do not match' };
  }

  return { valid: true };
};

/**
 * Validate task title
 * Requirements:
 * - Required, non-empty after trim
 * - Max 255 characters
 */
export const validateTaskTitle = (title: string): { valid: boolean; error?: string } => {
  if (!title) {
    return { valid: false, error: 'Task title is required' };
  }

  const trimmed = title.trim();
  if (!trimmed) {
    return { valid: false, error: 'Task title cannot be empty' };
  }

  if (trimmed.length > 255) {
    return { valid: false, error: 'Task title must be 255 characters or less' };
  }

  return { valid: true };
};

/**
 * Validate task description
 * Requirements:
 * - Optional
 * - Max 2000 characters
 */
export const validateTaskDescription = (
  description: string | undefined
): { valid: boolean; error?: string } => {
  if (!description) {
    return { valid: true };
  }

  if (description.length > 2000) {
    return { valid: false, error: 'Description must be 2000 characters or less' };
  }

  return { valid: true };
};

/**
 * Validate signup form
 */
export const validateSignupForm = (
  email: string,
  password: string,
  passwordConfirmation: string
): { valid: boolean; errors: Record<string, string> } => {
  const errors: Record<string, string> = {};

  const emailValidation = validateEmail(email);
  if (!emailValidation.valid) {
    errors.email = emailValidation.error || 'Invalid email';
  }

  const passwordValidation = validatePassword(password);
  if (!passwordValidation.valid) {
    errors.password = passwordValidation.error || 'Invalid password';
  }

  const matchValidation = validatePasswordMatch(password, passwordConfirmation);
  if (!matchValidation.valid) {
    errors.passwordConfirmation = matchValidation.error || 'Passwords do not match';
  }

  return {
    valid: Object.keys(errors).length === 0,
    errors,
  };
};

/**
 * Validate login form
 */
export const validateLoginForm = (
  email: string,
  password: string
): { valid: boolean; errors: Record<string, string> } => {
  const errors: Record<string, string> = {};

  const emailValidation = validateEmail(email);
  if (!emailValidation.valid) {
    errors.email = emailValidation.error || 'Invalid email';
  }

  if (!password) {
    errors.password = 'Password is required';
  }

  return {
    valid: Object.keys(errors).length === 0,
    errors,
  };
};

/**
 * Validate create task form
 */
export const validateCreateTaskForm = (
  title: string,
  description?: string
): { valid: boolean; errors: Record<string, string> } => {
  const errors: Record<string, string> = {};

  const titleValidation = validateTaskTitle(title);
  if (!titleValidation.valid) {
    errors.title = titleValidation.error || 'Invalid title';
  }

  const descriptionValidation = validateTaskDescription(description);
  if (!descriptionValidation.valid) {
    errors.description = descriptionValidation.error || 'Invalid description';
  }

  return {
    valid: Object.keys(errors).length === 0,
    errors,
  };
};

/**
 * Normalize email (trim and lowercase)
 */
export const normalizeEmail = (email: string): string => {
  return email.trim().toLowerCase();
};

/**
 * Normalize task title (trim)
 */
export const normalizeTaskTitle = (title: string): string => {
  return title.trim();
};
