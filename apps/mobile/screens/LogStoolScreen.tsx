import React, { useState } from 'react';
import { View, Text, TextInput, Button, StyleSheet } from 'react-native';
import * as SecureStore from 'expo-secure-store';

const API_BASE = 'http://localhost:8000/v1';

export default function LogStoolScreen({ navigation }) {
  const [bristol, setBristol] = useState('');
  const [urgency, setUrgency] = useState('');
  const [blood, setBlood] = useState(false);
  const [mucus, setMucus] = useState(false);
  const [pain, setPain] = useState('');
  const [notes, setNotes] = useState('');

  const handleSubmit = async () => {
    const token = await SecureStore.getItemAsync('token');
    const response = await fetch(`${API_BASE}/logs/stool`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${token}`,
      },
      body: JSON.stringify({
        id: Date.now().toString(), // Simple UUID
        timestamp: new Date().toISOString(),
        bristol_type: parseInt(bristol),
        urgency: parseInt(urgency),
        blood,
        mucus,
        pain: parseInt(pain),
        notes,
      }),
    });
    const data = await response.json();
    if (response.ok) {
      alert('Logged successfully');
      navigation.goBack();
    } else {
      alert(data.detail);
    }
  };

  return (
    <View style={styles.container}>
      <Text>Log Stool</Text>
      <TextInput placeholder="Bristol Type (1-7)" value={bristol} onChangeText={setBristol} keyboardType="numeric" style={styles.input} />
      <TextInput placeholder="Urgency (0-3)" value={urgency} onChangeText={setUrgency} keyboardType="numeric" style={styles.input} />
      <TextInput placeholder="Pain (0-10)" value={pain} onChangeText={setPain} keyboardType="numeric" style={styles.input} />
      <TextInput placeholder="Notes" value={notes} onChangeText={setNotes} style={styles.input} />
      <Button title="Submit" onPress={handleSubmit} />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 20 },
  input: { borderWidth: 1, padding: 10, marginVertical: 10 },
});