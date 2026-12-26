import { Image, StyleSheet, Text, View } from 'react-native';
import { typography } from '../utils/typography';

export default function Avatar({ uri, firstName, lastName, size }) {
  const shape = { width: size, height: size, borderRadius: size / 2 };

  if (uri) {
    return (
      <Image
        source={{ uri }}
        style={shape}
        accessibilityLabel="Profile picture"
      />
    );
  }

  const initials = `${firstName.trim().charAt(0)}${lastName.trim().charAt(0)}`;

  return (
    <View style={[styles.placeholder, shape]}>
      <Text style={[styles.initials, { fontSize: size * 0.4 }]}>
        {initials.toUpperCase()}
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  placeholder: {
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#495E57',
  },
  initials: { ...typography.button, color: '#FFFFFF' },
});
