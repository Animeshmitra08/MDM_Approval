import { Stack } from 'expo-router'
import React from 'react'
import { StatusBar } from 'react-native'
import { DefaultTheme, PaperProvider } from 'react-native-paper'

function RootLayout() {
  const theme = {
    ...DefaultTheme,
    colors: {
      ...DefaultTheme.colors,
      primary: '#6200ee',   // Active icon & label color
      accent: '#03dac4',    // Floating action buttons / highlights
      background: '#ffffff', // Background color
      surface: '#ffffff',     // Surface color
      text: '#000000',        // Text color
      placeholder: '#888888', // Inactive icon/label color
    },
  };

  return (
    <>
    <PaperProvider theme={theme}>
        <Stack>
            <Stack.Screen name="(tabs)" options={{ headerShown: false }} />
            <Stack.Screen name="+not-found" />
        </Stack>
        <StatusBar />
    </PaperProvider>
    </>
  )
}

export default RootLayout