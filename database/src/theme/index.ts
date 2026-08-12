export type ThemeMode = 'system' | 'light' | 'dark';
export type AppTheme = {dark: boolean; colors: {background: string; surface: string; text: string; muted: string; border: string; primary: string; danger: string; success: string; overlay: string}};
const base = {primary: '#5B5CE2', danger: '#D92D20', success: '#039855'};
export const lightTheme: AppTheme = {dark: false, colors: {...base, background: '#F7F7FB', surface: '#FFFFFF', text: '#15151C', muted: '#686879', border: '#E7E7EF', overlay: '#00000088'}};
export const darkTheme: AppTheme = {dark: true, colors: {...base, background: '#101014', surface: '#1B1B22', text: '#F7F7FA', muted: '#AAAAB9', border: '#30303A', overlay: '#00000099'}};
export const spacing = {xs: 4, sm: 8, md: 16, lg: 24, xl: 32};
