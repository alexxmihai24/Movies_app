import React, { useContext, useEffect } from 'react';
import {
  ActivityIndicator,
  ScrollView,
  StyleSheet,
  Text,
  View,
} from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { AnimatedGradientBg } from '../components/AnimatedGradientBg';
import { FeaturedCarousel } from '../components/FeaturedCarousel';
import { MovieRow } from '../components/MovieRow';
import { ThemeGradientContext } from '../context/ThemeGradientContext';
import { useCatalogMovies } from '../hooks/useCatalogMovies';
import { getPaletteForMovie } from '../utils/themePalette';

/**
 * Pantalla principal: muestra el carrusel de cartelera con fondo degradado dinámico
 * y los sliders horizontales de Populares, Mejor valoradas y Próximos estrenos.
 */
export function HomeScreen() {
  const {
    nowPlaying,
    popular,
    topRated,
    upcoming,
    loading,
    loadingMoreUpcoming,
    loadMoreUpcoming,
    error,
  } = useCatalogMovies();
  const { top } = useSafeAreaInsets();
  const { updateCurrentColors } = useContext(ThemeGradientContext);

  const applyMovieTheme = (index) => {
    const selectedMovie = nowPlaying[index];
    if (!selectedMovie) return;
    const palette = getPaletteForMovie(selectedMovie);
    updateCurrentColors(palette);
  };

  useEffect(() => {
    if (nowPlaying.length > 0) {
      applyMovieTheme(0);
    }
  }, [nowPlaying]);

  if (loading) {
    return (
      <View style={styles.centered}>
        <ActivityIndicator color="#E11D48" size="large" />
      </View>
    );
  }

  if (error) {
    return (
      <View style={styles.centered}>
        <Text style={styles.errorText}>{error}</Text>
      </View>
    );
  }

  return (
    <AnimatedGradientBg>
      <ScrollView showsVerticalScrollIndicator={false}>
        <View style={{ marginTop: top + 16, paddingBottom: 24 }}>
          <FeaturedCarousel
            movies={nowPlaying}
            onActiveIndexChange={applyMovieTheme}
          />

          <MovieRow title="Populares" movies={popular} />
          <MovieRow title="Mejor valoradas" movies={topRated} />
          <MovieRow
            title="Próximos estrenos"
            movies={upcoming}
            onEndReached={loadMoreUpcoming}
            isLoadingMore={loadingMoreUpcoming}
          />
        </View>
      </ScrollView>
    </AnimatedGradientBg>
  );
}

const styles = StyleSheet.create({
  centered: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 24,
  },
  errorText: {
    fontSize: 16,
    color: '#B91C1C',
    textAlign: 'center',
  },
});
