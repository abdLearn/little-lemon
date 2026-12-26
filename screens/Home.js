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
import CategoryList from '../components/CategoryList';
import Header from '../components/Header';
import HeroBanner from '../components/HeroBanner';
import MenuItem from '../components/MenuItem';
import { filterMenuItems } from '../utils/database';
import { loadMenu } from '../utils/menu';
import { typography } from '../utils/typography';
import useDebounce from '../utils/useDebounce';

const SEARCH_DELAY = 500;

function Separator() {
  return <View style={styles.separator} />;
}

export default function Home({ profile, onAvatarPress }) {
  const insets = useSafeAreaInsets();
  const [menu, setMenu] = useState([]);
  const [status, setStatus] = useState('loading');
  const [query, setQuery] = useState('');
  const [categories, setCategories] = useState([]);
  const debouncedQuery = useDebounce(query, SEARCH_DELAY);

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

  useEffect(() => {
    if (status !== 'ready') return undefined;
    let isCurrent = true;

    const applyFilters = async () => {
      try {
        const items = await filterMenuItems({
          query: debouncedQuery,
          categories,
        });
        if (isCurrent) setMenu(items);
      } catch (error) {
        console.warn('Could not filter the menu', error);
      }
    };

    applyFilters();
    return () => {
      isCurrent = false;
    };
  }, [status, debouncedQuery, categories]);

  const toggleCategory = (category) =>
    setCategories((current) =>
      current.includes(category)
        ? current.filter((item) => item !== category)
        : [...current, category]
    );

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
          ListHeaderComponent={
            <>
              <HeroBanner query={query} onChangeQuery={setQuery} />
              <CategoryList selected={categories} onToggle={toggleCategory} />
            </>
          }
          ListEmptyComponent={
            <Text style={styles.emptyText}>No dishes found.</Text>
          }
          contentContainerStyle={{ paddingBottom: insets.bottom + 16 }}
          keyboardShouldPersistTaps="handled"
        />
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#FFFFFF' },
  separator: { height: 1, marginHorizontal: 20, backgroundColor: '#EDEFEE' },
  emptyText: {
    ...typography.paragraph,
    padding: 24,
    textAlign: 'center',
    color: '#495E57',
  },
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
