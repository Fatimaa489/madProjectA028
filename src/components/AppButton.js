import { Text, Pressable, StyleSheet } from 'react-native';

// variant: 'primary' | 'soft' | 'outline'
export default function AppButton({ title, onPress, variant = 'primary', style }) {
  return (
    <Pressable
      onPress={onPress}
      style={({ pressed }) => [
        styles.button,
        styles[variant],
        pressed && styles.pressed,
        style,
      ]}
    >
      <Text style={[styles.text, styles[variant + 'Text']]}>{title}</Text>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  button: {
    paddingVertical: 14,
    paddingHorizontal: 20,
    borderRadius: 16,
    alignItems: 'center',
    justifyContent: 'center',
  },
  pressed: {
    opacity: 0.8,
  },
  text: {
    fontSize: 15,
    fontWeight: '700',
  },
  primary: {
    backgroundColor: '#7C6CF0',
  },
  primaryText: {
    color: '#FFFFFF',
  },
  soft: {
    backgroundColor: '#E9E4FF',
  },
  softText: {
    color: '#6A5AE0',
  },
  outline: {
    backgroundColor: '#FFFFFF',
    borderWidth: 1.5,
    borderColor: '#7C6CF0',
  },
  outlineText: {
    color: '#6A5AE0',
  },
});