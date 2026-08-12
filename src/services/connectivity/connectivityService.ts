import NetInfo from '@react-native-community/netinfo';
export const connectivityService = { subscribe: (listener:(online:boolean)=>void) => NetInfo.addEventListener(state => listener(Boolean(state.isConnected && state.isInternetReachable !== false))), isOnline: async () => { const s=await NetInfo.fetch(); return Boolean(s.isConnected && s.isInternetReachable !== false); } };
