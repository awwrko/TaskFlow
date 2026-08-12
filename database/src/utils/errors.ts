export const toUserMessage = (error: unknown): string => {
  const code = typeof error === 'object' && error !== null && 'code' in error ? String(error.code) : '';
  const messages: Record<string, string> = {
    'auth/invalid-email': 'Enter a valid email address.', 'auth/invalid-credential': 'Email or password is incorrect.',
    'auth/email-already-in-use': 'An account already exists with this email.', 'auth/weak-password': 'Use a password with at least 8 characters.',
    'auth/network-request-failed': 'Network unavailable. Please try again when connected.'
  };
  return messages[code] ?? 'Something went wrong. Please try again.';
};
