import { useCallback, useEffect, useState } from 'react';
import {
  ActivityIndicator,
  FlatList,
  Pressable,
  StyleSheet,
  Text,
  View,
} from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import Header from '../components/Header';
import MenuItem from '../components/MenuItem';
import { loadMenu } from '../utils/menu';
import { typography } from '../utils/typography';

function Separator() {
  return <View style={styles.separator} />;
}

export default function Home({ profile, onAvatarPress }) {
  const insets = useSafeAreaInsets();
  const [menu, setMenu] = useState([]);
  const [status, setStatus] = useState('loading');

  const refreshMenu = useCallback(async () => {
    setStatus('loading');
    try {
      setMenu(await loadMenu());
      setStatus('ready');
    } catch (error) {
      console.warn('Could not load the menu', error);
      setStatus('error');
    }
  }, []);

  useEffect(() => {
    refreshMenu();
  }, [refreshMenu]);

  return (
    <View style={styles.container}>
      <Header profile={profile} onAvatarPress={onAvatarPress} />

      {status === 'loading' && (
        <View style={styles.message}>
          <ActivityIndicator size="large" color="#495E57" />
        </View>
      )}

      {status === 'error' && (
        <View style={styles.message}>
          <Text style={styles.errorText}>The menu could not be loaded.</Text>
          <Pressable
            style={styles.retryButton}
            onPress={refreshMenu}
            accessibilityRole="button"
          >
            <Text style={styles.retryText}>Try again</Text>
          </Pressable>
        </View>
      )}

      {status === 'ready' && (
        <FlatList
          data={menu}
          keyExtractor={(item) => String(item.id)}
          renderItem={({ item }) => (
            <MenuItem
              name={item.name}
              description={item.description}
              price={item.price}
              image={item.image}
            />
          )}
          ItemSeparatorComponent={Separator}
          contentContainerStyle={[
            styles.list,
            { paddingBottom: insets.bottom + 16 },
          ]}
        />
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#FFFFFF' },
  list: { paddingHorizontal: 20 },
  separator: { height: 1, backgroundColor: '#EDEFEE' },
  message: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    gap: 16,
  },
  errorText: { ...typography.paragraph, color: '#333333' },
  retryButton: {
    paddingVertical: 12,
    paddingHorizontal: 24,
    borderRadius: 8,
    backgroundColor: '#F4CE14',
  },
  retryText: { ...typography.button, color: '#333333' },
});
