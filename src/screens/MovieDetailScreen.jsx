import React from 'react';
import {
  ActivityIndicator,
  Dimensions,
  Image,
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { MovieInfo } from '../components/MovieInfo';
import { useMovieInfo } from '../hooks/useMovieInfo';
import { getImageUrl } from '../services/tmdbService';

const SCREEN_HEIGHT = Dimensions.get('screen').height;

/**
 * Pantalla de detalle de una película seleccionada.
 * Recibe la película por parámetros de navegación y carga sus detalles y reparto.
 */
export function MovieDetailScreen({ route, navigation }) {
  const { movie } = route.params;
  const { top } = useSafeAreaInsets();
  const posterUri = getImageUrl(movie.poster_path);

  const { loading, movieFull, cast, error } = useMovieInfo(movie.id);

  return (
    <ScrollView style={styles.screen} showsVerticalScrollIndicator={false}>
      <View style={styles.posterContainer}>
        <View style={styles.posterMask}>
          {posterUri ? (
            <Image
              source={{ uri: posterUri }}
              style={styles.posterImage}
              resizeMode="cover"
            />
          ) : (
            <View style={styles.posterFallback} />
          )}
        </View>
      </View>

      <View style={styles.titleBlock}>
        <Text style={styles.originalTitle}>{movie.original_title}</Text>
        <Text style={styles.mainTitle}>{movie.title}</Text>
      </View>

      {loading ? (
        <ActivityIndicator
          size={36}
          color="#6B7280"
          style={styles.loader}
        />
      ) : error || !movieFull ? (
        <Text style={styles.errorText}>
          {error || 'No se pudo cargar la información de la película.'}
        </Text>
      ) : (
        <MovieInfo movieFull={movieFull} cast={cast} />
      )}

      <TouchableOpacity
        onPress={() => navigation.goBack()}
        activeOpacity={0.75}
        style={[styles.backButton, { top: top + 12 }]}
      >
        <Ionicons name="arrow-back-outline" size={34} color="#FFFFFF" />
      </TouchableOpacity>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  screen: {
    flex: 1,
    backgroundColor: '#FFFFFF',
  },
  posterContainer: {
    width: '100%',
    height: SCREEN_HEIGHT * 0.68,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 10 },
    shadowOpacity: 0.25,
    shadowRadius: 8,
    elevation: 9,
    borderBottomEndRadius: 26,
    borderBottomStartRadius: 26,
  },
  posterMask: {
    flex: 1,
    overflow: 'hidden',
    borderBottomEndRadius: 26,
    borderBottomStartRadius: 26,
    backgroundColor: '#1E293B',
  },
  posterImage: {
    flex: 1,
  },
  posterFallback: {
    flex: 1,
    backgroundColor: '#334155',
  },
  titleBlock: {
    marginHorizontal: 20,
    marginTop: 20,
  },
  originalTitle: {
    fontSize: 15,
    color: '#6B7280',
  },
  mainTitle: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#111827',
    marginTop: 2,
  },
  loader: {
    marginTop: 24,
  },
  errorText: {
    marginHorizontal: 20,
    marginTop: 20,
    color: '#B91C1C',
    fontSize: 15,
  },
  backButton: {
    position: 'absolute',
    left: 14,
    zIndex: 10,
    backgroundColor: 'rgba(0, 0, 0, 0.45)',
    borderRadius: 24,
    padding: 6,
  },
});
