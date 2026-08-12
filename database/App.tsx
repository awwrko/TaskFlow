import React from 'react';
import {AppProvider} from './src/app/providers/AppProvider';
import {RootNavigator} from './src/app/navigation/RootNavigator';

export default function App(): React.JSX.Element {
  return <AppProvider><RootNavigator /></AppProvider>;
}

//'@/app/providers/AppProvider';