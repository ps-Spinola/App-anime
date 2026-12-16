import React from 'react';
import { Text, View } from 'react-native';
import LoadingIndicator from './LoadingIndicator';
import styles from '../styles/appStyles';

export default function HomeContent() {
  return (
    <View style={styles.content}>
      <Text style={styles.subtitle}>ANIME</Text>
      <Text style={styles.title}>Anime World</Text>
      <Text style={styles.eyebrow}>Explore the world of anime and discover your favorite characters and stories.</Text>
      <LoadingIndicator />
    </View>
  );
}
