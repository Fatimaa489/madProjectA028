import { useState } from 'react';
import { View, Text, ScrollView, Pressable, Alert, StyleSheet } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { router } from 'expo-router';
import AuthHeader from '../components/AuthHeader';
import FormInput from '../components/FormInput';
import AppButton from '../components/AppButton';
import { signUp } from '../data/auth';

export default function SignupScreen() {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirm, setConfirm] = useState('');
  const [errors, setErrors] = useState({});

  const goToLogin = () => {
    if (router.canGoBack()) {
      router.back();
    } else {
      router.replace('/login');
    }
  };

  const handleSignup = () => {
    const newErrors = {};
    if (name.trim() === '') {
      newErrors.name = 'Please enter your name';
    }
    if (!email.trim().includes('@')) {
      newErrors.email = 'Please enter a valid email';
    }
    if (password.length < 6) {
      newErrors.password = 'Password must be at least 6 characters';
    }
    if (confirm !== password) {
      newErrors.confirm = 'Passwords do not match';
    }
    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors);
      return;
    }

    const signupErrors = signUp(name, email, password);
    if (signupErrors) {
      setErrors(signupErrors);
      return;
    }

    setErrors({});
    Alert.alert(
      'Account created',
      `Welcome, ${name.trim()}! Please log in to continue.`,
      [{ text: 'OK', onPress: goToLogin }]
    );
  };

  return (
    <SafeAreaView style={styles.container} edges={['top']}>
      <ScrollView
        contentContainerStyle={styles.content}
        keyboardShouldPersistTaps="handled"
        showsVerticalScrollIndicator={false}
      >
        <AuthHeader
          title="Create account"
          subtitle="Join students near you and start sharing books."
        />

        <FormInput
          icon="person-outline"
          label="Full name"
          placeholder="e.g. Ayesha Khan"
          value={name}
          onChangeText={setName}
          error={errors.name}
        />
        <FormInput
          icon="mail-outline"
          label="Email"
          placeholder="e.g. ayesha@gmail.com"
          value={email}
          onChangeText={setEmail}
          keyboardType="email-address"
          autoCapitalize="none"
          error={errors.email}
        />
        <FormInput
          icon="lock-closed-outline"
          label="Password"
          placeholder="At least 6 characters"
          value={password}
          onChangeText={setPassword}
          secureTextEntry
          error={errors.password}
        />
        <FormInput
          icon="shield-checkmark-outline"
          label="Confirm password"
          placeholder="Type your password again"
          value={confirm}
          onChangeText={setConfirm}
          secureTextEntry
          error={errors.confirm}
        />

        <AppButton
          title="Create account"
          onPress={handleSignup}
          style={styles.button}
        />

        <View style={styles.footer}>
          <Text style={styles.footerText}>Already have an account? </Text>
          <Pressable onPress={goToLogin}>
            <Text style={styles.footerLink}>Log in</Text>
          </Pressable>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F3F7FC',
  },
  content: {
    padding: 16,
    paddingBottom: 40,
  },
  button: {
    marginTop: 28,
  },
  footer: {
    flexDirection: 'row',
    justifyContent: 'center',
    marginTop: 24,
  },
  footerText: {
    fontSize: 14,
    color: '#5C6280',
  },
  footerLink: {
    fontSize: 14,
    fontWeight: '800',
    color: '#26305F',
  },
});