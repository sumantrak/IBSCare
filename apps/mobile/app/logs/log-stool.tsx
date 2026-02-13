import React, { useState } from 'react';
import { View, Text, TouchableOpacity, StyleSheet, ScrollView, Alert } from 'react-native';
import { router } from 'expo-router';

export default function LogStoolScreen() {
  const [bristol, setBristol] = useState(4);
  const [urgency, setUrgency] = useState(1);
  const [pain, setPain] = useState(0);
  const [blood, setBlood] = useState(false);
  const [mucus, setMucus] = useState(false);

  const handleSubmit = async () => {
    try {
      const log = {
        timestamp: new Date().toISOString(),
        bristol_type: bristol,
        urgency,
        blood,
        mucus,
        pain,
        notes: '',
      };
      
      console.log('Stool log:', log);
      // TODO: Send to API
      Alert.alert('Success', 'Stool log saved!');
      router.back();
    } catch (error) {
      Alert.alert('Error', 'Failed to save stool log');
    }
  };

  return (
    <ScrollView style={styles.container}>
      <Text style={styles.title}>Log Stool</Text>

      <View style={styles.section}>
        <Text style={styles.label}>Bristol Type: {bristol}</Text>
        <View style={styles.sliderContainer}>
          {[1, 2, 3, 4, 5, 6, 7].map((num) => (
            <TouchableOpacity
              key={num}
              style={[styles.numberButton, bristol === num && styles.selectedButton]}
              onPress={() => setBristol(num)}
            >
              <Text style={styles.numberText}>{num}</Text>
            </TouchableOpacity>
          ))}
        </View>
        <Text style={styles.hint}>1 = Hard, 7 = Loose</Text>
      </View>

      <View style={styles.section}>
        <Text style={styles.label}>Urgency: {urgency}</Text>
        <View style={styles.sliderContainer}>
          {[0, 1, 2, 3].map((num) => (
            <TouchableOpacity
              key={num}
              style={[styles.numberButton, urgency === num && styles.selectedButton]}
              onPress={() => setUrgency(num)}
            >
              <Text style={styles.numberText}>{num}</Text>
            </TouchableOpacity>
          ))}
        </View>
        <Text style={styles.hint}>0 = None, 3 = Urgent</Text>
      </View>

      <View style={styles.section}>
        <Text style={styles.label}>Pain: {pain}</Text>
        <View style={styles.sliderContainer}>
          {[0, 2, 4, 6, 8, 10].map((num) => (
            <TouchableOpacity
              key={num}
              style={[styles.numberButton, pain === num && styles.selectedButton]}
              onPress={() => setPain(num)}
            >
              <Text style={styles.numberText}>{num}</Text>
            </TouchableOpacity>
          ))}
        </View>
        <Text style={styles.hint}>0 = None, 10 = Severe</Text>
      </View>

      <View style={styles.checkboxContainer}>
        <TouchableOpacity
          style={[styles.checkbox, blood && styles.checkedCheckbox]}
          onPress={() => setBlood(!blood)}
        >
          <Text style={styles.checkboxText}>{blood ? '✓' : ''}</Text>
        </TouchableOpacity>
        <Text style={styles.checkboxLabel}>Blood Present</Text>
      </View>

      <View style={styles.checkboxContainer}>
        <TouchableOpacity
          style={[styles.checkbox, mucus && styles.checkedCheckbox]}
          onPress={() => setMucus(!mucus)}
        >
          <Text style={styles.checkboxText}>{mucus ? '✓' : ''}</Text>
        </TouchableOpacity>
        <Text style={styles.checkboxLabel}>Mucus Present</Text>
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
  checkboxContainer: {
    backgroundColor: '#fff',
    padding: 15,
    borderRadius: 8,
    marginBottom: 15,
    flexDirection: 'row',
    alignItems: 'center',
  },
  checkbox: {
    width: 24,
    height: 24,
    borderRadius: 4,
    borderWidth: 2,
    borderColor: '#007AFF',
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 10,
  },
  checkedCheckbox: {
    backgroundColor: '#007AFF',
  },
  checkboxText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: 'bold',
  },
  checkboxLabel: {
    fontSize: 16,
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
