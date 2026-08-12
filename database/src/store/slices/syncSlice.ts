import {createSlice, PayloadAction} from '@reduxjs/toolkit';
import type {SyncState} from '@/services/sync/SyncService';
const slice=createSlice({name:'sync',initialState:{status:'idle' as SyncState,message:undefined as string|undefined},reducers:{setSyncState:(s,a:PayloadAction<{status:SyncState;message?:string}>)=>{s.status=a.payload.status;s.message=a.payload.message;}}}); export const {setSyncState}=slice.actions; export default slice.reducer;
