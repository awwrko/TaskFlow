import auth, {FirebaseAuthTypes} from '@react-native-firebase/auth';
export const authService = {
  subscribe: (callback: (user: FirebaseAuthTypes.User | null) => void) => auth().onAuthStateChanged(callback),
  signIn: (email:string, password:string) => auth().signInWithEmailAndPassword(email.trim(), password),
  signUp: (email:string, password:string) => auth().createUserWithEmailAndPassword(email.trim(), password),
  signOut: () => auth().signOut()
};
