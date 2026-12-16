import React from 'react';
import { ActivityIndicator } from 'react-native';
import styles from '../styles/appStyles';

export default function LoadingIndicator() {
  return <ActivityIndicator size="large" color="#E5F5D5" style={styles.loadingIndicator} />;
}
