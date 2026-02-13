import React, { useState, useEffect } from 'react';
import { View, Text, TouchableOpacity, StyleSheet, ScrollView, TextInput, Alert, ActivityIndicator } from 'react-native';
import { router } from 'expo-router';

export default function LogTreatmentScreen() {
  const [treatments, setTreatments] = useState([]);
  const [selectedTreatment, setSelectedTreatment] = useState(null);
  const [effectiveness, setEffectiveness] = useState(5);
  const [duration, setDuration] = useState('');
  const [notes, setNotes] = useState('');
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchTreatments();
  }, []);

  const fetchTreatments = async () => {
    try {
      const response = await fetch('http://localhost:8000/v1/treatments');
      if (!response.ok) {
        throw new Error(`HTTP ${response.status}`);
      }
      const data = await response.json();
      setTreatments(data);
      if (data.length > 0) {
        setSelectedTreatment(data[0]);
      }
    } catch (error) {
      console.error('Failed to fetch treatments:', error);
      Alert.alert('Error', 'Failed to load treatments. Using default list.');
      // Fallback to mock data if API fails
      const mockTreatments = [
        { id: 1, name: 'Increase Fiber Intake', category: 'diet' },
        { id: 2, name: 'Increase Water Intake', category: 'hydration' },
        { id: 3, name: 'Gentle Stretching', category: 'exercise' },
        { id: 4, name: 'Stress Management', category: 'stress' },
        { id: 5, name: 'Regular Exercise', category: 'exercise' },
        { id: 6, name: 'Probiotic Supplement', category: 'diet' },
        { id: 7, name: 'Sleep Optimization', category: 'sleep' },
      ];
      setTreatments(mockTreatments);
      if (mockTreatments.length > 0) {
        setSelectedTreatment(mockTreatments[0]);
      }
    } finally {
      setLoading(false);
    }
  };

  const handleSubmit = async () => {
    if (!selectedTreatment) {
      Alert.alert('Error', 'Please select a treatment');
      return;
    }

    if (!effectiveness || effectiveness < 0 || effectiveness > 10) {
      Alert.alert('Error', 'Please rate effectiveness 0-10');
      return;
    }

    try {
      const log = {
        treatment_id: selectedTreatment.id,
        effectiveness: parseInt(effectiveness),
        duration_minutes: duration ? parseInt(duration) : null,
        notes,
      };

      const response = await fetch('http://localhost:8000/v1/logs/treatment', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(log),
      });

      if (!response.ok) {
        throw new Error(`HTTP ${response.status}`);
      }

      const result = await response.json();
      console.log('Treatment logged:', result);
      Alert.alert('Success', 'Treatment logged!');
      router.back();
    } catch (error) {
      console.error('Failed to save treatment log:', error);
      Alert.alert('Error', 'Failed to save treatment log');
    }
  };

  if (loading) {
    return (
      <View style={[styles.container, styles.centerContent]}>
        <ActivityIndicator size="large" color="#007AFF" />
      </View>
    );
  }

  return (
    <ScrollView style={styles.container}>
      <Text style={styles.title}>Log Treatment/Intervention</Text>

      <View style={styles.section}>
        <Text style={styles.label}>Select Treatment</Text>
        <View style={styles.treatmentList}>
          {treatments.map((treatment) => (
            <TouchableOpacity
              key={treatment.id}
              style={[
                styles.treatmentOption,
                selectedTreatment?.id === treatment.id && styles.selectedTreatment,
              ]}
              onPress={() => setSelectedTreatment(treatment)}
            >
              <View>
                <Text style={[styles.treatmentName, selectedTreatment?.id === treatment.id && styles.selectedText]}>
                  {treatment.name}
                </Text>
                <Text style={[styles.treatmentCategory, selectedTreatment?.id === treatment.id && styles.selectedSubtext]}>
                  {treatment.category}
                </Text>
              </View>
              {selectedTreatment?.id === treatment.id && (
                <Text style={styles.checkmark}>✓</Text>
              )}
            </TouchableOpacity>
          ))}
        </View>
      </View>

      <View style={styles.section}>
        <Text style={styles.label}>Effectiveness: {effectiveness}/10</Text>
        <View style={styles.sliderContainer}>
          {[0, 2, 4, 6, 8, 10].map((num) => (
            <TouchableOpacity
              key={num}
              style={[styles.numberButton, effectiveness === num && styles.selectedButton]}
              onPress={() => setEffectiveness(num)}
            >
              <Text style={styles.numberText}>{num}</Text>
            </TouchableOpacity>
          ))}
        </View>
        <Text style={styles.hint}>0 = No effect, 10 = Very effective</Text>
      </View>

      <View style={styles.section}>
        <Text style={styles.label}>Duration (minutes)</Text>
        <TextInput
          style={styles.input}
          placeholder="e.g., 30"
          value={duration}
          onChangeText={setDuration}
          keyboardType="number-pad"
        />
      </View>

      <View style={styles.section}>
        <Text style={styles.label}>Notes</Text>
        <TextInput
          style={[styles.input, styles.multilineInput]}
          placeholder="How did it go? Any observations?"
          value={notes}
          onChangeText={setNotes}
          multiline
          numberOfLines={4}
        />
      </View>

      <View style={styles.infoCard}>
        <Text style={styles.infoTitle}>💡 Track Your Progress</Text>
        <Text style={styles.infoText}>
          Logging treatments helps you identify which lifestyle interventions work best for you.
        </Text>
      </View>

      <TouchableOpacity style={styles.submitButton} onPress={handleSubmit}>
        <Text style={styles.submitText}>Save Treatment Log</Text>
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
  centerContent: {
    justifyContent: 'center',
    alignItems: 'center',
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
    marginBottom: 12,
  },
  treatmentList: {
    gap: 10,
  },
  treatmentOption: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 12,
    borderWidth: 2,
    borderColor: '#ddd',
    borderRadius: 8,
    justifyContent: 'space-between',
  },
  selectedTreatment: {
    borderColor: '#007AFF',
    backgroundColor: '#E8F4FF',
  },
  treatmentName: {
    fontSize: 16,
    fontWeight: '600',
    color: '#333',
    marginBottom: 4,
  },
  selectedText: {
    color: '#007AFF',
  },
  treatmentCategory: {
    fontSize: 12,
    color: '#999',
  },
  selectedSubtext: {
    color: '#0051BA',
  },
  checkmark: {
    fontSize: 20,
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
  input: {
    borderWidth: 1,
    borderColor: '#ddd',
    borderRadius: 8,
    padding: 12,
    fontSize: 16,
  },
  multilineInput: {
    height: 100,
    textAlignVertical: 'top',
  },
  infoCard: {
    backgroundColor: '#E3F2FD',
    padding: 15,
    borderRadius: 8,
    marginBottom: 15,
    borderLeftWidth: 4,
    borderLeftColor: '#2196F3',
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
