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
    paddingVertical: 8,
    borderRadius: 999,
    backgroundColor: '#F4F1FF',
    marginRight: 8,
  },
  chipSelected: {
    backgroundColor: '#7C6CF0',
  },
  text: {
    fontSize: 14,
    fontWeight: '600',
    color: '#6A5AE0',
  },
  textSelected: {
    color: '#FFFFFF',
  },
});