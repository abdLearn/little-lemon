import { useState } from 'react';
import {
  Alert,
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
import { Checkbox } from 'expo-checkbox';
import * as ImagePicker from 'expo-image-picker';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import Avatar from '../components/Avatar';
import {
  formatPhone,
  isValidEmail,
  isValidName,
  isValidPhone,
} from '../utils/validation';

const NOTIFICATIONS = [
  { key: 'orderStatuses', label: 'Order statuses' },
  { key: 'passwordChanges', label: 'Password changes' },
  { key: 'specialOffers', label: 'Special offers' },
  { key: 'newsletter', label: 'Newsletter' },
];

function Field({ label, error, ...inputProps }) {
  return (
    <View style={styles.field}>
      <Text style={styles.label}>{label}</Text>
      <TextInput
        style={[styles.input, error && styles.inputError]}
        accessibilityLabel={label}
        {...inputProps}
      />
      {error ? <Text style={styles.error}>{error}</Text> : null}
    </View>
  );
}

export default function Profile({ profile, onSave, onLogOut }) {
  const insets = useSafeAreaInsets();
  const [form, setForm] = useState(profile);

  const updateField = (key, value) =>
    setForm((current) => ({ ...current, [key]: value }));

  const toggleNotification = (key) =>
    setForm((current) => ({
      ...current,
      notifications: {
        ...current.notifications,
        [key]: !current.notifications[key],
      },
    }));

  const errors = {
    firstName: !isValidName(form.firstName) && 'Enter a name using only letters',
    lastName:
      form.lastName.trim() !== '' &&
      !isValidName(form.lastName) &&
      'Use only letters',
    email: !isValidEmail(form.email) && 'Enter a valid email',
    phone:
      form.phone !== '' &&
      !isValidPhone(form.phone) &&
      'Enter a valid US phone number',
  };
  const isFormValid = !Object.values(errors).some(Boolean);

  const pickImage = async () => {
    try {
      const result = await ImagePicker.launchImageLibraryAsync({
        mediaTypes: ['images'],
        quality: 0.7,
      });
      if (!result.canceled) {
        updateField('avatar', result.assets[0].uri);
      }
    } catch (error) {
      console.warn('Could not open the image', error);
      Alert.alert('Error', 'The image could not be opened.');
    }
  };

  const saveChanges = () => {
    const changes = {
      ...form,
      firstName: form.firstName.trim(),
      lastName: form.lastName.trim(),
      email: form.email.trim(),
    };
    onSave(changes);
  };

  return (
    <KeyboardAvoidingView
      style={styles.container}
      behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
    >
      <View style={[styles.header, { paddingTop: insets.top + 10 }]}>
        <Pressable
          style={styles.backButton}
          disabled
          accessibilityRole="button"
          accessibilityLabel="Back"
        >
          <Text style={styles.backArrow}>←</Text>
        </Pressable>
        <Image
          source={require('../assets/Logo.png')}
          style={styles.logo}
          resizeMode="contain"
          accessibilityLabel="Little Lemon logo"
        />
        <Avatar
          uri={profile.avatar}
          firstName={profile.firstName}
          lastName={profile.lastName}
          size={44}
        />
      </View>

      <ScrollView
        contentContainerStyle={[
          styles.content,
          { paddingBottom: insets.bottom + 24 },
        ]}
        keyboardShouldPersistTaps="handled"
      >
        <Text style={styles.sectionTitle}>Personal information</Text>

        <Text style={styles.label}>Avatar</Text>
        <View style={styles.avatarRow}>
          <Avatar
            uri={form.avatar}
            firstName={form.firstName}
            lastName={form.lastName}
            size={80}
          />
          <Pressable
            style={[styles.button, styles.primaryButton]}
            onPress={pickImage}
            accessibilityRole="button"
          >
            <Text style={styles.primaryButtonText}>Change</Text>
          </Pressable>
          <Pressable
            style={[styles.button, styles.secondaryButton]}
            onPress={() => updateField('avatar', null)}
            accessibilityRole="button"
          >
            <Text style={styles.secondaryButtonText}>Remove</Text>
          </Pressable>
        </View>

        <Field
          label="First name"
          value={form.firstName}
          onChangeText={(value) => updateField('firstName', value)}
          error={errors.firstName}
        />
        <Field
          label="Last name"
          value={form.lastName}
          onChangeText={(value) => updateField('lastName', value)}
          error={errors.lastName}
        />
        <Field
          label="Email"
          value={form.email}
          onChangeText={(value) => updateField('email', value)}
          error={errors.email}
          keyboardType="email-address"
          autoCapitalize="none"
          autoCorrect={false}
        />
        <Field
          label="Phone number"
          value={form.phone}
          onChangeText={(value) => updateField('phone', formatPhone(value))}
          error={errors.phone}
          keyboardType="phone-pad"
          placeholder="(217) 555-0113"
          placeholderTextColor="#8A9490"
        />

        <Text style={styles.sectionTitle}>Email notifications</Text>
        {NOTIFICATIONS.map(({ key, label }) => (
          <Pressable
            key={key}
            style={styles.checkboxRow}
            onPress={() => toggleNotification(key)}
          >
            <Checkbox
              value={form.notifications[key]}
              onValueChange={() => toggleNotification(key)}
              color={form.notifications[key] ? '#495E57' : undefined}
              accessibilityLabel={label}
            />
            <Text style={styles.checkboxLabel}>{label}</Text>
          </Pressable>
        ))}

        <Pressable
          style={[styles.button, styles.logOutButton]}
          onPress={onLogOut}
          accessibilityRole="button"
        >
          <Text style={styles.logOutText}>Log out</Text>
        </Pressable>

        <View style={styles.actions}>
          <Pressable
            style={[styles.button, styles.secondaryButton]}
            onPress={() => setForm(profile)}
            accessibilityRole="button"
          >
            <Text style={styles.secondaryButtonText}>Discard changes</Text>
          </Pressable>
          <Pressable
            style={[
              styles.button,
              styles.primaryButton,
              !isFormValid && styles.buttonDisabled,
            ]}
            disabled={!isFormValid}
            onPress={saveChanges}
            accessibilityRole="button"
          >
            <Text style={styles.primaryButtonText}>Save changes</Text>
          </Pressable>
        </View>
      </ScrollView>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#FFFFFF' },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 20,
    paddingBottom: 10,
    borderBottomWidth: 1,
    borderBottomColor: '#EDEFEE',
  },
  backButton: {
    width: 40,
    height: 40,
    borderRadius: 20,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#495E57',
    opacity: 0.4,
  },
  backArrow: { fontSize: 20, color: '#FFFFFF' },
  logo: { width: 185, height: 40 },
  content: { padding: 20 },
  sectionTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#333333',
    marginBottom: 12,
  },
  label: { fontSize: 14, color: '#495E57', marginBottom: 6 },
  avatarRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 16,
    marginBottom: 20,
  },
  field: { marginBottom: 18 },
  input: {
    height: 46,
    borderWidth: 1,
    borderColor: '#B8C0BD',
    borderRadius: 8,
    paddingHorizontal: 12,
    fontSize: 16,
    color: '#333333',
  },
  inputError: { borderColor: '#B3261E' },
  error: { marginTop: 4, fontSize: 13, color: '#B3261E' },
  checkboxRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    paddingVertical: 10,
  },
  checkboxLabel: { fontSize: 16, color: '#333333' },
  button: {
    alignItems: 'center',
    paddingVertical: 12,
    paddingHorizontal: 18,
    borderRadius: 8,
    borderWidth: 1,
  },
  primaryButton: { backgroundColor: '#495E57', borderColor: '#495E57' },
  primaryButtonText: { fontSize: 16, fontWeight: 'bold', color: '#FFFFFF' },
  secondaryButton: { borderColor: '#495E57' },
  secondaryButtonText: { fontSize: 16, color: '#495E57' },
  buttonDisabled: { opacity: 0.4 },
  logOutButton: {
    marginTop: 20,
    backgroundColor: '#F4CE14',
    borderColor: '#D9A900',
  },
  logOutText: { fontSize: 16, fontWeight: 'bold', color: '#333333' },
  actions: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginTop: 24,
  },
});
