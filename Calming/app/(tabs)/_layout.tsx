// File: app/(tabs)/_layout.tsx
import React from 'react';
import { Tabs } from 'expo-router';

export default function TabLayout() {
  return (
    <Tabs
      screenOptions={{
        headerShown: false, // We don't need a header for the main screens
      }}
      // Hide the default tab bar at the bottom
      tabBar={() => null}
    >
      <Tabs.Screen name="index" />
      {/* You can add screens for "games" and "journal" here later */}
    </Tabs>
  );
}