import React, { useRef, useState } from 'react';
import { Animated, Image, Pressable, StyleSheet, Text, View } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { getImageUrl } from '../services/tmdbService';

/**
 * Tarjeta reutilizable de póster de película.
 * Incluye animación de escala y brillo al pulsar o pasar por encima (hover/press).
 */
export function PosterCard({
  movie,
  width = 300,
  height = 420,
  isActive = false,
}) {
  const navigation = useNavigation();
  const posterUri = getImageUrl(movie.poster_path);
  const scaleAnim = useRef(new Animated.Value(1)).current;
  const [isHighlighted, setIsHighlighted] = useState(false);

  const animateScale = (toValue) => {
    Animated.spring(scaleAnim, {
      toValue,
      friction: 6,
      tension: 120,
      useNativeDriver: true,
    }).start();
  };

  const handlePressIn = () => {
    setIsHighlighted(true);
    animateScale(0.95);
  };

  const handlePressOut = () => {
    setIsHighlighted(false);
    animateScale(1);
  };

  const handleHoverIn = () => {
    setIsHighlighted(true);
    animateScale(1.04);
  };

  const handleHoverOut = () => {
    setIsHighlighted(false);
    animateScale(1);
  };

  const handlePress = () => {
    navigation.navigate('MovieDetail', { movie });
  };

  return (
    <Pressable
      onPress={handlePress}
      onPressIn={handlePressIn}
      onPressOut={handlePressOut}
      onHoverIn={handleHoverIn}
      onHoverOut={handleHoverOut}
      style={[styles.wrapper, { width, height }]}
    >
      <Animated.View
        style={[
          styles.shadowBox,
          isActive && styles.activeShadow,
          isHighlighted && styles.highlightedBox,
          { transform: [{ scale: scaleAnim }] },
        ]}
      >
        {posterUri ? (
          <Image
            source={{ uri: posterUri }}
            style={styles.posterImage}
            resizeMode="cover"
          />
        ) : (
          <View style={styles.placeholder}>
            <Text style={styles.placeholderText} numberOfLines={3}>
              {movie.title}
            </Text>
          </View>
        )}
      </Animated.View>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  wrapper: {
    marginHorizontal: 4,
    paddingBottom: 18,
    paddingHorizontal: 6,
  },
  shadowBox: {
    flex: 1,
    borderRadius: 18,
    backgroundColor: '#1E293B',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.25,
    shadowRadius: 7,
    elevation: 9,
  },
  activeShadow: {
    shadowOpacity: 0.4,
    shadowRadius: 12,
    elevation: 14,
  },
  highlightedBox: {
    borderWidth: 2,
    borderColor: 'rgba(255, 255, 255, 0.85)',
  },
  posterImage: {
    flex: 1,
    borderRadius: 16,
  },
  placeholder: {
    flex: 1,
    borderRadius: 16,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 12,
  },
  placeholderText: {
    color: '#FFFFFF',
    fontWeight: 'bold',
    textAlign: 'center',
  },
});
