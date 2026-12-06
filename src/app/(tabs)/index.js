import { View, Text, FlatList, Pressable, StyleSheet } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { router } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';
import Avatar from '../../components/Avatar';
import AppButton from '../../components/AppButton';
import BookCard from '../../components/BookCard';
import { books } from '../../data/books';
import { getCurrentUser } from '../../data/auth';

function ListHeader() {
  const currentUser = getCurrentUser();
  const firstName = currentUser.name.split(' ')[0];

  return (
    <View>
      <View style={styles.topRow}>
        <View>
          <Text style={styles.hello}>Hello, {firstName}</Text>
          <Text style={styles.subtitle}>What will you read next?</Text>
        </View>
        <Avatar letter={firstName[0]} />
      </View>

      <Pressable
        style={({ pressed }) => [styles.searchBar, pressed && styles.pressed]}
        onPress={() => router.push('/search')}
      >
        <Ionicons name="search" size={20} color="#8B90AB" />
        <Text style={styles.searchText}>Search books or authors</Text>
      </Pressable>

      <View style={styles.banner}>
        <View style={styles.circleBig} />
        <View style={styles.circleSmall} />
        <Ionicons
          name="library"
          size={54}
          color="#BFE0F7"
          style={styles.bannerIcon}
        />
        <Text style={styles.bannerTitle}>Share books,{'\n'}save money</Text>
        <Text style={styles.bannerText}>
          Lend, borrow or exchange books with students near you.
        </Text>
        <View style={styles.bannerButtons}>
          <AppButton
            title="Browse books"
            variant="light"
            onPress={() => router.push('/search')}
            style={styles.bannerButtonLeft}
          />
          <AppButton
            title="Add a book"
            variant="ghost"
            onPress={() => router.push('/add-book')}
            style={styles.bannerButtonRight}
          />
        </View>
      </View>

      <View style={styles.sectionRow}>
        <Text style={styles.sectionTitle}>Recently added</Text>
        <Pressable onPress={() => router.push('/search')} style={styles.seeAll}>
          <Text style={styles.seeAllText}>See all</Text>
          <Ionicons name="chevron-forward" size={16} color="#135A8A" />
        </Pressable>
      </View>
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
    backgroundColor: '#F3F7FC',
  },
  list: {
    padding: 16,
    paddingBottom: 32,
  },
  pressed: {
    opacity: 0.85,
  },
  topRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  hello: {
    fontSize: 26,
    fontWeight: '800',
    color: '#1D2340',
  },
  subtitle: {
    fontSize: 15,
    color: '#5C6280',
    marginTop: 4,
  },
  searchBar: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#FFFFFF',
    borderRadius: 16,
    borderWidth: 1.5,
    borderColor: '#DDE6F3',
    paddingHorizontal: 16,
    paddingVertical: 14,
    marginTop: 18,
  },
  searchText: {
    marginLeft: 10,
    fontSize: 15,
    color: '#8B90AB',
  },
  banner: {
    backgroundColor: '#26305F',
    borderRadius: 28,
    padding: 22,
    marginTop: 18,
    overflow: 'hidden',
  },
  circleBig: {
    position: 'absolute',
    width: 180,
    height: 180,
    borderRadius: 90,
    backgroundColor: '#34417A',
    top: -60,
    right: -45,
  },
  circleSmall: {
    position: 'absolute',
    width: 90,
    height: 90,
    borderRadius: 45,
    backgroundColor: '#BFE0F7',
    bottom: -30,
    right: 70,
    opacity: 0.9,
  },
  bannerIcon: {
    position: 'absolute',
    top: 20,
    right: 22,
  },
  bannerTitle: {
    color: '#FFFFFF',
    fontSize: 22,
    fontWeight: '800',
    lineHeight: 28,
  },
  bannerText: {
    color: '#D3D9F2',
    fontSize: 14,
    marginTop: 8,
    lineHeight: 20,
    maxWidth: '75%',
  },
  bannerButtons: {
    flexDirection: 'row',
    marginTop: 18,
  },
  bannerButtonLeft: {
    paddingVertical: 11,
    paddingHorizontal: 16,
    marginRight: 10,
  },
  bannerButtonRight: {
    paddingVertical: 11,
    paddingHorizontal: 16,
  },
  sectionRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginTop: 26,
    marginBottom: 14,
  },
  sectionTitle: {
    fontSize: 19,
    fontWeight: '800',
    color: '#1D2340',
  },
  seeAll: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  seeAllText: {
    fontSize: 14,
    fontWeight: '700',
    color: '#135A8A',
  },
});