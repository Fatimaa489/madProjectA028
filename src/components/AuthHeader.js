import { View, Text, StyleSheet } from 'react-native';
import { Ionicons } from '@expo/vector-icons';

export default function AuthHeader({ title, subtitle }) {
  return (
    <View style={styles.banner}>
      <View style={styles.circleBig} />
      <View style={styles.circleSmall} />

      <View style={styles.logoRow}>
        <View style={styles.logo}>
          <Ionicons name="library" size={24} color="#26305F" />
        </View>
        <Text style={styles.appName}>BookNest</Text>
      </View>

      <Text style={styles.title}>{title}</Text>
      <Text style={styles.subtitle}>{subtitle}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  banner: {
    backgroundColor: '#26305F',
    borderRadius: 28,
    padding: 24,
    paddingBottom: 28,
    overflow: 'hidden',
  },
  circleBig: {
    position: 'absolute',
    width: 190,
    height: 190,
    borderRadius: 95,
    backgroundColor: '#34417A',
    top: -65,
    right: -50,
  },
  circleSmall: {
    position: 'absolute',
    width: 90,
    height: 90,
    borderRadius: 45,
    backgroundColor: '#BFE0F7',
    bottom: -32,
    right: 70,
    opacity: 0.9,
  },
  logoRow: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  logo: {
    width: 44,
    height: 44,
    borderRadius: 14,
    backgroundColor: '#BFE0F7',
    alignItems: 'center',
    justifyContent: 'center',
  },
  appName: {
    color: '#FFFFFF',
    fontSize: 18,
    fontWeight: '800',
    marginLeft: 10,
  },
  title: {
    color: '#FFFFFF',
    fontSize: 26,
    fontWeight: '800',
    marginTop: 28,
  },
  subtitle: {
    color: '#D3D9F2',
    fontSize: 14,
    marginTop: 6,
    lineHeight: 20,
    maxWidth: '80%',
  },
});