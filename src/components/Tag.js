import { View, Text, StyleSheet } from 'react-native';

export default function Tag({ label, color, backgroundColor }) {
  return (
    <View style={[styles.tag, { backgroundColor }]}>
      <Text style={[styles.text, { color }]}>{label}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  tag: {
    paddingHorizontal: 12,
    paddingVertical: 5,
    borderRadius: 999,
    marginRight: 8,
  },
  text: {
    fontSize: 12,
    fontWeight: '700',
  },
});