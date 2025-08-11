import { Stack } from 'expo-router';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import { SessionProvider } from '../lib/SessionProvider';
import React from 'react';
import { useColorScheme } from 'react-native';
import { ThemeProvider } from '@react-navigation/native';
import { DarkTheme, LightTheme } from '../lib/theme';
import { ToastProvider } from '../components/Toast';

export default function RootLayout() {
  const scheme = useColorScheme(); // 'light' | 'dark' | null
  return (
    <SafeAreaProvider>
      <SessionProvider>
        <ThemeProvider value={scheme === 'dark' ? DarkTheme : LightTheme}>
          <ToastProvider>
            <Stack screenOptions={{ headerShown: false }} />
          </ToastProvider>
        </ThemeProvider>
      </SessionProvider>
    </SafeAreaProvider>
  );
}
