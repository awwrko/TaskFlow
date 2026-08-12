export type SyncStatus = 'pending' | 'synced' | 'error';
export type Task = { id: string; userId: string; title: string; description: string | null; completed: boolean; dueDate: number | null; reminderEnabled: boolean; reminderDate: number | null; createdAt: number; updatedAt: number; deleted: boolean; syncStatus: SyncStatus };
export type TaskDraft = Pick<Task, 'title' | 'description' | 'dueDate' | 'reminderEnabled' | 'reminderDate'>;
export type QueueOperation = { id: string; taskId: string; userId: string; operation: 'upsert' | 'delete'; payload: string; createdAt: number; attempts: number };
