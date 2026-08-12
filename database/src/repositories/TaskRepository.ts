/*import {db} from '@/database/sqlite/database';
import type {QueueOperation, SyncStatus, Task} from '@/models/Task';

type TaskRow = {id:string;user_id:string;title:string;description:string|null;completed:number;due_date:number|null;reminder_enabled:number;reminder_date:number|null;created_at:number;updated_at:number;deleted:number;sync_status:SyncStatus};
type QueueRow = {id:string;task_id:string;user_id:string;operation:QueueOperation['operation'];payload:string;created_at:number;attempts:number};
const fromRow = (r: TaskRow): Task => ({id:r.id,userId:r.user_id,title:r.title,description:r.description,completed:!!r.completed,dueDate:r.due_date,reminderEnabled:!!r.reminder_enabled,reminderDate:r.reminder_date,createdAt:r.created_at,updatedAt:r.updated_at,deleted:!!r.deleted,syncStatus:r.sync_status});
export class TaskRepository {
  async list(userId: string): Promise<Task[]> { const [result] = await (await db()).executeSql('SELECT * FROM tasks WHERE user_id=? AND deleted=0 ORDER BY completed ASC, due_date IS NULL, due_date ASC, updated_at DESC',[userId]); const tasks: Task[]=[]; for(let i=0;i<result.rows.length;i++) tasks.push(fromRow(result.rows.item(i) as TaskRow)); return tasks; }
  async get(id: string): Promise<Task | null> { const [r]=await (await db()).executeSql('SELECT * FROM tasks WHERE id=?',[id]); return r.rows.length ? fromRow(r.rows.item(0) as TaskRow) : null; }
  async save(task: Task, operation: 'upsert'|'delete' = 'upsert'): Promise<void> { const c=await db(); await c.transaction(async tx => { await tx.executeSql(`INSERT OR REPLACE INTO tasks (id,user_id,title,description,completed,due_date,reminder_enabled,reminder_date,created_at,updated_at,deleted,sync_status) VALUES (?,?,?,?,?,?,?,?,?,?,?,?)`,[task.id,task.userId,task.title,task.description,Number(task.completed),task.dueDate,Number(task.reminderEnabled),task.reminderDate,task.createdAt,task.updatedAt,Number(task.deleted),'pending']); await tx.executeSql('DELETE FROM sync_queue WHERE task_id=?',[task.id]); await tx.executeSql('INSERT INTO sync_queue (id,task_id,user_id,operation,payload,created_at,attempts) VALUES (?,?,?,?,?,?,0)',[`${task.id}:${task.updatedAt}`,task.id,task.userId,operation,JSON.stringify({...task,syncStatus:'pending'}),Date.now()]); }); }
  async pending(userId:string): Promise<QueueOperation[]> { const [r]=await (await db()).executeSql('SELECT * FROM sync_queue WHERE user_id=? ORDER BY created_at ASC',[userId]); const result: QueueOperation[]=[]; for(let i=0;i<r.rows.length;i++){const x=r.rows.item(i) as QueueRow;result.push({id:x.id,taskId:x.task_id,userId:x.user_id,operation:x.operation,payload:x.payload,createdAt:x.created_at,attempts:x.attempts});} return result; }
  async markSynced(operationId:string, taskId:string): Promise<void> { const c=await db(); await c.transaction(async tx=>{await tx.executeSql('DELETE FROM sync_queue WHERE id=?',[operationId]);await tx.executeSql('UPDATE tasks SET sync_status=? WHERE id=?',['synced',taskId]);}); }
  async applyRemote(task:Task): Promise<void> { const local=await this.get(task.id); if(local && local.updatedAt > task.updatedAt) return; const c=await db(); await c.executeSql(`INSERT OR REPLACE INTO tasks (id,user_id,title,description,completed,due_date,reminder_enabled,reminder_date,created_at,updated_at,deleted,sync_status) VALUES (?,?,?,?,?,?,?,?,?,?,?,?)`,[task.id,task.userId,task.title,task.description,Number(task.completed),task.dueDate,Number(task.reminderEnabled),task.reminderDate,task.createdAt,task.updatedAt,Number(task.deleted),'synced']); }
}
export const taskRepository = new TaskRepository();
*/

import {db} from '@/database/sqlite/database';
import type {QueueOperation, SyncStatus, Task} from '@/models/Task';

type TaskRow = {
  id: string;
  user_id: string;
  title: string;
  description: string | null;
  completed: number;
  due_date: number | null;
  reminder_enabled: number;
  reminder_date: number | null;
  created_at: number;
  updated_at: number;
  deleted: number;
  sync_status: SyncStatus;
};

type QueueRow = {
  id: string;
  task_id: string;
  user_id: string;
  operation: QueueOperation['operation'];
  payload: string;
  created_at: number;
  attempts: number;
};

const fromRow = (r: TaskRow): Task => ({
  id: r.id,
  userId: r.user_id,
  title: r.title,
  description: r.description,
  completed: !!r.completed,
  dueDate: r.due_date,
  reminderEnabled: !!r.reminder_enabled,
  reminderDate: r.reminder_date,
  createdAt: r.created_at,
  updatedAt: r.updated_at,
  deleted: !!r.deleted,
  syncStatus: r.sync_status,
});

export class TaskRepository {
  async list(userId: string): Promise<Task[]> {
    const [result] = await (await db()).executeSql(
      'SELECT * FROM tasks WHERE user_id=? AND deleted=0 ORDER BY completed ASC, due_date IS NULL, due_date ASC, updated_at DESC',
      [userId],
    );
    const tasks: Task[] = [];
    for (let i = 0; i < result.rows.length; i++) {
      tasks.push(fromRow(result.rows.item(i) as TaskRow));
    }
    return tasks;
  }

  async get(id: string): Promise<Task | null> {
    const [r] = await (await db()).executeSql('SELECT * FROM tasks WHERE id=?', [id]);
    return r.rows.length ? fromRow(r.rows.item(0) as TaskRow) : null;
  }
  async save(task: Task, operation: 'upsert' | 'delete' = 'upsert'): Promise<void> {
    const c = await db();
    await c.transaction(tx => {
      tx.executeSql(
        `INSERT OR REPLACE INTO tasks (id,user_id,title,description,completed,due_date,reminder_enabled,reminder_date,created_at,updated_at,deleted,sync_status) VALUES (?,?,?,?,?,?,?,?,?,?,?,?)`,
        [
          task.id,
          task.userId,
          task.title,
          task.description,
          Number(task.completed),
          task.dueDate,
          Number(task.reminderEnabled),
          task.reminderDate,
          task.createdAt,
          task.updatedAt,
          Number(task.deleted),
          'pending',
        ],
      );
      tx.executeSql('DELETE FROM sync_queue WHERE task_id=?', [task.id]);
      tx.executeSql(
        'INSERT INTO sync_queue (id,task_id,user_id,operation,payload,created_at,attempts) VALUES (?,?,?,?,?,?,0)',
        [
          `${task.id}:${task.updatedAt}`,
          task.id,
          task.userId,
          operation,
          JSON.stringify({...task, syncStatus: 'pending'}),
          Date.now(),
        ],
      );
    });
  }

  async pending(userId: string): Promise<QueueOperation[]> {
    const [r] = await (await db()).executeSql('SELECT * FROM sync_queue WHERE user_id=? ORDER BY created_at ASC', [
      userId,
    ]);
    const result: QueueOperation[] = [];
    for (let i = 0; i < r.rows.length; i++) {
      const x = r.rows.item(i) as QueueRow;
      result.push({
        id: x.id,
        taskId: x.task_id,
        userId: x.user_id,
        operation: x.operation,
        payload: x.payload,
        createdAt: x.created_at,
        attempts: x.attempts,
      });
    }
    return result;
  }

  // FIX: same issue as save() — synchronous callback, no awaits inside.
  async markSynced(operationId: string, taskId: string): Promise<void> {
    const c = await db();
    await c.transaction(tx => {
      tx.executeSql('DELETE FROM sync_queue WHERE id=?', [operationId]);
      tx.executeSql('UPDATE tasks SET sync_status=? WHERE id=?', ['synced', taskId]);
    });
  }

  async applyRemote(task: Task): Promise<void> {
    const local = await this.get(task.id);
    if (local && local.updatedAt > task.updatedAt) return;
    const c = await db();
    await c.executeSql(
      `INSERT OR REPLACE INTO tasks (id,user_id,title,description,completed,due_date,reminder_enabled,reminder_date,created_at,updated_at,deleted,sync_status) VALUES (?,?,?,?,?,?,?,?,?,?,?,?)`,
      [
        task.id,
        task.userId,
        task.title,
        task.description,
        Number(task.completed),
        task.dueDate,
        Number(task.reminderEnabled),
        task.reminderDate,
        task.createdAt,
        task.updatedAt,
        Number(task.deleted),
        'synced',
      ],
    );
  }
}

export const taskRepository = new TaskRepository();