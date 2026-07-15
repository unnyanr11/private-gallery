import { Stack } from 'expo-router';
import { useEffect } from 'react';
import { registerBackgroundSync } from '../services/BackgroundSync';

export default function Layout() {
  useEffect(() => {
    registerBackgroundSync();
  }, []);

  return (
    <Stack>
      <Stack.Screen name="index" options={{ title: 'PrivateSync Gallery', headerShown: true }} />
      <Stack.Screen name="settings" options={{ title: 'Settings', presentation: 'modal' }} />
    </Stack>
  );
}
