import { View, Text, FlatList, StyleSheet } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { router } from 'expo-router';
import Avatar from '../../components/Avatar';
import AppButton from '../../components/AppButton';
import BookCard from '../../components/BookCard';
import { books } from '../../data/books';
import { currentUser } from '../../data/user';

function ListHeader() {
  const firstName = currentUser.name.split(' ')[0];

  return (
    <View>
      <View style={styles.topRow}>
        <View>
          <Text style={styles.hello}>Hello, {firstName} 👋</Text>
          <Text style={styles.subtitle}>What will you read next?</Text>
        </View>
        <Avatar letter={firstName[0]} backgroundColor="#F0658F" />
      </View>

      <View style={styles.banner}>
        <View style={styles.bannerTextBox}>
          <Text style={styles.bannerTitle}>Share books, save money</Text>
          <Text style={styles.bannerText}>
            Lend, borrow or exchange books with students near you.
          </Text>
          <AppButton
            title="Browse Books"
            onPress={() => router.push('/search')}
            style={styles.bannerButton}
          />
        </View>
        <Text style={styles.bannerEmoji}>📚</Text>
      </View>

      <Text style={styles.sectionTitle}>Recently added</Text>
    </View>
  );
}

export default function HomeScreen() {
  return (
    <SafeAreaView style={styles.container} edges={['top']}>
      <FlatList
        data={books}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => <BookCard book={item} />}
        ListHeaderComponent={ListHeader}
        contentContainerStyle={styles.list}
        showsVerticalScrollIndicator={false}
      />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#FFFFFF',
  },
  list: {
    padding: 16,
    paddingBottom: 32,
  },
  topRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  hello: {
    fontSize: 26,
    fontWeight: '800',
    color: '#2D2A4A',
  },
  subtitle: {
    fontSize: 15,
    color: '#8A87A6',
    marginTop: 4,
  },
  banner: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#E9E4FF',
    borderRadius: 26,
    padding: 20,
    marginTop: 24,
  },
  bannerTextBox: {
    flex: 1,
  },
  bannerTitle: {
    color: '#2D2A4A',
    fontSize: 19,
    fontWeight: '800',
  },
  bannerText: {
    color: '#6B6790',
    fontSize: 13,
    marginTop: 6,
    lineHeight: 18,
  },
  bannerButton: {
    alignSelf: 'flex-start',
    marginTop: 14,
    paddingVertical: 10,
  },
  bannerEmoji: {
    fontSize: 56,
    marginLeft: 12,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: '700',
    color: '#2D2A4A',
    marginTop: 24,
    marginBottom: 14,
  },
});