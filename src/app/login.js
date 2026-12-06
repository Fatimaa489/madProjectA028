import { useState } from 'react';
import { View, Text, ScrollView, Pressable, Alert, StyleSheet } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { router } from 'expo-router';
import AuthHeader from '../components/AuthHeader';
import FormInput from '../components/FormInput';
import AppButton from '../components/AppButton';
import { logIn } from '../data/auth';

export default function LoginScreen() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [errors, setErrors] = useState({});

  const handleLogin = () => {
    const newErrors = {};
    if (!email.trim().includes('@')) {
      newErrors.email = 'Please enter a valid email';
    }
    if (password === '') {
      newErrors.password = 'Please enter your password';
    }
    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors);
      return;
    }

    const loginErrors = logIn(email, password);
    if (loginErrors) {
      setErrors(loginErrors);
      return;
    }

    setErrors({});
    router.replace('/');
  };

  const handleForgot = () => {
    Alert.alert('Coming soon', 'Password reset will be added later.');
  };

  return (
    <SafeAreaView style={styles.container} edges={['top']}>
      <ScrollView
        contentContainerStyle={styles.content}
        keyboardShouldPersistTaps="handled"
        showsVerticalScrollIndicator={false}
      >
        <AuthHeader
          title="Welcome back"
          subtitle="Log in to lend, borrow and exchange books."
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
          placeholder="Enter your password"
          value={password}
          onChangeText={setPassword}
          secureTextEntry
          error={errors.password}
        />

        <Pressable onPress={handleForgot} style={styles.forgot}>
          <Text style={styles.forgotText}>Forgot password?</Text>
        </Pressable>

        <AppButton title="Log in" onPress={handleLogin} style={styles.button} />

        <View style={styles.footer}>
          <Text style={styles.footerText}>Don't have an account? </Text>
          <Pressable onPress={() => router.push('/signup')}>
            <Text style={styles.footerLink}>Sign up</Text>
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
  forgot: {
    alignSelf: 'flex-end',
    marginTop: 12,
  },
  forgotText: {
    fontSize: 14,
    fontWeight: '700',
    color: '#135A8A',
  },
  button: {
    marginTop: 24,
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