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
        <Text style={styles.title}>Find a book 🔍</Text>

        <View style={styles.searchBox}>
          <Ionicons name="search" size={20} color="#8A87A6" />
          <TextInput
            style={styles.input}
            placeholder="Search by title or author"
            placeholderTextColor="#8A87A6"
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
            <Text style={styles.emptyEmoji}>📭</Text>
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
    backgroundColor: '#FFFFFF',
  },
  header: {
    paddingHorizontal: 16,
    paddingTop: 16,
  },
  title: {
    fontSize: 26,
    fontWeight: '800',
    color: '#2D2A4A',
  },
  searchBox: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#F4F1FF',
    borderRadius: 16,
    paddingHorizontal: 16,
    marginTop: 16,
  },
  input: {
    flex: 1,
    paddingVertical: 13,
    marginLeft: 8,
    color: '#2D2A4A',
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
  emptyEmoji: {
    fontSize: 44,
  },
  emptyText: {
    color: '#8A87A6',
    marginTop: 8,
    fontSize: 15,
  },
  emptyButton: {
    marginTop: 16,
  },
});