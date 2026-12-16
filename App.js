import React from 'react';
import { useEffect, useState } from 'react';
import { StatusBar, View } from 'react-native';
import { NavigationBar } from 'expo-navigation-bar';
import * as SplashScreen from 'expo-splash-screen';
import HomeContent from './components/HomeContent';
import LoadingScreen from './components/LoadingScreen';
import styles from './styles/appStyles';

SplashScreen.preventAutoHideAsync().catch(() => {});

export default function App() {
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    SplashScreen.hideAsync().catch(() => {});
    const timer = setTimeout(() => setIsLoading(false), 900);
    return () => clearTimeout(timer);
  }, []);

  return (
    <View style={styles.fundo}>
      <StatusBar hidden />
      <NavigationBar hidden />
      {isLoading ? <LoadingScreen /> : <HomeContent />}
    </View>
  );
}
