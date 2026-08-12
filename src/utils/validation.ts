import type {TaskDraft} from '@/models/Task';
export const validateTask = (draft: TaskDraft): string | null => {
  if (!draft.title.trim()) return 'A title is required.';
  if (draft.title.trim().length > 160) return 'Title must be 160 characters or fewer.';
  if (draft.dueDate !== null && !Number.isFinite(draft.dueDate)) return 'Enter a valid due date.';
  if (draft.reminderDate !== null && !Number.isFinite(draft.reminderDate)) return 'Enter a valid reminder date.';
  if (draft.reminderEnabled && (!draft.reminderDate || draft.reminderDate <= Date.now())) return 'Choose a reminder time in the future.';
  return null;
};
export const validateEmail = (email: string): string | null => /^\S+@\S+\.\S+$/.test(email) ? null : 'Enter a valid email address.';
export const validatePassword = (password: string): string | null => password.length >= 8 ? null : 'Password must contain at least 8 characters.';
