import { Image, Pressable, StyleSheet, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import Avatar from './Avatar';

function BackArrow() {
  return (
    <View style={styles.arrow}>
      <View style={styles.arrowLine} />
      <View style={styles.arrowHead} />
    </View>
  );
}

export default function Header({ profile, onBack, onAvatarPress }) {
  const insets = useSafeAreaInsets();

  return (
    <View style={[styles.header, { paddingTop: insets.top + 10 }]}>
      {onBack ? (
        <Pressable
          style={styles.backButton}
          onPress={onBack}
          accessibilityRole="button"
          accessibilityLabel="Back"
        >
          <BackArrow />
        </Pressable>
      ) : (
        <View style={styles.spacer} />
      )}
      <Image
        source={require('../assets/Logo.png')}
        style={styles.logo}
        resizeMode="contain"
        accessibilityLabel="Little Lemon logo"
      />
      <Pressable
        onPress={onAvatarPress}
        disabled={!onAvatarPress}
        accessibilityRole="button"
        accessibilityLabel="Profile"
      >
        <Avatar
          uri={profile.avatar}
          firstName={profile.firstName}
          lastName={profile.lastName}
          size={44}
        />
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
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
    width: 44,
    height: 44,
    borderRadius: 22,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#495E57',
  },
  arrow: { width: 18, height: 14 },
  arrowLine: {
    position: 'absolute',
    top: 5.5,
    left: 2,
    width: 16,
    height: 3,
    borderRadius: 1.5,
    backgroundColor: '#FFFFFF',
  },
  arrowHead: {
    position: 'absolute',
    top: 2,
    left: 2,
    width: 10,
    height: 10,
    borderLeftWidth: 3,
    borderBottomWidth: 3,
    borderColor: '#FFFFFF',
    transform: [{ rotate: '45deg' }],
  },
  spacer: { width: 44 },
  logo: { width: 185, height: 40 },
});
