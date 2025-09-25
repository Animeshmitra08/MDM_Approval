import React from 'react'
import { GestureHandlerRootView } from 'react-native-gesture-handler'
import SideDrawer from '../(drawer)/Sidebar'
import { useAuth } from '@/context/AuthContext';
import LoginScreen from './LoginScreen';

function App() {
  const { isLoggedIn, isLoading } = useAuth();

  if (isLoading) {
    // Return loading screen or splash screen
    return null;
  }
  return (
    <>
    <GestureHandlerRootView style={{ flex: 1 }}>
      {isLoggedIn ? <SideDrawer /> : <LoginScreen />}
    </GestureHandlerRootView>
    </>
  )
}

export default App