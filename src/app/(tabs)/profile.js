import { View, Text, ScrollView, Alert, StyleSheet } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import Avatar from '../../components/Avatar';
import AppButton from '../../components/AppButton';
import BookCard from '../../components/BookCard';
import { books } from '../../data/books';
import { currentUser } from '../../data/user';

function Stat({ value, label, color, backgroundColor }) {
  return (
    <View style={[styles.stat, { backgroundColor }]}>
      <Text style={[styles.statValue, { color }]}>{value}</Text>
      <Text style={styles.statLabel}>{label}</Text>
    </View>
  );
}

export default function ProfileScreen() {
  const myBooks = books.filter((book) => book.owner === currentUser.name);

  const showComingSoon = (message) => {
    Alert.alert('Coming soon ✨', message);
  };

  return (
    <SafeAreaView style={styles.container} edges={['top']}>
      <ScrollView
        contentContainerStyle={styles.content}
        showsVerticalScrollIndicator={false}
      >
        <View style={styles.profileBox}>
          <Avatar
            letter={currentUser.name[0]}
            size={92}
            backgroundColor="#F0658F"
          />
          <Text style={styles.name}>{currentUser.name}</Text>
          <Text style={styles.detail}>{currentUser.detail}</Text>
          <View style={styles.locationRow}>
            <Ionicons name="location-outline" size={14} color="#8A87A6" />
            <Text style={styles.location}> {currentUser.location}</Text>
          </View>
        </View>

        <View style={styles.buttonsRow}>
          <AppButton
            title="Edit Profile"
            variant="outline"
            onPress={() => showComingSoon('Edit profile will be added later.')}
            style={styles.leftButton}
          />
          <AppButton
            title="Add New Book"
            onPress={() => showComingSoon('Add book form will be added later.')}
            style={styles.rightButton}
          />
        </View>

        <View style={styles.statsRow}>
          <Stat
            value={currentUser.stats.listed}
            label="Listed"
            color="#6A5AE0"
            backgroundColor="#E9E4FF"
          />
          <Stat
            value={currentUser.stats.borrowed}
            label="Borrowed"
            color="#E8743B"
            backgroundColor="#FFE8DC"
          />
          <Stat
            value={currentUser.stats.exchanged}
            label="Exchanged"
            color="#1F9E86"
            backgroundColor="#DDF6EE"
          />
        </View>

        <Text style={styles.sectionTitle}>My books 📖</Text>
        {myBooks.map((book) => (
          <BookCard key={book.id} book={book} />
        ))}
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#ffffff',
  },
  content: {
    padding: 16,
    paddingBottom: 32,
  },
  profileBox: {
    alignItems: 'center',
    marginTop: 16,
  },
  name: {
    fontSize: 22,
    fontWeight: '800',
    color: '#2D2A4A',
    marginTop: 16,
  },
  detail: {
    fontSize: 14,
    color: '#8A87A6',
    marginTop: 4,
  },
  locationRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 4,
  },
  location: {
    fontSize: 13,
    color: '#8A87A6',
  },
  buttonsRow: {
    flexDirection: 'row',
    marginTop: 20,
  },
  leftButton: {
    flex: 1,
    marginRight: 6,
  },
  rightButton: {
    flex: 1,
    marginLeft: 6,
  },
  statsRow: {
    flexDirection: 'row',
    marginTop: 20,
  },
  stat: {
    flex: 1,
    alignItems: 'center',
    paddingVertical: 16,
    borderRadius: 20,
    marginHorizontal: 4,
  },
  statValue: {
    fontSize: 24,
    fontWeight: '800',
  },
  statLabel: {
    fontSize: 13,
    color: '#6B6790',
    marginTop: 2,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: '700',
    color: '#2D2A4A',
    marginTop: 24,
    marginBottom: 14,
  },
});