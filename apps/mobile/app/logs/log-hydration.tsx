import React, { useState } from 'react';
import { View, Text, TouchableOpacity, StyleSheet, ScrollView, TextInput, Alert } from 'react-native';
import { router } from 'expo-router';

export default function LogHydrationScreen() {
  const [amount, setAmount] = useState(250);
  const [notes, setNotes] = useState('');

  const handleQuickAdd = (ml: number) => {
    setAmount(amount + ml);
  };

  const handleSubmit = async () => {
    try {
      const log = {
        timestamp: new Date().toISOString(),
        amount_ml: amount,
        notes,
      };
      
      console.log('Hydration log:', log);
      // TODO: Send to API
      Alert.alert('Success', `Logged ${amount}ml of water!`);
      router.back();
    } catch (error) {
      Alert.alert('Error', 'Failed to save hydration log');
    }
  };

  return (
    <ScrollView style={styles.container}>
      <Text style={styles.title}>Log Hydration</Text>

      <View style={styles.amountCard}>
        <Text style={styles.amountLabel}>Amount: {amount}ml</Text>
        <View style={styles.amountInputContainer}>
          <TouchableOpacity
            style={styles.minusButton}
            onPress={() => setAmount(Math.max(0, amount - 50))}
          >
            <Text style={styles.buttonText}>−</Text>
          </TouchableOpacity>
          <TextInput
            style={styles.amountInput}
            value={String(amount)}
            onChangeText={(text) => setAmount(parseInt(text) || 0)}
            keyboardType="number-pad"
          />
          <TouchableOpacity
            style={styles.plusButton}
            onPress={() => setAmount(amount + 50)}
          >
            <Text style={styles.buttonText}>+</Text>
          </TouchableOpacity>
        </View>
      </View>

      <View style={styles.section}>
        <Text style={styles.label}>Quick Add</Text>
        <View style={styles.buttonGrid}>
          <TouchableOpacity
            style={styles.quickButton}
            onPress={() => handleQuickAdd(250)}
          >
            <Text style={styles.quickButtonText}>+250ml</Text>
            <Text style={styles.quickButtonSubtext}>Glass</Text>
          </TouchableOpacity>
          <TouchableOpacity
            style={styles.quickButton}
            onPress={() => handleQuickAdd(500)}
          >
            <Text style={styles.quickButtonText}>+500ml</Text>
            <Text style={styles.quickButtonSubtext}>Bottle</Text>
          </TouchableOpacity>
          <TouchableOpacity
            style={styles.quickButton}
            onPress={() => handleQuickAdd(750)}
          >
            <Text style={styles.quickButtonText}>+750ml</Text>
            <Text style={styles.quickButtonSubtext}>Large</Text>
          </TouchableOpacity>
          <TouchableOpacity
            style={styles.quickButton}
            onPress={() => handleQuickAdd(1000)}
          >
            <Text style={styles.quickButtonText}>+1L</Text>
            <Text style={styles.quickButtonSubtext}>Extra</Text>
          </TouchableOpacity>
        </View>
      </View>

      <View style={styles.section}>
        <Text style={styles.label}>Notes</Text>
        <TextInput
          style={styles.textInput}
          placeholder="Water, tea, coffee, juice, etc."
          value={notes}
          onChangeText={setNotes}
          multiline
          numberOfLines={3}
        />
      </View>

      <View style={styles.tipsCard}>
        <Text style={styles.tipsTitle}>💧 Hydration Tip</Text>
        <Text style={styles.tipsText}>
          Most people should aim for at least 8 glasses (2 liters) of water daily. Adjust based on activity level and climate.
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
  amountCard: {
    backgroundColor: '#fff',
    padding: 20,
    borderRadius: 8,
    marginBottom: 20,
    alignItems: 'center',
  },
  amountLabel: {
    fontSize: 24,
    fontWeight: 'bold',
    marginBottom: 15,
  },
  amountInputContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
  },
  minusButton: {
    width: 50,
    height: 50,
    borderRadius: 25,
    backgroundColor: '#FF3B30',
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 10,
  },
  plusButton: {
    width: 50,
    height: 50,
    borderRadius: 25,
    backgroundColor: '#34C759',
    justifyContent: 'center',
    alignItems: 'center',
    marginLeft: 10,
  },
  buttonText: {
    color: '#fff',
    fontSize: 28,
    fontWeight: 'bold',
  },
  amountInput: {
    borderWidth: 2,
    borderColor: '#007AFF',
    borderRadius: 8,
    paddingHorizontal: 15,
    paddingVertical: 10,
    fontSize: 20,
    fontWeight: 'bold',
    width: 100,
    textAlign: 'center',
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
  buttonGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
  },
  quickButton: {
    width: '48%',
    paddingVertical: 12,
    paddingHorizontal: 8,
    backgroundColor: '#E8F4FF',
    borderRadius: 8,
    marginBottom: 10,
    alignItems: 'center',
    borderWidth: 1,
    borderColor: '#007AFF',
  },
  quickButtonText: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#007AFF',
  },
  quickButtonSubtext: {
    fontSize: 12,
    color: '#666',
    marginTop: 2,
  },
  textInput: {
    borderWidth: 1,
    borderColor: '#ddd',
    borderRadius: 8,
    padding: 10,
    fontSize: 16,
    height: 80,
    textAlignVertical: 'top',
  },
  tipsCard: {
    backgroundColor: '#E3F2FD',
    padding: 15,
    borderRadius: 8,
    marginBottom: 15,
    borderLeftWidth: 4,
    borderLeftColor: '#2196F3',
  },
  tipsTitle: {
    fontSize: 16,
    fontWeight: 'bold',
    marginBottom: 5,
  },
  tipsText: {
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
