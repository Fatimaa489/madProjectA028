import { View, Text, Pressable, StyleSheet } from 'react-native';
import { router } from 'expo-router';
import Tag from './Tag';

export default function BookCard({ book }) {
  const isLend = book.type === 'Lend';

  return (
    <Pressable
      style={({ pressed }) => [styles.card, pressed && styles.pressed]}
      onPress={() => router.push(`/book/${book.id}`)}
    >
      <View style={[styles.cover, { backgroundColor: book.color }]}>
        <Text style={styles.emoji}>{book.emoji}</Text>
      </View>

      <View style={styles.info}>
        <Text style={styles.title} numberOfLines={2}>
          {book.title}
        </Text>
        <Text style={styles.author}>{book.author}</Text>

        <View style={styles.row}>
          <Tag
            label={book.type}
            color={isLend ? '#6A5AE0' : '#E8743B'}
            backgroundColor={isLend ? '#E9E4FF' : '#FFE8DC'}
          />
          <Text style={styles.condition}>{book.condition}</Text>
        </View>
      </View>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  card: {
    flexDirection: 'row',
    backgroundColor: '#FFFFFF',
    borderRadius: 22,
    padding: 14,
    marginBottom: 14,
    borderWidth: 1,
    borderColor: '#F0EEF8',
    shadowColor: '#7C6CF0',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.1,
    shadowRadius: 10,
    elevation: 3,
  },
  pressed: {
    opacity: 0.85,
  },
  cover: {
    width: 76,
    height: 98,
    borderRadius: 16,
    alignItems: 'center',
    justifyContent: 'center',
  },
  emoji: {
    fontSize: 34,
  },
  info: {
    flex: 1,
    marginLeft: 14,
    justifyContent: 'center',
  },
  title: {
    fontSize: 16,
    fontWeight: '700',
    color: '#2D2A4A',
  },
  author: {
    fontSize: 13,
    color: '#8A87A6',
    marginTop: 2,
  },
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 10,
  },
  condition: {
    fontSize: 12,
    color: '#8A87A6',
  },
});