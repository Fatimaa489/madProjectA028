import { View, Text, Pressable, StyleSheet } from 'react-native';
import { router } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';
import Tag from './Tag';
import BookCover from './BookCover';

export default function BookCard({ book }) {
  const isLend = book.type === 'Lend';

  return (
    <Pressable
      style={({ pressed }) => [styles.card, pressed && styles.pressed]}
      onPress={() => router.push(`/book/${book.id}`)}
    >
      <BookCover book={book} width={70} height={92} iconSize={30} />

      <View style={styles.info}>
        <Text style={styles.title} numberOfLines={2}>
          {book.title}
        </Text>
        <Text style={styles.author}>{book.author}</Text>

        <View style={styles.row}>
          <Tag
            label={book.type}
            color={isLend ? '#1D2766' : '#135A8A'}
            backgroundColor={isLend ? '#E4E8FA' : '#D6EBFA'}
          />
          <Tag label={book.condition} color="#474D6B" backgroundColor="#EEF1F8" />
        </View>
      </View>

      <Ionicons name="chevron-forward" size={20} color="#9AA3C7" />
    </Pressable>
  );
}

const styles = StyleSheet.create({
  card: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#FFFFFF',
    borderRadius: 22,
    padding: 12,
    marginBottom: 12,
    borderWidth: 1,
    borderColor: '#DDE6F3',
  },
  pressed: {
    opacity: 0.85,
    transform: [{ scale: 0.99 }],
  },
  info: {
    flex: 1,
    marginLeft: 14,
    justifyContent: 'center',
  },
  title: {
    fontSize: 16,
    fontWeight: '800',
    color: '#1D2340',
  },
  author: {
    fontSize: 13,
    color: '#5C6280',
    marginTop: 2,
  },
  row: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    marginTop: 10,
    rowGap: 6,
  },
});