import {createSlice, PayloadAction} from '@reduxjs/toolkit'; import type {ThemeMode} from '@/theme';
const slice=createSlice({name:'theme',initialState:{mode:'system' as ThemeMode},reducers:{setThemeMode:(s,a:PayloadAction<ThemeMode>)=>{s.mode=a.payload;}}}); export const {setThemeMode}=slice.actions; export default slice.reducer;
