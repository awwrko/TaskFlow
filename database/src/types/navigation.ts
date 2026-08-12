import type {NavigatorScreenParams} from '@react-navigation/native';
export type AuthStackParamList = {Login: undefined; Register: undefined};
export type AppStackParamList = {Tasks: undefined; TaskDetail: {taskId: string}; TaskEditor: {taskId?: string}; Settings: undefined};
export type RootStackParamList = {Auth: NavigatorScreenParams<AuthStackParamList>; App: NavigatorScreenParams<AppStackParamList>};
