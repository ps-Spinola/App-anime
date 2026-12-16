import React from 'react';
import { StatusBar, View } from 'react-native';
import { NavigationBar } from 'expo-navigation-bar';
import PixelWorld from './components/PixelWorld';
import HomeContent from './components/HomeContent';
import styles from './styles/appStyles';

export default function App() {
  return (
    <View style={styles.screen}>
      <StatusBar hidden />
      <NavigationBar hidden />
      <PixelWorld />
      <HomeContent />
    </View>
  );
}
