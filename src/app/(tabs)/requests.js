import { useState, useCallback } from 'react';
import { View, Text, FlatList, StyleSheet } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useFocusEffect } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';
import Avatar from '../../components/Avatar';
import AppButton from '../../components/AppButton';
import CategoryChip from '../../components/CategoryChip';
import Tag from '../../components/Tag';
import { requests, setStatus } from '../../data/requests';

const statusColors = {
  Pending: { color: '#474D6B', backgroundColor: '#EEF1F8' },
  Accepted: { color: '#135A8A', backgroundColor: '#D6EBFA' },
  Declined: { color: '#B02D5A', backgroundColor: '#FFF0F5' },
};

export default function RequestsScreen() {
  const [list, setList] = useState([...requests]);
  const [tab, setTab] = useState('received');

  // Reload the list every time this tab opens (to show new requests)
  useFocusEffect(
    useCallback(() => {
      setList([...requests]);
    }, [])
  );

  const shown = list.filter((item) => item.direction === tab);

  const changeStatus = (id, status) => {
    setStatus(id, status);
    setList([...requests]);
  };

  const renderItem = ({ item }) => {
    const colors = statusColors[item.status];
    const canAnswer = tab === 'received' && item.status === 'Pending';

    return (
      <View style={styles.card}>
        <View style={styles.row}>
          <Avatar letter={item.person[0]} size={46} />
          <View style={styles.info}>
            <Text style={styles.book}>{item.book}</Text>
            <Text style={styles.person}>
              {tab === 'received' ? 'From ' : 'To '}
              {item.person}
            </Text>
          </View>
        </View>

        <View style={styles.tags}>
          <Tag
            label={item.type}
            color={item.type === 'Lend' ? '#1D2766' : '#135A8A'}
            backgroundColor={item.type === 'Lend' ? '#E4E8FA' : '#D6EBFA'}
          />
          <Tag
            label={item.status}
            color={colors.color}
            backgroundColor={colors.backgroundColor}
          />
        </View>

        {canAnswer ? (
          <View style={styles.buttons}>
            <AppButton
              title="Decline"
              variant="soft"
              onPress={() => changeStatus(item.id, 'Declined')}
              style={styles.leftButton}
            />
            <AppButton
              title="Accept"
              onPress={() => changeStatus(item.id, 'Accepted')}
              style={styles.rightButton}
            />
          </View>
        ) : null}
      </View>
    );
  };

  return (
    <SafeAreaView style={styles.container} edges={['top']}>
      <View style={styles.header}>
        <Text style={styles.title}>My requests</Text>
        <Text style={styles.subtitle}>Lend, borrow and exchange requests</Text>

        <View style={styles.chips}>
          <CategoryChip
            label="Received"
            selected={tab === 'received'}
            onPress={() => setTab('received')}
          />
          <CategoryChip
            label="Sent"
            selected={tab === 'sent'}
            onPress={() => setTab('sent')}
          />
        </View>
      </View>

      <FlatList
        data={shown}
        keyExtractor={(item) => item.id}
        renderItem={renderItem}
        contentContainerStyle={styles.list}
        showsVerticalScrollIndicator={false}
        ListEmptyComponent={
          <View style={styles.empty}>
            <View style={styles.emptyIcon}>
              <Ionicons name="swap-horizontal-outline" size={34} color="#135A8A" />
            </View>
            <Text style={styles.emptyText}>No requests yet</Text>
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
  chips: {
    flexDirection: 'row',
    marginTop: 16,
    marginBottom: 16,
  },
  list: {
    paddingHorizontal: 16,
    paddingBottom: 32,
  },
  card: {
    backgroundColor: '#FFFFFF',
    borderRadius: 22,
    padding: 14,
    marginBottom: 12,
    borderWidth: 1,
    borderColor: '#DDE6F3',
  },
  row: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  info: {
    marginLeft: 12,
    flex: 1,
  },
  book: {
    fontSize: 16,
    fontWeight: '800',
    color: '#1D2340',
  },
  person: {
    fontSize: 13,
    color: '#5C6280',
    marginTop: 2,
  },
  tags: {
    flexDirection: 'row',
    marginTop: 12,
  },
  buttons: {
    flexDirection: 'row',
    marginTop: 14,
  },
  leftButton: {
    flex: 1,
    marginRight: 6,
    paddingVertical: 11,
  },
  rightButton: {
    flex: 1,
    marginLeft: 6,
    paddingVertical: 11,
  },
  empty: {
    alignItems: 'center',
    marginTop: 40,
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
});