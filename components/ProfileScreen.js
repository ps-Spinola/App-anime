import React, { useState } from 'react';
import { ActivityIndicator, Image, Pressable, ScrollView, Text, View } from 'react-native';
import * as ImagePicker from 'expo-image-picker';
import { ImageManipulator, SaveFormat } from 'expo-image-manipulator';
import styles from '../styles/authStyles';

export default function ProfileScreen({ user, loading, onSaveAvatar, onSignOut }) {
  const [photoLoading, setPhotoLoading] = useState(false);
  const [pageError, setPageError] = useState('');

  async function choosePhoto() {
    setPageError('');
    try {
      const selection = await ImagePicker.launchImageLibraryAsync({
        mediaTypes: ['images'],
        allowsEditing: true,
        aspect: [1, 1],
        quality: 0.8,
      });
      if (selection.canceled || !selection.assets?.[0]) return;

      setPhotoLoading(true);
      const imageContext = ImageManipulator.manipulate(selection.assets[0].uri, { maxWidth: 512, maxHeight: 512 });
      const renderedImage = await imageContext.renderAsync();
      const photo = await renderedImage.saveAsync({
        format: SaveFormat.JPEG,
        compress: 0.72,
        base64: true,
      });
      if (!photo.base64) throw new Error('Não foi possível processar essa imagem.');
      await onSaveAvatar({ mimeType: 'image/jpeg', base64: photo.base64 });
    } catch (error) {
      setPageError(error.message || 'Não foi possível salvar a foto.');
    } finally {
      setPhotoLoading(false);
    }
  }

  return (
    <ScrollView contentContainerStyle={styles.profileScroll}>
      <Text style={styles.profileEyebrow}>SUA CONTA</Text>
      <Text style={styles.profileTitle}>Perfil</Text>

      <View style={styles.profileCard}>
        <Pressable
          accessibilityRole="button"
          accessibilityLabel="Escolher foto de perfil"
          disabled={photoLoading}
          onPress={choosePhoto}
          style={styles.avatarPicker}
        >
          {photoLoading ? <ActivityIndicator color="#F6C96B" /> : user.avatar ? (
            <Image source={{ uri: user.avatar }} style={styles.profileAvatar} />
          ) : <Text style={styles.avatarFallback}>{user.firstName?.[0]?.toUpperCase() || 'A'}</Text>}
        </Pressable>
        <Pressable accessibilityRole="button" disabled={photoLoading} onPress={choosePhoto} style={styles.photoButton}>
          <Text style={styles.photoButtonText}>{photoLoading ? 'Salvando foto...' : 'Escolher foto'}</Text>
        </Pressable>

        <View style={styles.profileDivider} />
        <ProfileField label="Nome" value={user.firstName} />
        <ProfileField label="Sobrenome" value={user.lastName} />
        <ProfileField label="E-mail" value={user.email} />
        {pageError ? <Text accessibilityRole="alert" style={styles.error}>{pageError}</Text> : null}
      </View>

      <Pressable accessibilityRole="button" disabled={loading} onPress={onSignOut} style={styles.signOutButton}>
        <Text style={styles.signOutText}>{loading ? 'Saindo...' : 'Sair da conta'}</Text>
      </Pressable>
    </ScrollView>
  );
}

function ProfileField({ label, value }) {
  return (
    <View style={styles.profileField}>
      <Text style={styles.profileLabel}>{label}</Text>
      <Text selectable style={styles.profileValue}>{value}</Text>
    </View>
  );
}
