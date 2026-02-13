import React, { useState, useEffect } from 'react';
import { View, Text, TouchableOpacity, StyleSheet, ScrollView, Alert, ActivityIndicator } from 'react-native';
import { router } from 'expo-router';

export default function LogTreatmentAdherenceScreen() {
  const [treatments, setTreatments] = useState([]);
  const [selectedTreatment, setSelectedTreatment] = useState(null);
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
      Alert.alert('Error', 'Failed to load treatments');
    } finally {
      setLoading(false);
    }
  };

  const logAdherence = async (completed: boolean) => {
    if (!selectedTreatment) {
      Alert.alert('Error', 'Please select a treatment');
      return;
    }

    try {
      const endpoint = completed 
        ? 'http://localhost:8000/v1/logs/treatment'
        : 'http://localhost:8000/v1/logs/treatment-skipped';

      const payload = completed
        ? {
            treatment_id: selectedTreatment.id,
            effectiveness: 0,
            duration_minutes: null,
            notes: 'Logged as completed',
          }
        : {
            treatment_id: selectedTreatment.id,
            reason: 'Skipped',
            notes: '',
          };

      const response = await fetch(endpoint, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(payload),
      });

      if (!response.ok) {
        throw new Error(`HTTP ${response.status}`);
      }

      const message = completed 
        ? `Great! Logged "${selectedTreatment.name}" as completed.`
        : `Logged that you skipped "${selectedTreatment.name}".`;

      Alert.alert('Success', message, [
        { text: 'OK', onPress: () => router.back() },
        { text: 'Log Another', onPress: () => {
          setSelectedTreatment(treatments[0] || null);
        }},
      ]);
    } catch (error) {
      console.error('Failed to log adherence:', error);
      Alert.alert('Error', 'Failed to log treatment adherence');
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
      <Text style={styles.title}>Treatment Adherence</Text>

      <View style={styles.section}>
        <Text style={styles.label}>Select Treatment</Text>
        <ScrollView 
          style={styles.treatmentList}
          nestedScrollEnabled
        >
          {treatments.map((treatment) => (
            <TouchableOpacity
              key={treatment.id}
              style={[
                styles.treatmentOption,
                selectedTreatment?.id === treatment.id && styles.treatmentOptionSelected,
              ]}
              onPress={() => setSelectedTreatment(treatment)}
            >
              <Text style={[
                styles.treatmentOptionText,
                selectedTreatment?.id === treatment.id && styles.treatmentOptionTextSelected,
              ]}>
                {treatment.name}
              </Text>
              <Text style={styles.treatmentCategory}>{treatment.category}</Text>
            </TouchableOpacity>
          ))}
        </ScrollView>
      </View>

      {selectedTreatment && (
        <View style={styles.section}>
          <Text style={styles.label}>Description</Text>
          <Text style={styles.description}>{selectedTreatment.description}</Text>
          <Text style={styles.instructions}>
            <Text style={styles.instructionsLabel}>How to do it: </Text>
            {selectedTreatment.instructions}
          </Text>
        </View>
      )}

      <View style={styles.actionSection}>
        <TouchableOpacity
          style={[styles.button, styles.completedButton]}
          onPress={() => logAdherence(true)}
        >
          <Text style={styles.buttonText}>✓ I Did It!</Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={[styles.button, styles.skippedButton]}
          onPress={() => logAdherence(false)}
        >
          <Text style={styles.buttonText}>✗ Skipped</Text>
        </TouchableOpacity>
      </View>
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
    color: '#333',
  },
  section: {
    backgroundColor: '#fff',
    padding: 15,
    borderRadius: 8,
    marginBottom: 20,
    borderWidth: 1,
    borderColor: '#e0e0e0',
  },
  label: {
    fontSize: 18,
    fontWeight: 'bold',
    marginBottom: 15,
    color: '#333',
  },
  treatmentList: {
    maxHeight: 200,
  },
  treatmentOption: {
    paddingVertical: 12,
    paddingHorizontal: 15,
    borderRadius: 6,
    marginBottom: 10,
    backgroundColor: '#f9f9f9',
    borderWidth: 1,
    borderColor: '#e0e0e0',
  },
  treatmentOptionSelected: {
    backgroundColor: '#E3F2FD',
    borderColor: '#007AFF',
    borderWidth: 2,
  },
  treatmentOptionText: {
    fontSize: 16,
    fontWeight: '600',
    color: '#333',
  },
  treatmentOptionTextSelected: {
    color: '#007AFF',
  },
  treatmentCategory: {
    fontSize: 12,
    color: '#999',
    marginTop: 4,
    textTransform: 'capitalize',
  },
  description: {
    fontSize: 14,
    color: '#666',
    marginBottom: 15,
    lineHeight: 20,
  },
  instructions: {
    fontSize: 14,
    color: '#666',
    lineHeight: 20,
    fontStyle: 'italic',
  },
  instructionsLabel: {
    fontWeight: 'bold',
    color: '#333',
    fontStyle: 'normal',
  },
  actionSection: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    gap: 15,
    marginBottom: 30,
  },
  button: {
    flex: 1,
    paddingVertical: 15,
    paddingHorizontal: 20,
    borderRadius: 8,
    justifyContent: 'center',
    alignItems: 'center',
  },
  completedButton: {
    backgroundColor: '#4CAF50',
  },
  skippedButton: {
    backgroundColor: '#FF9800',
  },
  buttonText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: 'bold',
  },
});
