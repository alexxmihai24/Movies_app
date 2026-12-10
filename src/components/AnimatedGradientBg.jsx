import React, { useContext, useEffect } from 'react';
import { Animated, StyleSheet, View } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { ThemeGradientContext } from '../context/ThemeGradientContext';
import { useFadeAnimation } from '../hooks/useFadeAnimation';

/**
 * Fondo con degradado dinámico animado.
 * Usa dos capas superpuestas: la capa inferior muestra los colores anteriores
 * y la superior aparece suavemente (fadeIn) con los nuevos colores.
 */
export function AnimatedGradientBg({ children }) {
  const { currentColors, previousColors, updatePreviousColors } =
    useContext(ThemeGradientContext);
  const { opacity, fadeIn, fadeOut } = useFadeAnimation(0);

  useEffect(() => {
    fadeIn(() => {
      updatePreviousColors(currentColors);
      fadeOut(0);
    });
  }, [currentColors]);

  return (
    <View style={styles.container}>
      <LinearGradient
        colors={[previousColors.primary, previousColors.secondary, '#FFFFFF']}
        style={StyleSheet.absoluteFillObject}
        start={{ x: 0.1, y: 0.1 }}
        end={{ x: 0.5, y: 0.7 }}
      />

      <Animated.View style={[StyleSheet.absoluteFillObject, { opacity }]}>
        <LinearGradient
          colors={[currentColors.primary, currentColors.secondary, '#FFFFFF']}
          style={StyleSheet.absoluteFillObject}
          start={{ x: 0.1, y: 0.1 }}
          end={{ x: 0.5, y: 0.7 }}
        />
      </Animated.View>

      {children}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
});
