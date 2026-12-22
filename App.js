import React, { useEffect, useState } from 'react';
import { StatusBar, View } from 'react-native';
import * as SecureStore from 'expo-secure-store';
import { NavigationBar } from 'expo-navigation-bar';
import * as SplashScreen from 'expo-splash-screen';
import AuthScreen from './components/AuthScreen';
import HomeContent from './components/HomeContent';
import MainScreen from './components/MainScreen';
import { getProfile, registerAccount, saveProfileAvatar, signIn, signOut } from './services/authApi';
import styles from './styles/appStyles';

const SESSION_TOKEN_KEY = 'animes-world-session-token';

SplashScreen.preventAutoHideAsync().catch(() => {});

export default function App() {
  const [isLoading, setIsLoading] = useState(true);
  const [isAuthLoading, setIsAuthLoading] = useState(true);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [sessionToken, setSessionToken] = useState(null);
  const [user, setUser] = useState(null);
  const [authError, setAuthError] = useState('');

  useEffect(() => {
    SplashScreen.hideAsync().catch(() => {});
    const timer = setTimeout(() => setIsLoading(false), 700);
    return () => clearTimeout(timer);
  }, []);

  useEffect(() => {
    let isMounted = true;

    async function restoreSession() {
      try {
        const storedToken = await SecureStore.getItemAsync(SESSION_TOKEN_KEY);
        if (!storedToken) return;

        try {
          const profile = await getProfile(storedToken);
          if (isMounted) {
            setSessionToken(storedToken);
            setUser(profile);
          }
        } catch (error) {
          if (error.status === 401) await SecureStore.deleteItemAsync(SESSION_TOKEN_KEY);
          else if (isMounted) setAuthError(error.message);
        }
      } catch {
        if (isMounted) setAuthError('Não foi possível abrir a sessão salva neste aparelho.');
      } finally {
        if (isMounted) setIsAuthLoading(false);
      }
    }

    restoreSession();
    return () => { isMounted = false; };
  }, []);

  async function acceptSession(session) {
    try {
      await SecureStore.setItemAsync(SESSION_TOKEN_KEY, session.token);
    } catch {
      await signOut(session.token).catch(() => {});
      throw new Error('Não foi possível guardar a sessão segura neste aparelho.');
    }
    setSessionToken(session.token);
    setUser(session.user);
    setAuthError('');
  }

  async function handleLogin(credentials) {
    setIsSubmitting(true);
    setAuthError('');
    try {
      await acceptSession(await signIn(credentials));
    } catch (error) {
      setAuthError(error.message);
    } finally {
      setIsSubmitting(false);
    }
  }

  async function handleRegister(details) {
    setIsSubmitting(true);
    setAuthError('');
    try {
      await acceptSession(await registerAccount(details));
    } catch (error) {
      setAuthError(error.message);
    } finally {
      setIsSubmitting(false);
    }
  }

  async function handleSaveAvatar(image) {
    if (!sessionToken) throw new Error('Entre novamente para alterar a foto.');
    setUser(await saveProfileAvatar(sessionToken, image));
  }

  async function handleSignOut() {
    setIsSubmitting(true);
    try {
      if (sessionToken) await signOut(sessionToken);
    } catch {
      // A sessão local ainda é apagada quando a API está indisponível.
    } finally {
      await SecureStore.deleteItemAsync(SESSION_TOKEN_KEY).catch(() => {});
      setSessionToken(null);
      setUser(null);
      setIsSubmitting(false);
    }
  }

  return (
    <View style={styles.fundo}>
      <StatusBar hidden />
      <NavigationBar hidden />
      {isLoading || isAuthLoading ? <HomeContent /> : user ? (
        <MainScreen user={user} sessionToken={sessionToken} loading={isSubmitting} onSaveAvatar={handleSaveAvatar} onSignOut={handleSignOut} />
      ) : (
        <AuthScreen error={authError} loading={isSubmitting} onClearError={() => setAuthError('')} onLogin={handleLogin} onRegister={handleRegister} />
      )}
    </View>
  );
}
