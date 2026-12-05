import { View, StyleSheet } from 'react-native';
import { Ionicons } from '@expo/vector-icons';

const iconByCategory = {
  Textbook: 'school',
  Novel: 'book',
  Programming: 'code-slash',
  'Self-help': 'bulb',
  Poetry: 'create',
};

export default function BookCover({
  book,
  width = 70,
  height = 92,
  iconSize = 30,
  decorated = false,
  style,
}) {
  const isLend = book.type === 'Lend';
  const backgroundColor = isLend ? '#E4E8FA' : '#D6EBFA';
  const iconColor = isLend ? '#26305F' : '#135A8A';
  const bigCircle = isLend ? '#D3D9F2' : '#BFE0F7';
  const smallCircle = isLend ? '#F4F6FD' : '#EAF5FD';
  const iconName = iconByCategory[book.category] || 'book';

  return (
    <View style={[styles.cover, { width, height, backgroundColor }, style]}>
      {decorated ? (
        <>
          <View style={[styles.circleBig, { backgroundColor: bigCircle }]} />
          <View style={[styles.circleSmall, { backgroundColor: smallCircle }]} />
        </>
      ) : null}
      <Ionicons name={iconName} size={iconSize} color={iconColor} />
    </View>
  );
}

const styles = StyleSheet.create({
  cover: {
    borderRadius: 16,
    alignItems: 'center',
    justifyContent: 'center',
    overflow: 'hidden',
  },
  circleBig: {
    position: 'absolute',
    width: 180,
    height: 180,
    borderRadius: 90,
    top: -55,
    right: -45,
  },
  circleSmall: {
    position: 'absolute',
    width: 100,
    height: 100,
    borderRadius: 50,
    bottom: -30,
    left: -25,
  },
});