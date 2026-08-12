import {createAsyncThunk, createSlice, PayloadAction} from '@reduxjs/toolkit';
import {taskRepository} from '@/repositories/TaskRepository';
import {notificationService} from '@/services/notifications/notificationService';
import {createId} from '@/utils/id';
import type {Task, TaskDraft} from '@/models/Task';
type State={items:Task[]; loading:boolean; error:string|null; filter:'all'|'active'|'completed'};
const initialState:State={items:[],loading:false,error:null,filter:'all'};
export const loadTasks=createAsyncThunk('tasks/load',async(userId:string)=>taskRepository.list(userId));
export const saveTask=createAsyncThunk('tasks/save',async ({userId,draft,id}:{userId:string;draft:TaskDraft;id?:string})=>{const current=id?await taskRepository.get(id):null;const now=Date.now();const task:Task={id:id??createId(),userId,title:draft.title.trim(),description:draft.description?.trim()||null,completed:current?.completed??false,dueDate:draft.dueDate,reminderEnabled:draft.reminderEnabled,reminderDate:draft.reminderDate,createdAt:current?.createdAt??now,updatedAt:now,deleted:false,syncStatus:'pending'};await taskRepository.save(task);await notificationService.schedule(task);return task;});
export const toggleTask=createAsyncThunk('tasks/toggle',async(task:Task)=>{const next={...task,completed:!task.completed,updatedAt:Date.now(),syncStatus:'pending' as const};await taskRepository.save(next);await notificationService.schedule(next);return next;});
export const deleteTask=createAsyncThunk('tasks/delete',async(task:Task)=>{const next={...task,deleted:true,updatedAt:Date.now(),syncStatus:'pending' as const};await taskRepository.save(next,'delete');await notificationService.cancel(task.id);return task.id;});
const slice=createSlice({
  name:'tasks', initialState,
  reducers:{setFilter:(s,a:PayloadAction<State['filter']>)=>{s.filter=a.payload;}},
  extraReducers:b=>b
    .addCase(loadTasks.pending,s=>{s.loading=true;})
    .addCase(loadTasks.fulfilled,(s,a)=>{s.items=a.payload;s.loading=false;})
    .addCase(loadTasks.rejected,s=>{s.loading=false;s.error='Could not load local tasks.';})
    .addCase(saveTask.fulfilled,(s,a)=>{const i=s.items.findIndex(t=>t.id===a.payload.id);if(i<0)s.items.unshift(a.payload);else s.items[i]=a.payload;})
    .addCase(toggleTask.fulfilled,(s,a)=>{const i=s.items.findIndex(t=>t.id===a.payload.id);if(i>=0)s.items[i]=a.payload;})
    .addCase(deleteTask.fulfilled,(s,a)=>{s.items=s.items.filter(t=>t.id!==a.payload);}),
});
export const {setFilter}=slice.actions; export default slice.reducer;
