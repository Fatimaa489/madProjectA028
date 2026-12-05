import { View, Text, StyleSheet } from 'react-native';

const tones = {
  ice: { bg: '#D6EBFA', text: '#135A8A' },
  navy: { bg: '#26305F', text: '#FFFFFF' },
};

export default function Avatar({ letter, size = 46, tone = 'ice' }) {
  const colors = tones[tone];

  return (
    <View
      style={[
        styles.avatar,
        {
          width: size,
          height: size,
          borderRadius: size / 2,
          backgroundColor: colors.bg,
        },
      ]}
    >
      <Text style={[styles.letter, { fontSize: size * 0.42, color: colors.text }]}>
        {letter}
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  avatar: {
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 3,
    borderColor: '#FFFFFF',
  },
  letter: {
    fontWeight: '800',
  },
});