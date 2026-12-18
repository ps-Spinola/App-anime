import React, { useEffect, useState } from 'react';
import { StatusBar, View } from 'react-native';
import { NavigationBar } from 'expo-navigation-bar';
import * as SplashScreen from 'expo-splash-screen';
import HomeContent from './components/HomeContent';
import MainScreen from './components/MainScreen';
import styles from './styles/appStyles.scss';

SplashScreen.preventAutoHideAsync().catch(() => {});

export default function App() {
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    SplashScreen.hideAsync().catch(() => {});
    const timer = setTimeout(() => setIsLoading(false), 700);
    return () => clearTimeout(timer);
  }, []);

  return (
    <View style={styles.fundo}>
      <StatusBar hidden />
      <NavigationBar hidden />
      {isLoading ? <HomeContent /> : <MainScreen />}
    </View>
  );
}
