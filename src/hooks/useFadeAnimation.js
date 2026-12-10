import { useRef } from 'react';
import { Animated } from 'react-native';

/**
 * Hook reutilizable para animaciones de opacidad (fade in / fade out).
 */
export function useFadeAnimation(initialOpacity = 0) {
  const opacity = useRef(new Animated.Value(initialOpacity)).current;

  const fadeIn = (onFinish, duration = 350) => {
    Animated.timing(opacity, {
      toValue: 1,
      duration,
      useNativeDriver: true,
    }).start(() => {
      if (typeof onFinish === 'function') {
        onFinish();
      }
    });
  };

  const fadeOut = (duration = 300) => {
    Animated.timing(opacity, {
      toValue: 0,
      duration,
      useNativeDriver: true,
    }).start();
  };

  return {
    opacity,
    fadeIn,
    fadeOut,
  };
}
