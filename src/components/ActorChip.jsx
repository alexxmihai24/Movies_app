import React from 'react';
import { Image, StyleSheet, Text, View } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { getImageUrl } from '../services/tmdbService';

/**
 * Tarjeta compacta de un actor/actriz del reparto.
 */
export function ActorChip({ actor }) {
  const profileUri = getImageUrl(actor.profile_path);

  return (
    <View style={styles.card}>
      {profileUri ? (
        <Image source={{ uri: profileUri }} style={styles.avatar} />
      ) : (
        <View style={styles.avatarFallback}>
          <Ionicons name="person-outline" size={24} color="#6B7280" />
        </View>
      )}

      <View style={styles.info}>
        <Text style={styles.name} numberOfLines={1}>
          {actor.name}
        </Text>
        <Text style={styles.character} numberOfLines={1}>
          {actor.character || 'Sin personaje'}
        </Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#FFFFFF',
    borderRadius: 12,
    height: 58,
    marginLeft: 18,
    paddingRight: 16,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 6 },
    shadowOpacity: 0.18,
    shadowRadius: 6,
    elevation: 6,
  },
  avatar: {
    width: 58,
    height: 58,
    borderRadius: 12,
  },
  avatarFallback: {
    width: 58,
    height: 58,
    borderRadius: 12,
    backgroundColor: '#E5E7EB',
    justifyContent: 'center',
    alignItems: 'center',
  },
  info: {
    marginLeft: 10,
    maxWidth: 180,
  },
  name: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#111827',
  },
  character: {
    fontSize: 14,
    color: '#6B7280',
  },
});
