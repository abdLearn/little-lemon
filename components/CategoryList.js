import { Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { typography } from '../utils/typography';

const CATEGORIES = [
  { key: 'starters', label: 'Starters' },
  { key: 'mains', label: 'Mains' },
  { key: 'desserts', label: 'Desserts' },
  { key: 'drinks', label: 'Drinks' },
  { key: 'specials', label: 'Specials' },
];

export default function CategoryList({ selected, onToggle }) {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>ORDER FOR DELIVERY!</Text>
      <ScrollView
        horizontal
        showsHorizontalScrollIndicator={false}
        contentContainerStyle={styles.list}
        keyboardShouldPersistTaps="handled"
      >
        {CATEGORIES.map(({ key, label }) => {
          const isSelected = selected.includes(key);
          return (
            <Pressable
              key={key}
              style={[styles.category, isSelected && styles.categorySelected]}
              onPress={() => onToggle(key)}
              accessibilityRole="checkbox"
              accessibilityState={{ checked: isSelected }}
              accessibilityLabel={label}
            >
              <Text style={[styles.label, isSelected && styles.labelSelected]}>
                {label}
              </Text>
            </Pressable>
          );
        })}
      </ScrollView>
      <View style={styles.divider} />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { paddingTop: 28 },
  title: {
    ...typography.sectionTitle,
    marginBottom: 14,
    paddingHorizontal: 20,
    color: '#000000',
  },
  list: { gap: 14, paddingHorizontal: 20 },
  category: {
    paddingVertical: 10,
    paddingHorizontal: 14,
    borderRadius: 16,
    backgroundColor: '#EDEFEE',
  },
  categorySelected: { backgroundColor: '#495E57' },
  label: { ...typography.category, color: '#495E57' },
  labelSelected: { color: '#FFFFFF' },
  divider: {
    height: 1,
    marginTop: 24,
    marginHorizontal: 20,
    backgroundColor: '#C5CBC9',
  },
});
