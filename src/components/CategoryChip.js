import { Text, Pressable, StyleSheet } from 'react-native';

export default function CategoryChip({ label, selected, onPress }) {
  return (
    <Pressable
      onPress={onPress}
      style={[styles.chip, selected && styles.chipSelected]}
    >
      <Text style={[styles.text, selected && styles.textSelected]}>{label}</Text>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  chip: {
    paddingHorizontal: 16,
    paddingVertical: 9,
    borderRadius: 999,
    backgroundColor: '#FFFFFF',
    borderWidth: 1,
    borderColor: '#DDE6F3',
    marginRight: 8,
  },
  chipSelected: {
    backgroundColor: '#26305F',
    borderColor: '#26305F',
  },
  text: {
    fontSize: 14,
    fontWeight: '700',
    color: '#26305F',
  },
  textSelected: {
    color: '#FFFFFF',
  },
});