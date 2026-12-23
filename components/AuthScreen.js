import React, { useState } from 'react';
import { ActivityIndicator, KeyboardAvoidingView, Platform, Pressable, ScrollView, Text, TextInput, View } from 'react-native';
import styles from '../styles/authStyles';

const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function AuthField({ label, value, onChangeText, ...inputProps }) {
  return (
    <View style={styles.field}>
      <Text style={styles.fieldLabel}>{label}</Text>
      <TextInput
        accessibilityLabel={label}
        autoCorrect={false}
        placeholderTextColor="#8E8C9D"
        style={styles.input}
        value={value}
        onChangeText={onChangeText}
        {...inputProps}
      />
    </View>
  );
}

export default function AuthScreen({ error, loading, onClearError, onLogin, onRegister }) {
  const [mode, setMode] = useState('login');
  const [firstName, setFirstName] = useState('');
  const [lastName, setLastName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [validationError, setValidationError] = useState('');
  const passwordRequirements = [
    { label: 'No mínimo 8 caracteres', met: password.length >= 8 },
    { label: 'Uma letra maiúscula', met: /[A-Z]/.test(password) },
    { label: 'Uma letra minúscula', met: /[a-z]/.test(password) },
    { label: 'Um número', met: /[0-9]/.test(password) },
    { label: 'Um caractere especial', met: /[^A-Za-z0-9\s]/.test(password) },
  ];

  function changeMode(nextMode) {
    setMode(nextMode);
    setValidationError('');
    onClearError();
  }

  async function submit() {
    setValidationError('');
    const normalizedEmail = email.trim().toLowerCase();
    if (!emailPattern.test(normalizedEmail)) {
      setValidationError('Informe um e-mail válido.');
      return;
    }
    if (!password) {
      setValidationError('Informe sua senha.');
      return;
    }

    if (mode === 'register') {
      if (!firstName.trim() || !lastName.trim()) {
        setValidationError('Preencha seu nome e sobrenome.');
        return;
      }
      if (!passwordRequirements.every((requirement) => requirement.met)) {
        setValidationError('Use 8 ou mais caracteres, com maiúscula, minúscula, número e símbolo.');
        return;
      }
      if (password !== confirmPassword) {
        setValidationError('As senhas não são iguais.');
        return;
      }
      await onRegister({
        firstName: firstName.trim(),
        lastName: lastName.trim(),
        email: normalizedEmail,
        password,
      });
      return;
    }

    await onLogin({ email: normalizedEmail, password });
  }

  const isRegistering = mode === 'register';

  return (
    <KeyboardAvoidingView
      style={styles.screen}
      behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
      keyboardVerticalOffset={Platform.OS === 'ios' ? 24 : 0}
    >
      <ScrollView
        contentContainerStyle={styles.scroll}
        keyboardShouldPersistTaps="handled"
        keyboardDismissMode={Platform.OS === 'ios' ? 'interactive' : 'on-drag'}
        nestedScrollEnabled
      >
        <View style={styles.brandBlock}>
          <Text style={styles.brand}>Animes World</Text>
          <Text style={styles.subtitle}>Entre para continuar sua jornada.</Text>
        </View>

        <View style={styles.card}>
          <View style={styles.modeSwitch}>
            <Pressable
              accessibilityRole="tab"
              accessibilityState={{ selected: !isRegistering }}
              onPress={() => changeMode('login')}
              style={[styles.modeButton, !isRegistering && styles.modeButtonActive]}
            >
              <Text style={[styles.modeText, !isRegistering && styles.modeTextActive]}>Entrar</Text>
            </Pressable>
            <Pressable
              accessibilityRole="tab"
              accessibilityState={{ selected: isRegistering }}
              onPress={() => changeMode('register')}
              style={[styles.modeButton, isRegistering && styles.modeButtonActive]}
            >
              <Text style={[styles.modeText, isRegistering && styles.modeTextActive]}>Criar conta</Text>
            </Pressable>
          </View>

          <Text style={styles.formTitle}>{isRegistering ? 'Crie sua conta' : 'Bem-vindo de volta'}</Text>
          <Text style={styles.formSubtitle}>{isRegistering ? 'Preencha seus dados para começar.' : 'Acesse sua conta com e-mail e senha.'}</Text>

          {isRegistering && <>
            <AuthField label="Nome" value={firstName} onChangeText={setFirstName} autoCapitalize="words" returnKeyType="next" />
            <AuthField label="Sobrenome" value={lastName} onChangeText={setLastName} autoCapitalize="words" returnKeyType="next" />
          </>}

          <AuthField
            label="E-mail"
            value={email}
            onChangeText={setEmail}
            autoCapitalize="none"
            keyboardType="email-address"
            textContentType="emailAddress"
            autoComplete="email"
            returnKeyType="next"
          />
          <AuthField
            label="Senha"
            value={password}
            onChangeText={setPassword}
            secureTextEntry={!showPassword}
            textContentType={isRegistering ? 'newPassword' : 'password'}
            autoComplete={isRegistering ? 'new-password' : 'current-password'}
            returnKeyType={isRegistering ? 'next' : 'done'}
          />
          {isRegistering && <View style={styles.passwordRules}>
            {passwordRequirements.map((requirement) => (
              <View key={requirement.label} accessible accessibilityRole="checkbox" accessibilityState={{ checked: requirement.met }} style={styles.passwordRuleRow}>
                <View style={[styles.passwordRuleCheckbox, requirement.met && styles.passwordRuleCheckboxChecked]}>
                  {requirement.met ? <Text style={styles.passwordRuleCheck}>✓</Text> : null}
                </View>
                <Text style={[styles.passwordRuleText, requirement.met && styles.passwordRuleTextMet]}>{requirement.label}</Text>
              </View>
            ))}
          </View>}
          {isRegistering && <AuthField
            label="Confirme a senha"
            value={confirmPassword}
            onChangeText={setConfirmPassword}
            secureTextEntry={!showPassword}
            textContentType="newPassword"
            autoComplete="new-password"
            returnKeyType="done"
          />}

          <Pressable
            accessibilityRole="button"
            accessibilityState={{ selected: showPassword }}
            onPress={() => setShowPassword((visible) => !visible)}
            style={styles.showPasswordButton}
          >
            <Text style={styles.showPasswordText}>{showPassword ? 'Ocultar senha' : 'Mostrar senha'}</Text>
          </Pressable>

          {(validationError || error) && <Text accessibilityRole="alert" style={styles.error}>{validationError || error}</Text>}

          <Pressable
            accessibilityRole="button"
            accessibilityState={{ disabled: loading }}
            disabled={loading}
            onPress={submit}
            style={[styles.submitButton, loading && styles.submitButtonDisabled]}
          >
            {loading ? <ActivityIndicator color="#FFFFFF" /> : <Text style={styles.submitButtonText}>{isRegistering ? 'Criar conta' : 'Entrar'}</Text>}
          </Pressable>

        </View>
      </ScrollView>
    </KeyboardAvoidingView>
  );
}
