import firestore from '@react-native-firebase/firestore';
import type {Task} from '@/models/Task';
const path = (userId:string) => firestore().collection('users').doc(userId).collection('tasks');
export const firestoreService = {
  async upsert(task: Task): Promise<void> { await path(task.userId).doc(task.id).set({...task}, {merge: true}); },
  async remove(task: Task): Promise<void> { await path(task.userId).doc(task.id).set({...task, deleted:true}, {merge:true}); },
  async list(userId:string): Promise<Task[]> { const snapshot=await path(userId).get(); return snapshot.docs.map(d => d.data() as Task); }
};
