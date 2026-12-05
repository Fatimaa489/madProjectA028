import { useState } from 'react';
import { View, Text, ScrollView, Alert, StyleSheet } from 'react-native';
import { Stack, router } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';
import FormInput from '../components/FormInput';
import CategoryChip from '../components/CategoryChip';
import AppButton from '../components/AppButton';
import { categories } from '../data/books';

const bookCategories = categories.slice(1);
const conditions = ['Like New', 'Good', 'Fair'];
const types = ['Lend', 'Exchange'];

export default function AddBookScreen() {
  const [title, setTitle] = useState('');
  const [author, setAuthor] = useState('');
  const [location, setLocation] = useState('');
  const [description, setDescription] = useState('');
  const [category, setCategory] = useState('Textbook');
  const [condition, setCondition] = useState('Good');
  const [type, setType] = useState('Lend');
  const [errors, setErrors] = useState({});

  const handleSubmit = () => {
    const newErrors = {};
    if (title.trim() === '') {
      newErrors.title = 'Please enter the book title';
    }
    if (author.trim() === '') {
      newErrors.author = 'Please enter the author name';
    }
    setErrors(newErrors);

    if (Object.keys(newErrors).length > 0) {
      return;
    }

    Alert.alert(
      'Book listed',
      `"${title.trim()}" is now available to ${type.toLowerCase()}.`,
      [{ text: 'OK', onPress: () => router.back() }]
    );
  };

  return (
    <ScrollView
      style={styles.container}
      contentContainerStyle={styles.content}
      keyboardShouldPersistTaps="handled"
    >
      <Stack.Screen options={{ title: 'Add a Book' }} />

      <View style={styles.banner}>
        <View style={styles.circleBig} />
        <View style={styles.circleSmall} />
        <Ionicons
          name="add-circle"
          size={50}
          color="#BFE0F7"
          style={styles.bannerIcon}
        />
        <Text style={styles.heading}>List your book</Text>
        <Text style={styles.subheading}>
          Share a book you have finished with someone who needs it.
        </Text>
      </View>

      <FormInput
        icon="book-outline"
        label="Book title"
        placeholder="e.g. Clean Code"
        value={title}
        onChangeText={setTitle}
        error={errors.title}
      />
      <FormInput
        icon="person-outline"
        label="Author"
        placeholder="e.g. Robert C. Martin"
        value={author}
        onChangeText={setAuthor}
        error={errors.author}
      />
      <FormInput
        icon="location-outline"
        label="Your area"
        placeholder="e.g. Model Town, Lahore"
        value={location}
        onChangeText={setLocation}
      />

      <Text style={styles.label}>Category</Text>
      <View style={styles.chipsRow}>
        {bookCategories.map((item) => (
          <CategoryChip
            key={item}
            label={item}
            selected={category === item}
            onPress={() => setCategory(item)}
          />
        ))}
      </View>

      <Text style={styles.label}>Condition</Text>
      <View style={styles.chipsRow}>
        {conditions.map((item) => (
          <CategoryChip
            key={item}
            label={item}
            selected={condition === item}
            onPress={() => setCondition(item)}
          />
        ))}
      </View>

      <Text style={styles.label}>I want to</Text>
      <View style={styles.chipsRow}>
        {types.map((item) => (
          <CategoryChip
            key={item}
            label={item}
            selected={type === item}
            onPress={() => setType(item)}
          />
        ))}
      </View>

      <FormInput
        icon="document-text-outline"
        label="Description (optional)"
        placeholder="Write a few lines about the book"
        value={description}
        onChangeText={setDescription}
        multiline
      />

      <AppButton title="List Book" onPress={handleSubmit} style={styles.submit} />
      <AppButton
        title="Cancel"
        variant="soft"
        onPress={() => router.back()}
        style={styles.cancel}
      />
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F3F7FC',
  },
  content: {
    padding: 16,
    paddingBottom: 40,
  },
  banner: {
    backgroundColor: '#26305F',
    borderRadius: 28,
    padding: 22,
    overflow: 'hidden',
  },
  circleBig: {
    position: 'absolute',
    width: 160,
    height: 160,
    borderRadius: 80,
    backgroundColor: '#34417A',
    top: -55,
    right: -40,
  },
  circleSmall: {
    position: 'absolute',
    width: 80,
    height: 80,
    borderRadius: 40,
    backgroundColor: '#BFE0F7',
    bottom: -28,
    right: 70,
    opacity: 0.9,
  },
  bannerIcon: {
    position: 'absolute',
    top: 18,
    right: 20,
  },
  heading: {
    fontSize: 22,
    fontWeight: '800',
    color: '#FFFFFF',
  },
  subheading: {
    fontSize: 14,
    color: '#D3D9F2',
    marginTop: 6,
    lineHeight: 20,
    maxWidth: '75%',
  },
  label: {
    fontSize: 14,
    fontWeight: '700',
    color: '#1D2340',
    marginTop: 20,
    marginBottom: 10,
  },
  chipsRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    rowGap: 8,
  },
  submit: {
    marginTop: 28,
  },
  cancel: {
    marginTop: 12,
  },
});