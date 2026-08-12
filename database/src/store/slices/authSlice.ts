import {createSlice, PayloadAction} from '@reduxjs/toolkit';
export type AuthUser = {uid:string; email:string|null};
type State={user:AuthUser|null; restoring:boolean; error:string|null};
const initialState:State={user:null,restoring:true,error:null};
const slice=createSlice({name:'auth',initialState,reducers:{setUser:(s,a:PayloadAction<AuthUser|null>)=>{s.user=a.payload;s.restoring=false;},setAuthError:(s,a:PayloadAction<string|null>)=>{s.error=a.payload;},setRestoring:(s,a:PayloadAction<boolean>)=>{s.restoring=a.payload;}}});
export const {setUser,setAuthError,setRestoring}=slice.actions; export default slice.reducer;
