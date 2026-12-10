import React from 'react';
import { FlatList, StyleSheet, Text, View } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { ActorChip } from './ActorChip';
import { formatBudget, formatRating } from '../utils/formatters';

/**
 * Muestra la ficha completa de la película: valoración, géneros,
 * sinopsis, presupuesto y listado horizontal de actores.
 */
export function MovieInfo({ movieFull, cast }) {
  const genresText = (movieFull.genres || [])
    .map((genre) => genre.name)
    .join(', ');

  return (
    <>
      <View style={styles.section}>
        <View style={styles.ratingRow}>
          <Ionicons name="star" color="#F59E0B" size={18} />
          <Text style={styles.ratingText}>
            {formatRating(movieFull.vote_average)}
          </Text>
          {genresText ? (
            <Text style={styles.genresText} numberOfLines={2}>
              • {genresText}
            </Text>
          ) : null}
        </View>

        <Text style={styles.heading}>Historia</Text>
        <Text style={styles.overview}>
          {movieFull.overview || 'Sin sinopsis disponible en español.'}
        </Text>

        <Text style={styles.heading}>Presupuesto</Text>
        <Text style={styles.budget}>{formatBudget(movieFull.budget)}</Text>
      </View>

      <View style={styles.castSection}>
        <Text style={[styles.heading, styles.castHeading]}>Reparto</Text>
        <FlatList
          data={cast}
          keyExtractor={(item, index) => `${item.id}-${index}`}
          renderItem={({ item }) => <ActorChip actor={item} />}
          horizontal
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={styles.castList}
        />
      </View>
    </>
  );
}

const styles = StyleSheet.create({
  section: {
    marginHorizontal: 20,
  },
  ratingRow: {
    flexDirection: 'row',
    alignItems: 'center',
    flexWrap: 'wrap',
    marginTop: 6,
  },
  ratingText: {
    marginLeft: 6,
    fontSize: 16,
    fontWeight: '600',
    color: '#111827',
  },
  genresText: {
    marginLeft: 8,
    fontSize: 15,
    color: '#4B5563',
    flexShrink: 1,
  },
  heading: {
    fontSize: 22,
    fontWeight: 'bold',
    marginTop: 14,
    marginBottom: 4,
    color: '#111827',
  },
  overview: {
    fontSize: 16,
    lineHeight: 22,
    color: '#374151',
  },
  budget: {
    fontSize: 18,
    color: '#1F2937',
  },
  castSection: {
    marginTop: 10,
    marginBottom: 80,
  },
  castHeading: {
    marginHorizontal: 20,
  },
  castList: {
    paddingVertical: 12,
    paddingRight: 20,
  },
});
