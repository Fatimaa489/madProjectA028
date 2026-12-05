import { useState } from 'react';
import { View, Text, TextInput, StyleSheet } from 'react-native';
import { Ionicons } from '@expo/vector-icons';

export default function FormInput({ label, icon, error, multiline, ...props }) {
  const [focused, setFocused] = useState(false);

  return (
    <View style={styles.wrapper}>
      <Text style={styles.label}>{label}</Text>
      <View
        style={[
          styles.box,
          multiline && styles.boxMultiline,
          focused && styles.boxFocused,
          error && styles.boxError,
        ]}
      >
        {icon ? (
          <Ionicons
            name={icon}
            size={20}
            color={focused ? '#26305F' : '#8B90AB'}
            style={[styles.icon, multiline && styles.iconTop]}
          />
        ) : null}
        <TextInput
          style={[styles.input, multiline && styles.inputMultiline]}
          placeholderTextColor="#8B90AB"
          multiline={multiline}
          onFocus={() => setFocused(true)}
          onBlur={() => setFocused(false)}
          {...props}
        />
      </View>
      {error ? <Text style={styles.error}>{error}</Text> : null}
    </View>
  );
}

const styles = StyleSheet.create({
  wrapper: {
    marginTop: 18,
  },
  label: {
    fontSize: 14,
    fontWeight: '700',
    color: '#1D2340',
    marginBottom: 8,
  },
  box: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#FFFFFF',
    borderRadius: 16,
    borderWidth: 1.5,
    borderColor: '#DDE6F3',
    paddingHorizontal: 14,
  },
  boxMultiline: {
    alignItems: 'flex-start',
  },
  boxFocused: {
    borderColor: '#26305F',
  },
  boxError: {
    borderColor: '#D6336C',
    backgroundColor: '#FFF5F8',
  },
  icon: {
    marginRight: 10,
  },
  iconTop: {
    marginTop: 14,
  },
  input: {
    flex: 1,
    paddingVertical: 13,
    fontSize: 15,
    color: '#1D2340',
  },
  inputMultiline: {
    minHeight: 100,
    textAlignVertical: 'top',
  },
  error: {
    fontSize: 12,
    color: '#B02D5A',
    marginTop: 6,
    fontWeight: '600',
  },
});