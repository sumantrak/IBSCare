import { Stack } from 'expo-router';

export default function LogsLayout() {
  return (
    <Stack
      screenOptions={{
        headerShown: true,
        headerBackTitle: 'Back',
      }}
    >
      <Stack.Screen
        name="log-stool"
        options={{
          title: 'Log Stool',
        }}
      />
      <Stack.Screen
        name="log-symptoms"
        options={{
          title: 'Log Symptoms',
        }}
      />
      <Stack.Screen
        name="log-food"
        options={{
          title: 'Log Food',
        }}
      />
      <Stack.Screen
        name="log-hydration"
        options={{
          title: 'Log Hydration',
        }}
      />
      <Stack.Screen
        name="log-treatment"
        options={{
          title: 'Log Treatment',
        }}
      />
      <Stack.Screen
        name="log-treatment-adherence"
        options={{
          title: 'Treatment Adherence',
        }}
      />
    </Stack>
  );
}
