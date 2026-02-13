import React from 'react';
import { View, Text, Button } from 'react-native';

export default function HomeScreen({ navigation }) {
  return (
    <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center' }}>
      <Text>Home Dashboard</Text>
      <Button title="Log Stool" onPress={() => navigation.navigate('LogStool')} />
      {/* Add quick add buttons */}
    </View>
  );
}