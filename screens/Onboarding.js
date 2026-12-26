import { useState } from 'react';
import {
  Image,
  KeyboardAvoidingView,
  Platform,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  View,
} from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { typography } from '../utils/typography';
import { isValidEmail, isValidName } from '../utils/validation';

export default function Onboarding({ onComplete }) {
  const insets = useSafeAreaInsets();
  const [firstName, setFirstName] = useState('');
  const [email, setEmail] = useState('');

  const isFormValid = isValidName(firstName) && isValidEmail(email);

  return (
    <KeyboardAvoidingView
      style={styles.container}
      behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
    >
      <View style={[styles.header, { paddingTop: insets.top + 15 }]}>
        <Image
          source={require('../assets/Logo.png')}
          style={styles.logo}
          resizeMode="contain"
          accessibilityLabel="Little Lemon logo"
        />
      </View>

      <ScrollView
        contentContainerStyle={styles.scrollContent}
        keyboardShouldPersistTaps="handled"
      >
        <View style={styles.body}>
          <Text style={styles.title}>Let us get to know you</Text>
          <View>
            <Text style={styles.label}>First Name</Text>
            <TextInput
              style={styles.input}
              value={firstName}
              onChangeText={setFirstName}
              accessibilityLabel="First Name"
            />
            <Text style={styles.label}>Email</Text>
            <TextInput
              style={styles.input}
              value={email}
              onChangeText={setEmail}
              keyboardType="email-address"
              autoCapitalize="none"
              autoCorrect={false}
              accessibilityLabel="Email"
            />
          </View>
        </View>

        <View style={[styles.footer, { paddingBottom: insets.bottom + 30 }]}>
          <Pressable
            style={[styles.button, !isFormValid && styles.buttonDisabled]}
            disabled={!isFormValid}
            onPress={() =>
              onComplete({ firstName: firstName.trim(), email: email.trim() })
            }
            accessibilityRole="button"
          >
            <Text style={styles.buttonText}>Next</Text>
          </Pressable>
        </View>
      </ScrollView>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#EDEFEE' },
  header: {
    paddingBottom: 15,
    alignItems: 'center',
    backgroundColor: '#DEE3E9',
  },
  logo: { width: 185, height: 40 },
  scrollContent: { flexGrow: 1 },
  body: {
    flexGrow: 1,
    justifyContent: 'space-between',
    paddingVertical: 40,
    paddingHorizontal: 40,
    backgroundColor: '#CBD2D9',
  },
  title: {
    ...typography.subtitle,
    textAlign: 'center',
    color: '#333333',
    marginBottom: 24,
  },
  label: {
    ...typography.lead,
    textAlign: 'center',
    color: '#333333',
    marginBottom: 8,
  },
  input: {
    ...typography.input,
    height: 48,
    borderWidth: 2,
    borderColor: '#495E57',
    borderRadius: 8,
    paddingHorizontal: 12,
    marginBottom: 16,
    color: '#333333',
  },
  footer: { padding: 30, alignItems: 'flex-end' },
  button: {
    paddingVertical: 10,
    paddingHorizontal: 32,
    borderRadius: 8,
    backgroundColor: '#F4CE14',
  },
  buttonDisabled: { backgroundColor: '#CBD2D9' },
  buttonText: { ...typography.lead, color: '#495E57' },
});
