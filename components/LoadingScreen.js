import React from 'react';
import { ActivityIndicator, View } from 'react-native';
import styles from '../styles/appStyles';

export default function LoadingScreen() {
  return (
    <View style={styles.loadingScreen}>
      <ActivityIndicator size="large" color="#E5F5D5" />
    </View>
  );
}
