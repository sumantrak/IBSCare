import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet, ScrollView } from 'react-native';
import { Link } from 'expo-router';

export default function HomeScreen() {
  return (
    <ScrollView style={styles.container}>
      <Text style={styles.title}>Today's Summary</Text>
      
      <View style={styles.summaryCard}>
        <Text style={styles.cardTitle}>Logs Today</Text>
        <Text style={styles.cardText}>Stool: 1 | Hydration: 500ml | Food: 2</Text>
      </View>

      <Text style={styles.sectionTitle}>Quick Add</Text>
      
      <View style={styles.buttonGrid}>
        <Link href="/logs/log-stool" asChild>
          <TouchableOpacity style={styles.quickButton}>
            <Text style={styles.buttonText}>Stool</Text>
          </TouchableOpacity>
        </Link>
        
        <Link href="/logs/log-hydration" asChild>
          <TouchableOpacity style={styles.quickButton}>
            <Text style={styles.buttonText}>Hydration</Text>
          </TouchableOpacity>
        </Link>
        
        <Link href="/logs/log-food" asChild>
          <TouchableOpacity style={styles.quickButton}>
            <Text style={styles.buttonText}>Food</Text>
          </TouchableOpacity>
        </Link>
        
        <Link href="/logs/log-symptoms" asChild>
          <TouchableOpacity style={styles.quickButton}>
            <Text style={styles.buttonText}>Symptoms</Text>
          </TouchableOpacity>
        </Link>

        <Link href="/logs/log-treatment" asChild>
          <TouchableOpacity style={styles.quickButton}>
            <Text style={styles.buttonText}>Treatment</Text>
          </TouchableOpacity>
        </Link>

        <Link href="/logs/log-treatment-adherence" asChild>
          <TouchableOpacity style={[styles.quickButton, styles.adherenceButton]}>
            <Text style={styles.buttonText}>Did I Do It?</Text>
          </TouchableOpacity>
        </Link>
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
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    marginBottom: 20,
  },
  summaryCard: {
    backgroundColor: '#fff',
    padding: 15,
    borderRadius: 8,
    marginBottom: 30,
    borderWidth: 1,
    borderColor: '#e0e0e0',
  },
  cardTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    marginBottom: 10,
  },
  cardText: {
    fontSize: 16,
  },
  sectionTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    marginBottom: 15,
  },
  buttonGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
    gap: 10,
  },
  quickButton: {
    backgroundColor: '#007AFF',
    width: '48%',
    height: 80,
    borderRadius: 8,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 10,
  },
  treatmentButton: {
    backgroundColor: '#FF9500',
  },
  adherenceButton: {
    backgroundColor: '#4CAF50',
  },
  buttonText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: 'bold',
  },
});