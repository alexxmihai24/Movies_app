import React, { useState } from 'react';
import { Dimensions, StyleSheet, Text, View } from 'react-native';
import Carousel from 'react-native-reanimated-carousel';
import { Ionicons } from '@expo/vector-icons';
import { PosterCard } from './PosterCard';
import { formatRating } from '../utils/formatters';

const { width: WINDOW_WIDTH } = Dimensions.get('window');
const CAROUSEL_HEIGHT = 420;
const POSTER_WIDTH = 280;
const POSTER_HEIGHT = 400;

/**
 * Carrusel principal usando la librería react-native-reanimated-carousel.
 * Aplica efecto parallax al deslizar, resalta el póster activo,
 * muestra un indicador visual mientras el usuario interactúa con él
 * y presenta título + puntuación de la película enfocada.
 */
export function FeaturedCarousel({ movies, onActiveIndexChange }) {
  const [activeIndex, setActiveIndex] = useState(0);
  const [isDragging, setIsDragging] = useState(false);

  if (!movies || movies.length === 0) {
    return null;
  }

  const activeMovie = movies[activeIndex];
  const visibleDots = Math.min(movies.length, 7);

  const handleSnapToItem = (index) => {
    setActiveIndex(index);
    if (typeof onActiveIndexChange === 'function') {
      onActiveIndexChange(index);
    }
  };

  return (
    <View style={styles.container}>
      <Carousel
        loop
        width={WINDOW_WIDTH}
        height={CAROUSEL_HEIGHT}
        data={movies}
        mode="parallax"
        modeConfig={{
          parallaxScrollingScale: 0.92,
          parallaxScrollingOffset: 75,
          parallaxAdjacentItemScale: 0.78,
        }}
        scrollAnimationDuration={500}
        onScrollStart={() => setIsDragging(true)}
        onScrollEnd={() => setIsDragging(false)}
        onSnapToItem={handleSnapToItem}
        renderItem={({ item, index }) => (
          <View style={styles.slide}>
            <PosterCard
              movie={item}
              width={POSTER_WIDTH}
              height={POSTER_HEIGHT}
              isActive={index === activeIndex}
            />
          </View>
        )}
      />

      {activeMovie ? (
        <View style={[styles.captionContainer, isDragging && styles.captionDragging]}>
          <Text style={styles.movieTitle} numberOfLines={1}>
            {activeMovie.title}
          </Text>
          <View style={styles.ratingBadge}>
            <Ionicons name="star" size={14} color="#F59E0B" />
            <Text style={styles.ratingValue}>
              {formatRating(activeMovie.vote_average)}
            </Text>
          </View>
        </View>
      ) : null}

      <View style={styles.dotsRow}>
        {Array.from({ length: visibleDots }).map((_, idx) => {
          const isCurrent = activeIndex % visibleDots === idx;
          return (
            <View
              key={idx}
              style={[
                styles.dot,
                isCurrent && styles.dotActive,
                isDragging && isCurrent && styles.dotDragging,
              ]}
            />
          );
        })}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    marginBottom: 14,
  },
  slide: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  captionContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    marginHorizontal: 24,
    marginTop: 2,
    gap: 8,
    opacity: 1,
  },
  captionDragging: {
    opacity: 0.65,
  },
  movieTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#111827',
    maxWidth: '75%',
  },
  ratingBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: 'rgba(17, 24, 39, 0.85)',
    paddingHorizontal: 8,
    paddingVertical: 3,
    borderRadius: 12,
    gap: 4,
  },
  ratingValue: {
    color: '#FFFFFF',
    fontSize: 13,
    fontWeight: '700',
  },
  dotsRow: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    marginTop: 10,
    gap: 6,
  },
  dot: {
    width: 7,
    height: 7,
    borderRadius: 4,
    backgroundColor: 'rgba(17, 24, 39, 0.25)',
  },
  dotActive: {
    width: 22,
    backgroundColor: '#111827',
  },
  dotDragging: {
    width: 28,
    backgroundColor: '#E11D48',
  },
});
