import { Text, Pressable, StyleSheet } from 'react-native';

// variant: 'primary' | 'soft' | 'outline' | 'light' | 'ghost'
// light and ghost are for dark (navy) backgrounds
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
    paddingHorizontal: 22,
    borderRadius: 16,
    alignItems: 'center',
    justifyContent: 'center',
  },
  pressed: {
    opacity: 0.85,
    transform: [{ scale: 0.98 }],
  },
  text: {
    fontSize: 15,
    fontWeight: '700',
  },
  primary: {
    backgroundColor: '#26305F',
  },
  primaryText: {
    color: '#FFFFFF',
  },
  soft: {
    backgroundColor: '#D6EBFA',
  },
  softText: {
    color: '#0B3F63',
  },
  outline: {
    backgroundColor: '#FFFFFF',
    borderWidth: 1.5,
    borderColor: '#B8C3E3',
  },
  outlineText: {
    color: '#26305F',
  },
  light: {
    backgroundColor: '#BFE0F7',
  },
  lightText: {
    color: '#0B3F63',
  },
  ghost: {
    backgroundColor: 'transparent',
    borderWidth: 1.5,
    borderColor: '#7D89C4',
  },
  ghostText: {
    color: '#FFFFFF',
  },
});