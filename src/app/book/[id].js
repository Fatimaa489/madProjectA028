import { View, Text, ScrollView, Alert, StyleSheet } from 'react-native';
import { Stack, useLocalSearchParams } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';
import Tag from '../../components/Tag';
import Avatar from '../../components/Avatar';
import AppButton from '../../components/AppButton';
import BookCover from '../../components/BookCover';
import { books } from '../../data/books';
import { getCurrentUser } from '../../data/auth';
import { addRequest, hasRequested } from '../../data/requests';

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
    if (book.owner === getCurrentUser().name) {
      Alert.alert('This is your book', 'You cannot request your own book.');
      return;
    }
    if (hasRequested(book.id)) {
      Alert.alert('Already requested', 'You have already sent a request for this book.');
      return;
    }

    addRequest(book);
    Alert.alert(
      'Request sent',
      `${book.owner} will be notified about your request for "${book.title}". You can see it in the Requests tab.`
    );
  };

  const handleMessage = () => {
    Alert.alert('Coming soon', 'Chat with the owner will be added later.');
  };

  return (
    <ScrollView style={styles.container} contentContainerStyle={styles.content}>
      <Stack.Screen options={{ title: 'Book Details' }} />

      <BookCover
        book={book}
        width="100%"
        height={220}
        iconSize={80}
        decorated
        style={styles.cover}
      />

      <Text style={styles.title}>{book.title}</Text>
      <Text style={styles.author}>by {book.author}</Text>

      <View style={styles.tagsRow}>
        <Tag label={book.category} color="#474D6B" backgroundColor="#EEF1F8" />
        <Tag
          label={book.type}
          color={isLend ? '#1D2766' : '#135A8A'}
          backgroundColor={isLend ? '#E4E8FA' : '#D6EBFA'}
        />
        <Tag label={book.condition} color="#474D6B" backgroundColor="#EEF1F8" />
      </View>

      <View style={styles.aboutCard}>
        <View style={styles.cardHeader}>
          <Ionicons name="document-text-outline" size={20} color="#26305F" />
          <Text style={styles.cardTitle}>About this book</Text>
        </View>
        <Text style={styles.description}>{book.description}</Text>
      </View>

      <View style={styles.ownerCard}>
        <Avatar letter={book.owner[0]} tone="navy" />
        <View style={styles.ownerInfo}>
          <Text style={styles.ownerLabel}>Owner</Text>
          <Text style={styles.ownerName}>{book.owner}</Text>
          <View style={styles.locationRow}>
            <Ionicons name="location" size={14} color="#135A8A" />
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
    backgroundColor: '#F3F7FC',
  },
  content: {
    padding: 16,
    paddingBottom: 32,
  },
  center: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#F3F7FC',
  },
  notFound: {
    fontSize: 16,
    color: '#5C6280',
  },
  cover: {
    borderRadius: 28,
  },
  title: {
    fontSize: 25,
    fontWeight: '800',
    color: '#1D2340',
    marginTop: 24,
  },
  author: {
    fontSize: 15,
    color: '#5C6280',
    marginTop: 4,
  },
  tagsRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    rowGap: 8,
    marginTop: 16,
  },
  aboutCard: {
    backgroundColor: '#FFFFFF',
    borderRadius: 22,
    padding: 18,
    marginTop: 20,
    borderWidth: 1,
    borderColor: '#DDE6F3',
  },
  cardHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 8,
  },
  cardTitle: {
    fontSize: 16,
    fontWeight: '800',
    color: '#1D2340',
    marginLeft: 8,
  },
  description: {
    fontSize: 15,
    color: '#474D6B',
    lineHeight: 22,
  },
  ownerCard: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#D6EBFA',
    borderRadius: 22,
    padding: 16,
    marginTop: 14,
  },
  ownerInfo: {
    marginLeft: 14,
  },
  ownerLabel: {
    fontSize: 12,
    fontWeight: '700',
    color: '#135A8A',
  },
  ownerName: {
    fontSize: 16,
    fontWeight: '800',
    color: '#1D2340',
  },
  locationRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 2,
  },
  location: {
    fontSize: 13,
    color: '#0B3F63',
  },
  mainButton: {
    marginTop: 26,
  },
  secondButton: {
    marginTop: 12,
  },
});