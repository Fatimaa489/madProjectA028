import { View, Text, ScrollView, Alert, StyleSheet } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { router } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';
import Avatar from '../../components/Avatar';
import AppButton from '../../components/AppButton';
import BookCard from '../../components/BookCard';
import { books } from '../../data/books';
import { getCurrentUser, logOut } from '../../data/auth';

function Stat({ value, label, icon }) {
  return (
    <View style={styles.stat}>
      <View style={styles.statIcon}>
        <Ionicons name={icon} size={18} color="#135A8A" />
      </View>
      <Text style={styles.statValue}>{value}</Text>
      <Text style={styles.statLabel}>{label}</Text>
    </View>
  );
}

export default function ProfileScreen() {
  const currentUser = getCurrentUser();
  const myBooks = books.filter((book) => book.owner === currentUser.name);

  const handleLogout = () => {
    Alert.alert('Log out', 'Are you sure you want to log out?', [
      { text: 'Cancel', style: 'cancel' },
      {
        text: 'Log out',
        style: 'destructive',
        onPress: () => {
          logOut();
          router.replace('/login');
        },
      },
    ]);
  };

  const showComingSoon = (message) => {
    Alert.alert('Coming soon', message);
  };

  return (
    <SafeAreaView style={styles.container} edges={['top']}>
      <ScrollView
        contentContainerStyle={styles.content}
        showsVerticalScrollIndicator={false}
      >
        <View style={styles.banner}>
          <View style={styles.circleBig} />
          <View style={styles.circleSmall} />
          <Avatar letter={currentUser.name[0]} size={92} />
          <Text style={styles.name}>{currentUser.name}</Text>
          <Text style={styles.detail}>{currentUser.detail}</Text>
          <View style={styles.locationRow}>
            <Ionicons name="location" size={14} color="#BFE0F7" />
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
            onPress={() => router.push('/add-book')}
            style={styles.rightButton}
          />
        </View>

        <View style={styles.statsRow}>
          <Stat
            icon="albums-outline"
            value={currentUser.stats.listed}
            label="Listed"
          />
          <Stat
            icon="arrow-down-circle-outline"
            value={currentUser.stats.borrowed}
            label="Borrowed"
          />
          <Stat
            icon="swap-horizontal-outline"
            value={currentUser.stats.exchanged}
            label="Exchanged"
          />
        </View>

        <Text style={styles.sectionTitle}>My books</Text>
        {myBooks.length === 0 ? (
          <View style={styles.emptyCard}>
            <Ionicons name="book-outline" size={28} color="#135A8A" />
            <Text style={styles.emptyText}>You haven't listed any books yet.</Text>
          </View>
        ) : (
          myBooks.map((book) => <BookCard key={book.id} book={book} />)
        )}

        <AppButton
          title="Log out"
          variant="outline"
          onPress={handleLogout}
          style={styles.logout}
        />
      </ScrollView>
    </SafeAreaView>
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
  banner: {
    alignItems: 'center',
    backgroundColor: '#26305F',
    borderRadius: 28,
    paddingVertical: 28,
    overflow: 'hidden',
  },
  circleBig: {
    position: 'absolute',
    width: 190,
    height: 190,
    borderRadius: 95,
    backgroundColor: '#34417A',
    top: -65,
    right: -50,
  },
  circleSmall: {
    position: 'absolute',
    width: 100,
    height: 100,
    borderRadius: 50,
    backgroundColor: '#BFE0F7',
    bottom: -35,
    left: -25,
    opacity: 0.9,
  },
  name: {
    fontSize: 22,
    fontWeight: '800',
    color: '#FFFFFF',
    marginTop: 14,
  },
  detail: {
    fontSize: 14,
    color: '#D3D9F2',
    marginTop: 4,
  },
  locationRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 4,
  },
  location: {
    fontSize: 13,
    color: '#D3D9F2',
  },
  buttonsRow: {
    flexDirection: 'row',
    marginTop: 18,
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
    marginTop: 18,
  },
  stat: {
    flex: 1,
    alignItems: 'center',
    paddingVertical: 14,
    borderRadius: 20,
    marginHorizontal: 4,
    backgroundColor: '#FFFFFF',
    borderWidth: 1,
    borderColor: '#DDE6F3',
  },
  statIcon: {
    width: 34,
    height: 34,
    borderRadius: 17,
    backgroundColor: '#D6EBFA',
    alignItems: 'center',
    justifyContent: 'center',
  },
  statValue: {
    fontSize: 22,
    fontWeight: '800',
    color: '#26305F',
    marginTop: 8,
  },
  statLabel: {
    fontSize: 13,
    color: '#5C6280',
    marginTop: 2,
  },
  sectionTitle: {
    fontSize: 19,
    fontWeight: '800',
    color: '#1D2340',
    marginTop: 26,
    marginBottom: 14,
  },
  emptyCard: {
    alignItems: 'center',
    backgroundColor: '#FFFFFF',
    borderRadius: 22,
    borderWidth: 1,
    borderColor: '#DDE6F3',
    paddingVertical: 24,
    marginBottom: 12,
  },
  emptyText: {
    fontSize: 14,
    color: '#5C6280',
    marginTop: 8,
  },
  logout: {
    marginTop: 12,
  },
});