import { useState } from 'react';
import { View, Text, TextInput, FlatList, ScrollView, StyleSheet } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import AppButton from '../../components/AppButton';
import BookCard from '../../components/BookCard';
import CategoryChip from '../../components/CategoryChip';
import { books, categories } from '../../data/books';

export default function SearchScreen() {
  const [query, setQuery] = useState('');
  const [category, setCategory] = useState('All');

  const filteredBooks = books.filter((book) => {
    const text = query.trim().toLowerCase();
    const matchesCategory = category === 'All' || book.category === category;
    const matchesQuery =
      book.title.toLowerCase().includes(text) ||
      book.author.toLowerCase().includes(text);
    return matchesCategory && matchesQuery;
  });

  const clearFilters = () => {
    setQuery('');
    setCategory('All');
  };

  return (
    <SafeAreaView style={styles.container} edges={['top']}>
      <View style={styles.header}>
        <Text style={styles.title}>Find a book</Text>
        <Text style={styles.subtitle}>{filteredBooks.length} books available</Text>

        <View style={styles.searchBox}>
          <Ionicons name="search" size={20} color="#26305F" />
          <TextInput
            style={styles.input}
            placeholder="Search by title or author"
            placeholderTextColor="#8B90AB"
            value={query}
            onChangeText={setQuery}
          />
        </View>

        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          style={styles.chips}
        >
          {categories.map((item) => (
            <CategoryChip
              key={item}
              label={item}
              selected={category === item}
              onPress={() => setCategory(item)}
            />
          ))}
        </ScrollView>
      </View>

      <FlatList
        data={filteredBooks}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => <BookCard book={item} />}
        contentContainerStyle={styles.list}
        showsVerticalScrollIndicator={false}
        keyboardShouldPersistTaps="handled"
        ListEmptyComponent={
          <View style={styles.empty}>
            <View style={styles.emptyIcon}>
              <Ionicons name="search-outline" size={34} color="#135A8A" />
            </View>
            <Text style={styles.emptyText}>No books found</Text>
            <AppButton
              title="Clear filters"
              variant="soft"
              onPress={clearFilters}
              style={styles.emptyButton}
            />
          </View>
        }
      />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F3F7FC',
  },
  header: {
    paddingHorizontal: 16,
    paddingTop: 16,
  },
  title: {
    fontSize: 26,
    fontWeight: '800',
    color: '#1D2340',
  },
  subtitle: {
    fontSize: 14,
    color: '#5C6280',
    marginTop: 4,
  },
  searchBox: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#FFFFFF',
    borderRadius: 16,
    paddingHorizontal: 16,
    marginTop: 16,
    borderWidth: 1.5,
    borderColor: '#DDE6F3',
  },
  input: {
    flex: 1,
    paddingVertical: 13,
    marginLeft: 8,
    color: '#1D2340',
  },
  chips: {
    flexGrow: 0,
    marginTop: 16,
    marginBottom: 16,
  },
  list: {
    paddingHorizontal: 16,
    paddingBottom: 32,
  },
  empty: {
    alignItems: 'center',
    marginTop: 32,
  },
  emptyIcon: {
    width: 72,
    height: 72,
    borderRadius: 36,
    backgroundColor: '#D6EBFA',
    alignItems: 'center',
    justifyContent: 'center',
  },
  emptyText: {
    color: '#5C6280',
    marginTop: 12,
    fontSize: 15,
  },
  emptyButton: {
    marginTop: 16,
  },
});