import { Image, StyleSheet, Text, TextInput, View } from 'react-native';
import { typography } from '../utils/typography';

function SearchIcon() {
  return (
    <View style={styles.searchIcon}>
      <View style={styles.searchLens} />
      <View style={styles.searchHandle} />
    </View>
  );
}

export default function HeroBanner({ query, onChangeQuery }) {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>Little Lemon</Text>
      <View style={styles.row}>
        <View style={styles.details}>
          <Text style={styles.subtitle}>Chicago</Text>
          <Text style={styles.description}>
            We are a family owned Mediterranean restaurant, focused on
            traditional recipes served with a modern twist.
          </Text>
        </View>
        <Image
          source={require('../assets/heroImage.jpg')}
          style={styles.image}
          accessibilityLabel="Tray of appetizers"
        />
      </View>
      <View style={styles.searchBar}>
        <SearchIcon />
        <TextInput
          style={styles.searchInput}
          value={query}
          onChangeText={onChangeQuery}
          placeholder="Search a dish"
          placeholderTextColor="#5F6B66"
          autoCorrect={false}
          returnKeyType="search"
          accessibilityLabel="Search"
        />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    paddingHorizontal: 20,
    paddingTop: 8,
    paddingBottom: 20,
    backgroundColor: '#495E57',
  },
  title: { ...typography.displayTitle, lineHeight: 64, color: '#F4CE14' },
  row: { flexDirection: 'row', alignItems: 'flex-end', gap: 16 },
  details: { flex: 1 },
  subtitle: { ...typography.subtitle, lineHeight: 40, color: '#FFFFFF' },
  description: {
    ...typography.lead,
    lineHeight: 24,
    marginTop: 12,
    color: '#FFFFFF',
  },
  image: { width: 140, height: 150, borderRadius: 16 },
  searchBar: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    height: 48,
    marginTop: 20,
    paddingHorizontal: 14,
    borderRadius: 8,
    backgroundColor: '#EDEFEE',
  },
  searchInput: { ...typography.input, flex: 1, height: 48, color: '#333333' },
  searchIcon: { width: 20, height: 20 },
  searchLens: {
    width: 14,
    height: 14,
    borderWidth: 2,
    borderRadius: 7,
    borderColor: '#333333',
  },
  searchHandle: {
    position: 'absolute',
    top: 14,
    left: 11,
    width: 8,
    height: 2,
    backgroundColor: '#333333',
    transform: [{ rotate: '45deg' }],
  },
});
