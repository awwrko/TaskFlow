import React from 'react';
import {AppProvider} from '@/app/providers/AppProvider';
import {RootNavigator} from '@/app/navigation/RootNavigator';

export default function App(): React.JSX.Element {
  return <AppProvider><RootNavigator /></AppProvider>;
}
