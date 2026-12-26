import { Image, StyleSheet, Text, View } from 'react-native';
import { getImageSource } from '../utils/menu';
import { typography } from '../utils/typography';

export default function MenuItem({ name, description, price, image }) {
  return (
    <View style={styles.container}>
      <View style={styles.details}>
        <Text style={styles.name}>{name}</Text>
        <Text style={styles.description} numberOfLines={2}>
          {description}
        </Text>
        <Text style={styles.price}>${price.toFixed(2)}</Text>
      </View>
      <Image
        source={getImageSource(image)}
        style={styles.image}
        resizeMethod="resize"
        accessibilityLabel={name}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 16,
    paddingVertical: 16,
    paddingHorizontal: 20,
  },
  details: { flex: 1 },
  name: { ...typography.cardTitle, color: '#000000' },
  description: {
    ...typography.paragraph,
    marginVertical: 8,
    color: '#495E57',
  },
  price: { ...typography.highlight, color: '#495E57' },
  image: { width: 88, height: 88, backgroundColor: '#EDEFEE' },
});
