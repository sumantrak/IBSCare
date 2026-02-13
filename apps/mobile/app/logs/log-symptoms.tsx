import React, { useState } from 'react';
import { View, Text, TouchableOpacity, StyleSheet, ScrollView, TextInput, Alert } from 'react-native';
import { router } from 'expo-router';

const SYMPTOM_TYPES = ['Bloating', 'Cramps', 'Gas', 'Diarrhea', 'Constipation', 'Nausea', 'Fatigue'];

export default function LogSymptomsScreen() {
  const [selectedType, setSelectedType] = useState('Bloating');
  const [severity, setSeverity] = useState(5);
  const [notes, setNotes] = useState('');

  const handleSubmit = async () => {
    try {
      const log = {
        timestamp: new Date().toISOString(),
        type: selectedType,
        severity,
        notes,
      };
      
      console.log('Symptom log:', log);
      // TODO: Send to API
      Alert.alert('Success', 'Symptom log saved!');
      router.back();
    } catch (error) {
      Alert.alert('Error', 'Failed to save symptom log');
    }
  };

  return (
    <ScrollView style={styles.container}>
      <Text style={styles.title}>Log Symptoms</Text>

      <View style={styles.section}>
        <Text style={styles.label}>Symptom Type</Text>
        <View style={styles.typeGrid}>
          {SYMPTOM_TYPES.map((type) => (
            <TouchableOpacity
              key={type}
              style={[styles.typeButton, selectedType === type && styles.selectedTypeButton]}
              onPress={() => setSelectedType(type)}
            >
              <Text style={[styles.typeButtonText, selectedType === type && styles.selectedTypeText]}>
                {type}
              </Text>
            </TouchableOpacity>
          ))}
        </View>
      </View>

      <View style={styles.section}>
        <Text style={styles.label}>Severity: {severity}</Text>
        <View style={styles.sliderContainer}>
          {[0, 2, 4, 6, 8, 10].map((num) => (
            <TouchableOpacity
              key={num}
              style={[styles.numberButton, severity === num && styles.selectedButton]}
              onPress={() => setSeverity(num)}
            >
              <Text style={styles.numberText}>{num}</Text>
            </TouchableOpacity>
          ))}
        </View>
        <Text style={styles.hint}>0 = None, 10 = Severe</Text>
      </View>

      <View style={styles.section}>
        <Text style={styles.label}>Notes</Text>
        <TextInput
          style={styles.textInput}
          placeholder="Additional details..."
          value={notes}
          onChangeText={setNotes}
          multiline
          numberOfLines={4}
        />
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
  typeGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
  },
  typeButton: {
    width: '48%',
    paddingVertical: 10,
    paddingHorizontal: 8,
    borderRadius: 8,
    borderWidth: 2,
    borderColor: '#ddd',
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 10,
  },
  selectedTypeButton: {
    borderColor: '#007AFF',
    backgroundColor: '#E8F4FF',
  },
  typeButtonText: {
    fontSize: 14,
    fontWeight: '600',
    color: '#000',
  },
  selectedTypeText: {
    color: '#007AFF',
  },
  sliderContainer: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    marginBottom: 10,
  },
  numberButton: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: '#ddd',
    justifyContent: 'center',
    alignItems: 'center',
  },
  selectedButton: {
    backgroundColor: '#007AFF',
  },
  numberText: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#000',
  },
  hint: {
    fontSize: 12,
    color: '#666',
    fontStyle: 'italic',
  },
  textInput: {
    borderWidth: 1,
    borderColor: '#ddd',
    borderRadius: 8,
    padding: 10,
    fontSize: 16,
    height: 100,
    textAlignVertical: 'top',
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
