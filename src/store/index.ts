import {configureStore} from '@reduxjs/toolkit'; import auth from './slices/authSlice'; import tasks from './slices/tasksSlice'; import sync from './slices/syncSlice'; import theme from './slices/themeSlice';
export const store=configureStore({reducer:{auth,tasks,sync,theme},middleware:getDefault=>getDefault({serializableCheck:false})});
export type RootState=ReturnType<typeof store.getState>; export type AppDispatch=typeof store.dispatch;
