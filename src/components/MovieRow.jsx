import React from 'react';
import {
  ActivityIndicator,
  FlatList,
  StyleSheet,
  Text,
  View,
} from 'react-native';
import { PosterCard } from './PosterCard';

/**
 * Fila horizontal de películas para una categoría concreta.
 * Soporta scroll infinito opcional mediante onEndReached e isLoadingMore.
 */
export function MovieRow({
  title,
  movies,
  onEndReached,
  isLoadingMore = false,
}) {
  return (
    <View style={[styles.container, { height: title ? 260 : 220 }]}>
      {title ? <Text style={styles.sectionTitle}>{title}</Text> : null}

      <FlatList
        data={movies}
        keyExtractor={(item) => String(item.id)}
        renderItem={({ item }) => (
          <PosterCard movie={item} width={140} height={200} />
        )}
        horizontal
        showsHorizontalScrollIndicator={false}
        contentContainerStyle={styles.listContent}
        onEndReached={onEndReached}
        onEndReachedThreshold={0.4}
        ListFooterComponent={
          isLoadingMore ? (
            <View style={styles.footerLoader}>
              <ActivityIndicator size="small" color="#E11D48" />
            </View>
          ) : null
        }
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    marginBottom: 8,
  },
  sectionTitle: {
    fontSize: 26,
    fontWeight: 'bold',
    marginLeft: 14,
    marginBottom: 8,
    color: '#111827',
  },
  listContent: {
    paddingHorizontal: 8,
  },
  footerLoader: {
    width: 64,
    height: 200,
    justifyContent: 'center',
    alignItems: 'center',
  },
});
