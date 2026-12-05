import { View, Text, ScrollView, Alert, StyleSheet } from 'react-native';
import { Stack, useLocalSearchParams } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';
import Tag from '../../components/Tag';
import Avatar from '../../components/Avatar';
import AppButton from '../../components/AppButton';
import { books } from '../../data/books';

export default function BookDetailsScreen() {
  const { id } = useLocalSearchParams();
  const book = books.find((item) => item.id === id);

  if (!book) {
    return (
      <View style={styles.center}>
        <Text style={styles.notFound}>Book not found</Text>
      </View>
    );
  }

  const isLend = book.type === 'Lend';

  const handleRequest = () => {
    Alert.alert(
      'Request sent ✅',
      `${book.owner} will be notified about your request for "${book.title}".`
    );
  };

  const handleMessage = () => {
    Alert.alert('Coming soon 💬', 'Chat with the owner will be added later.');
  };

  return (
    <ScrollView style={styles.container} contentContainerStyle={styles.content}>
      <Stack.Screen options={{ title: 'Book Details' }} />

      <View style={[styles.cover, { backgroundColor: book.color }]}>
        <Text style={styles.coverEmoji}>{book.emoji}</Text>
      </View>

      <Text style={styles.title}>{book.title}</Text>
      <Text style={styles.author}>by {book.author}</Text>

      <View style={styles.tagsRow}>
        <Tag label={book.category} color="#1F9E86" backgroundColor="#DDF6EE" />
        <Tag
          label={book.type}
          color={isLend ? '#6A5AE0' : '#E8743B'}
          backgroundColor={isLend ? '#E9E4FF' : '#FFE8DC'}
        />
        <Tag label={book.condition} color="#B38600" backgroundColor="#FFF4CC" />
      </View>

      <Text style={styles.sectionTitle}>About this book</Text>
      <Text style={styles.description}>{book.description}</Text>

      <Text style={styles.sectionTitle}>Owner</Text>
      <View style={styles.ownerCard}>
        <Avatar letter={book.owner[0]} backgroundColor="#F0658F" />
        <View style={styles.ownerInfo}>
          <Text style={styles.ownerName}>{book.owner}</Text>
          <View style={styles.locationRow}>
            <Ionicons name="location-outline" size={14} color="#8A87A6" />
            <Text style={styles.location}> {book.location}</Text>
          </View>
        </View>
      </View>

      <AppButton
        title={isLend ? 'Request to Borrow' : 'Propose Exchange'}
        onPress={handleRequest}
        style={styles.mainButton}
      />
      <AppButton
        title="Message Owner"
        variant="soft"
        onPress={handleMessage}
        style={styles.secondButton}
      />
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#FFFFFF',
  },
  content: {
    padding: 16,
    paddingBottom: 32,
  },
  center: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
  notFound: {
    fontSize: 16,
    color: '#8A87A6',
  },
  cover: {
    height: 210,
    borderRadius: 26,
    alignItems: 'center',
    justifyContent: 'center',
  },
  coverEmoji: {
    fontSize: 84,
  },
  title: {
    fontSize: 24,
    fontWeight: '800',
    color: '#2D2A4A',
    marginTop: 24,
  },
  author: {
    fontSize: 15,
    color: '#8A87A6',
    marginTop: 4,
  },
  tagsRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    marginTop: 16,
  },
  sectionTitle: {
    fontSize: 17,
    fontWeight: '700',
    color: '#2D2A4A',
    marginTop: 24,
    marginBottom: 8,
  },
  description: {
    fontSize: 15,
    color: '#6B6790',
    lineHeight: 22,
  },
  ownerCard: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#FAF9FF',
    borderRadius: 18,
    padding: 16,
    borderWidth: 1,
    borderColor: '#F0EEF8',
  },
  ownerInfo: {
    marginLeft: 14,
  },
  ownerName: {
    fontSize: 16,
    fontWeight: '700',
    color: '#2D2A4A',
  },
  locationRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 2,
  },
  location: {
    fontSize: 13,
    color: '#8A87A6',
  },
  mainButton: {
    marginTop: 28,
  },
  secondButton: {
    marginTop: 12,
  },
});