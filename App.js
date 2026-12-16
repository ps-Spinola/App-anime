import React from 'react';
import { useEffect } from 'react';
import { StatusBar, View } from 'react-native';
import { NavigationBar } from 'expo-navigation-bar';
import * as SplashScreen from 'expo-splash-screen';
import HomeContent from './components/HomeContent';
import styles from './styles/appStyles';

SplashScreen.preventAutoHideAsync().catch(() => {});

export default function App() {
  useEffect(() => {
    SplashScreen.hideAsync().catch(() => {});
  }, []);

  return (
    <View style={styles.fundo}>
      <StatusBar hidden />
      <NavigationBar hidden />
      <HomeContent />
    </View>
  );
}
