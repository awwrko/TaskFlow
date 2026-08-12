import React from 'react'; 
import {ActivityIndicator,View} from 'react-native'; 
import {NavigationContainer,DefaultTheme,DarkTheme} from '@react-navigation/native'; 
import {createNativeStackNavigator} from '@react-navigation/native-stack'; 
import {useAppSelector} from '@/hooks/redux'; 
import type {AppStackParamList,AuthStackParamList,RootStackParamList} from '@/types/navigation'; 
import {LoginScreen} from '@/screens/auth/LoginScreen'; 
import {RegisterScreen} from '@/screens/auth/RegisterScreen'; 
import {TaskListScreen} from '@/screens/tasks/TaskListScreen'; 
import {TaskDetailScreen} from '@/screens/tasks/TaskDetailScreen'; 
import {TaskEditorScreen} from '@/screens/tasks/TaskEditorScreen'; 
import {SettingsScreen} from '@/screens/settings/SettingsScreen';
const Stack=createNativeStackNavigator<RootStackParamList>(); 
export function RootNavigator():React.JSX.Element{const {user,restoring}=useAppSelector(s=>s.auth);const dark=useAppSelector(s=>s.theme.mode==='dark');
if(restoring)return <View style={{flex:1,justifyContent:'center'}}><ActivityIndicator size="large"/></View>;
return <NavigationContainer theme={dark?DarkTheme:DefaultTheme}><Stack.Navigator screenOptions={{headerShown:false}}>{user?<Stack.Screen name="App" component={AppStack}/>:<Stack.Screen name="Auth" component={AuthStack}/>}</Stack.Navigator></NavigationContainer>}; const Auth=createNativeStackNavigator<AuthStackParamList>();function AuthStack(){return <Auth.Navigator><Auth.Screen name="Login" component={LoginScreen}/><Auth.Screen name="Register" component={RegisterScreen}/></Auth.Navigator>} const App=createNativeStackNavigator<AppStackParamList>();function AppStack(){return <App.Navigator><App.Screen name="Tasks" component={TaskListScreen}/><App.Screen name="TaskDetail" component={TaskDetailScreen}/><App.Screen name="TaskEditor" component={TaskEditorScreen}/><App.Screen name="Settings" component={SettingsScreen}/></App.Navigator>}
