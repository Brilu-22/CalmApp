// File: app/(tabs)/index.tsx
import React, { useState } from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { GestureDetector, Gesture } from 'react-native-gesture-handler';
import Animated, { useSharedValue, useAnimatedStyle, withSpring } from 'react-native-reanimated';
import * as Haptics from 'expo-haptics';

export default function BreathingScreen() {
  const [status, setStatus] = useState('Hold');
  const scale = useSharedValue(1);

  const panGesture = Gesture.Pan()
    .onUpdate((event) => {
      if (event.translationY < -50 && status !== 'Inhale') {
        setStatus('Inhale');
        scale.value = withSpring(1.5);
        Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
      } else if (event.translationY > 50 && status !== 'Exhale') {
        setStatus('Exhale');
        scale.value = withSpring(1);
        Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
      }
    })
    .onEnd(() => { setStatus('Hold'); });

  const animatedCircleStyle = useAnimatedStyle(() => ({ transform: [{ scale: scale.value }] }));

  return (
    <View style={styles.container}>
      <GestureDetector gesture={panGesture}>
        <View style={styles.gestureContainer}>
          <Text style={styles.promptText}>Swipe up to inhale, swipe down to exhale.</Text>
          <Animated.View style={[styles.circle, animatedCircleStyle]} />
          <Text style={styles.statusText}>{status}</Text>
        </View>
      </GestureDetector>
    </View>
  );
}

// Define your styles using React Native's built-in StyleSheet
const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#F0F7F4', // Your 'background' color
  },
  gestureContainer: {
    flex: 1,
    width: '100%',
    alignItems: 'center',
    justifyContent: 'center',
  },
  promptText: {
    color: '#2F4858', // Your 'text-main' color
    fontSize: 18,
    position: 'absolute',
    top: 160,
    paddingHorizontal: 32,
    textAlign: 'center',
  },
  circle: {
    height: 150,
    width: 150,
    borderRadius: 75,
    backgroundColor: '#A8D8C9', // Your 'primary' color
  },
  statusText: {
    color: '#2F4858',
    fontSize: 24,
    position: 'absolute',
    bottom: 80,
    fontWeight: '600',
  },
});