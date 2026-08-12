import {taskRepository} from '@/repositories/TaskRepository';
import {firestoreService} from '@/services/firebase/firestoreService';
import {connectivityService} from '@/services/connectivity/connectivityService';
import type {Task} from '@/models/Task';
export type SyncState = 'idle'|'syncing'|'synced'|'offline'|'error';
class SyncService {
  private running = false;
  async synchronize(userId:string, onState:(s:SyncState, message?:string)=>void): Promise<void> {
    if(this.running) return;
    if(!(await connectivityService.isOnline())) { onState('offline'); return; }
    this.running=true; onState('syncing');
    try { for(const operation of await taskRepository.pending(userId)){ const task=JSON.parse(operation.payload) as Task; if(operation.operation==='delete') await firestoreService.remove(task); else await firestoreService.upsert(task); await taskRepository.markSynced(operation.id, operation.taskId); }
      for(const remote of await firestoreService.list(userId)) await taskRepository.applyRemote(remote);
      onState('synced');
    } catch { onState('error','Changes are saved locally and will retry automatically.'); }
    finally { this.running=false; }
  }
}
export const syncService = new SyncService();
