import React from 'react';
import { Text, View } from 'react-native';
import LoadingIndicator from './LoadingIndicator';
import styles from '../styles/appStyles.scss';

export default function HomeContent() {
  return (
    <View style={styles.content}>
      <Text style={styles.title}>Animes World</Text>
      <Text style={styles.eyebrow}>Explore o mundo dos animes e descubra seus personagens e histórias favoritos.</Text>
      <LoadingIndicator />
    </View>
  );
}
