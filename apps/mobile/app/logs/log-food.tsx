import React, { useState } from 'react';
import { View, Text, TouchableOpacity, StyleSheet, ScrollView, TextInput, Alert } from 'react-native';
import { router } from 'expo-router';

export default function LogFoodScreen() {
  const [foodItems, setFoodItems] = useState('');

  const handleSubmit = async () => {
    if (!foodItems.trim()) {
      Alert.alert('Error', 'Please enter food items');
      return;
    }

    try {
      const log = {
        timestamp: new Date().toISOString(),
        free_text: foodItems,
        parsed_items: foodItems.split(',').map((item) => item.trim()),
        nutrients: null,
      };
      
      console.log('Food log:', log);
      // TODO: Send to API
      Alert.alert('Success', 'Food log saved!');
      router.back();
    } catch (error) {
      Alert.alert('Error', 'Failed to save food log');
    }
  };

  return (
    <ScrollView style={styles.container}>
      <Text style={styles.title}>Log Food</Text>

      <View style={styles.section}>
        <Text style={styles.label}>What did you eat?</Text>
        <TextInput
          style={styles.textInput}
          placeholder="Enter food items (comma-separated)"
          value={foodItems}
          onChangeText={setFoodItems}
          multiline
          numberOfLines={6}
        />
        <Text style={styles.hint}>
          Example: Chicken, Brown rice, Broccoli, Olive oil
        </Text>
      </View>

      <View style={styles.infoCard}>
        <Text style={styles.infoTitle}>💡 Tip</Text>
        <Text style={styles.infoText}>
          Logging your food helps identify which foods might trigger symptoms. Include preparation methods for better insights.
        </Text>
      </View>

      <TouchableOpacity style={styles.submitButton} onPress={handleSubmit}>
        <Text style={styles.submitText}>Save Log</Text>
      </TouchableOpacity>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
    backgroundColor: '#f5f5f5',
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    marginBottom: 20,
  },
  section: {
    backgroundColor: '#fff',
    padding: 15,
    borderRadius: 8,
    marginBottom: 15,
  },
  label: {
    fontSize: 18,
    fontWeight: 'bold',
    marginBottom: 10,
  },
  textInput: {
    borderWidth: 1,
    borderColor: '#ddd',
    borderRadius: 8,
    padding: 12,
    fontSize: 16,
    height: 120,
    textAlignVertical: 'top',
    marginBottom: 10,
  },
  hint: {
    fontSize: 12,
    color: '#666',
    fontStyle: 'italic',
  },
  infoCard: {
    backgroundColor: '#FFF3CD',
    padding: 15,
    borderRadius: 8,
    marginBottom: 15,
    borderLeftWidth: 4,
    borderLeftColor: '#FFC107',
  },
  infoTitle: {
    fontSize: 16,
    fontWeight: 'bold',
    marginBottom: 5,
  },
  infoText: {
    fontSize: 14,
    lineHeight: 20,
  },
  submitButton: {
    backgroundColor: '#34C759',
    paddingVertical: 15,
    borderRadius: 8,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 20,
  },
  submitText: {
    color: '#fff',
    fontSize: 18,
    fontWeight: 'bold',
  },
});
