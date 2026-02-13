import React, { useState } from 'react';
import { View, Text, TouchableOpacity, StyleSheet, ScrollView, Alert, TextInput, Modal, Switch } from 'react-native';
import { DateTimePickerAndroid } from '@react-native-community/datetimepicker';

export default function SettingsScreen() {
  const [morningTime, setMorningTime] = useState('09:00');
  const [eveningTime, setEveningTime] = useState('20:00');
  const [timezone, setTimezone] = useState('UTC');
  const [notificationsEnabled, setNotificationsEnabled] = useState(true);
  const [editModalVisible, setEditModalVisible] = useState(false);
  const [tempMorningTime, setTempMorningTime] = useState(morningTime);
  const [tempEveningTime, setTempEveningTime] = useState(eveningTime);

  const handleEditNotifications = () => {
    setTempMorningTime(morningTime);
    setTempEveningTime(eveningTime);
    setEditModalVisible(true);
  };

  const handleSaveNotifications = () => {
    // Validate times
    if (!tempMorningTime.match(/^\d{2}:\d{2}$/) || !tempEveningTime.match(/^\d{2}:\d{2}$/)) {
      Alert.alert('Error', 'Please enter times in HH:MM format');
      return;
    }
    setMorningTime(tempMorningTime);
    setEveningTime(tempEveningTime);
    setEditModalVisible(false);
    Alert.alert('Success', 'Notification times updated!');
    // TODO: Send to API - POST /v1/notifications/preferences
  };

  const handleExport = async () => {
    try {
      Alert.alert(
        'Export Data',
        'Your data will be exported as CSV and downloaded.',
        [
          { text: 'Cancel', onPress: () => {}, style: 'cancel' },
          {
            text: 'Export',
            onPress: () => {
              // TODO: Call API - GET /v1/users/me/export
              Alert.alert('Success', 'CSV file downloaded to your device');
            },
          },
        ]
      );
    } catch (error) {
      Alert.alert('Error', 'Failed to export data');
    }
  };

  const handleDeleteData = () => {
    Alert.alert(
      'Delete All Data',
      'This action cannot be undone. All your logs and personal data will be permanently deleted.',
      [
        { text: 'Cancel', onPress: () => {}, style: 'cancel' },
        {
          text: 'Delete',
          onPress: () => {
            Alert.prompt(
              'Confirm Deletion',
              'Type "DELETE" to confirm:',
              [
                { text: 'Cancel', onPress: () => {}, style: 'cancel' },
                {
                  text: 'Delete',
                  onPress: (text) => {
                    if (text === 'DELETE') {
                      performDelete();
                    } else {
                      Alert.alert('Cancelled', 'Please type DELETE to confirm');
                    }
                  },
                  style: 'destructive',
                },
              ],
              'plain-text'
            );
          },
          style: 'destructive',
        },
      ]
    );
  };

  const performDelete = async () => {
    try {
      // TODO: Call API - DELETE /v1/users/me
      Alert.alert('Success', 'Your data has been deleted');
      // TODO: Navigate to login screen
    } catch (error) {
      Alert.alert('Error', 'Failed to delete data');
    }
  };

  return (
    <ScrollView style={styles.container}>
      <Text style={styles.title}>Settings</Text>

      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Notifications</Text>
        <View style={styles.notificationRow}>
          <View>
            <Text style={styles.label}>Morning Reminder</Text>
            <Text style={styles.timeValue}>{morningTime}</Text>
          </View>
          <Switch
            value={notificationsEnabled}
            onValueChange={setNotificationsEnabled}
            trackColor={{ false: '#ddd', true: '#81C784' }}
            thumbColor={notificationsEnabled ? '#007AFF' : '#f4f3f4'}
          />
        </View>

        <View style={styles.notificationRow}>
          <View>
            <Text style={styles.label}>Evening Reminder</Text>
            <Text style={styles.timeValue}>{eveningTime}</Text>
          </View>
          <Text style={styles.statusText}>
            {notificationsEnabled ? '✓ Enabled' : '✗ Disabled'}
          </Text>
        </View>

        <View style={styles.timezoneRow}>
          <Text style={styles.label}>Timezone</Text>
          <Text style={styles.timezoneValue}>{timezone}</Text>
        </View>

        <TouchableOpacity style={styles.button} onPress={handleEditNotifications}>
          <Text style={styles.buttonText}>Edit Times</Text>
        </TouchableOpacity>
      </View>

      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Data Management</Text>
        <Text style={styles.sectionText}>
          Download all your health logs as a CSV file for your personal records.
        </Text>
        <TouchableOpacity style={styles.button} onPress={handleExport}>
          <Text style={styles.buttonText}>📥 Export as CSV</Text>
        </TouchableOpacity>
      </View>

      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Privacy & Account</Text>
        <Text style={styles.sectionText}>
          This will permanently delete all your account data, logs, and personal information.
        </Text>
        <TouchableOpacity style={[styles.button, styles.dangerButton]} onPress={handleDeleteData}>
          <Text style={styles.buttonText}>🗑️ Delete My Account & Data</Text>
        </TouchableOpacity>
      </View>

      <View style={styles.disclaimerCard}>
        <Text style={styles.disclaimerTitle}>⚕️ Medical Disclaimer</Text>
        <Text style={styles.disclaimer}>
          This app is for wellness tracking only and is not a substitute for professional medical advice. Always consult with healthcare professionals for medical concerns, diagnoses, or treatment.
        </Text>
      </View>

      <View style={styles.disclaimerCard}>
        <Text style={styles.disclaimerTitle}>🔒 Privacy Notice</Text>
        <Text style={styles.disclaimer}>
          Your data is stored securely on our servers. We never sell your data. You can request a copy or deletion anytime.
        </Text>
      </View>

      <Modal
        visible={editModalVisible}
        transparent
        animationType="slide"
        onRequestClose={() => setEditModalVisible(false)}
      >
        <View style={styles.modalOverlay}>
          <View style={styles.modalContent}>
            <Text style={styles.modalTitle}>Edit Notification Times</Text>

            <View style={styles.modalSection}>
              <Text style={styles.modalLabel}>Morning Reminder (HH:MM)</Text>
              <TextInput
                style={styles.timeInput}
                value={tempMorningTime}
                onChangeText={setTempMorningTime}
                placeholder="09:00"
                placeholderTextColor="#999"
              />
            </View>

            <View style={styles.modalSection}>
              <Text style={styles.modalLabel}>Evening Reminder (HH:MM)</Text>
              <TextInput
                style={styles.timeInput}
                value={tempEveningTime}
                onChangeText={setTempEveningTime}
                placeholder="20:00"
                placeholderTextColor="#999"
              />
            </View>

            <View style={styles.modalButtonContainer}>
              <TouchableOpacity
                style={[styles.modalButton, styles.cancelButton]}
                onPress={() => setEditModalVisible(false)}
              >
                <Text style={styles.modalButtonText}>Cancel</Text>
              </TouchableOpacity>
              <TouchableOpacity
                style={[styles.modalButton, styles.saveButton]}
                onPress={handleSaveNotifications}
              >
                <Text style={styles.modalButtonText}>Save</Text>
              </TouchableOpacity>
            </View>
          </View>
        </View>
      </Modal>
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
    marginBottom: 20,
    borderWidth: 1,
    borderColor: '#e0e0e0',
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    marginBottom: 15,
  },
  sectionText: {
    fontSize: 14,
    color: '#666',
    marginBottom: 15,
    lineHeight: 20,
  },
  notificationRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: 12,
    borderBottomWidth: 1,
    borderBottomColor: '#eee',
  },
  label: {
    fontSize: 16,
    fontWeight: '600',
    color: '#333',
    marginBottom: 4,
  },
  timeValue: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#007AFF',
  },
  statusText: {
    fontSize: 14,
    fontWeight: '600',
    color: '#34C759',
  },
  timezoneRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: 12,
  },
  timezoneValue: {
    fontSize: 16,
    color: '#007AFF',
    fontWeight: '600',
  },
  button: {
    backgroundColor: '#007AFF',
    height: 44,
    borderRadius: 8,
    justifyContent: 'center',
    alignItems: 'center',
    marginTop: 15,
  },
  dangerButton: {
    backgroundColor: '#FF3B30',
  },
  buttonText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: 'bold',
  },
  disclaimerCard: {
    backgroundColor: '#FFF8E1',
    borderLeftWidth: 4,
    borderLeftColor: '#FFC107',
    padding: 15,
    borderRadius: 8,
    marginBottom: 15,
  },
  disclaimerTitle: {
    fontSize: 16,
    fontWeight: 'bold',
    marginBottom: 8,
    color: '#333',
  },
  disclaimer: {
    fontSize: 13,
    color: '#666',
    lineHeight: 20,
  },
  modalOverlay: {
    flex: 1,
    backgroundColor: 'rgba(0, 0, 0, 0.5)',
    justifyContent: 'flex-end',
  },
  modalContent: {
    backgroundColor: '#fff',
    borderTopLeftRadius: 20,
    borderTopRightRadius: 20,
    padding: 20,
    paddingBottom: 30,
  },
  modalTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    marginBottom: 20,
    textAlign: 'center',
  },
  modalSection: {
    marginBottom: 20,
  },
  modalLabel: {
    fontSize: 16,
    fontWeight: '600',
    marginBottom: 8,
  },
  timeInput: {
    borderWidth: 1,
    borderColor: '#ddd',
    borderRadius: 8,
    padding: 12,
    fontSize: 18,
    fontWeight: 'bold',
    textAlign: 'center',
  },
  modalButtonContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    gap: 10,
    marginTop: 20,
  },
  modalButton: {
    flex: 1,
    paddingVertical: 12,
    borderRadius: 8,
    alignItems: 'center',
  },
  cancelButton: {
    backgroundColor: '#ddd',
  },
  saveButton: {
    backgroundColor: '#007AFF',
  },
  modalButtonText: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#fff',
  },
});