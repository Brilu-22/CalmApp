// File: app/_layout.tsx
import { Redirect, Stack } from 'expo-router';
import { GestureHandlerRootView } from 'react-native-gesture-handler';
import '../global.css'; // Make sure global styles are imported

// This is the main layout for the entire app.
export default function RootLayout() {
  // For now, we will always start in the authentication flow.
  // You can add logic here later to check if a user is already signed in.
  return (
    <GestureHandlerRootView style={{ flex: 1 }}>
       <Stack screenOptions={{ headerShown: false }}>
          <Stack.Screen name="(auth)" />
          <Stack.Screen name="(tabs)" />
       </Stack>
    </GestureHandlerRootView>
  );
}