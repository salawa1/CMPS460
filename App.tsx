import React, { useState } from 'react';
import {
  Alert,
  Button,
  SafeAreaView,
  StyleSheet,
  Text,
  TextInput,
  View,
} from 'react-native';
import * as Notifications from 'expo-notifications';

Notifications.setNotificationHandler({
  handleNotification: async () => ({
    shouldShowBanner: true,
    shouldShowList: true,
    shouldPlaySound: true,
    shouldSetBadge: false,
  }),
});

export default function App() {
  const [message, setMessage] = useState('');
  const [status, setStatus] = useState('No reminder scheduled.');
  const [busy, setBusy] = useState(false);

  async function scheduleReminder(seconds: number) {
    const reminderMessage = message.trim();

    if (reminderMessage === '') {
      setStatus('Please enter a reminder message.');
      return;
    }

    setBusy(true);

    try {
      const permission =
        await Notifications.requestPermissionsAsync();

      console.log(
        'Notification permission status:',
        permission.status,
      );

      if (!permission.granted) {
        setStatus('Notification permission denied.');

        Alert.alert(
          'Permission needed',
          'Enable notifications in device settings to receive reminders.',
        );
        return;
      }

      await Notifications.scheduleNotificationAsync({
        content: {
          title: 'Smart Reminder',
          body: reminderMessage,
          sound: 'default',
        },
        trigger: {
          type: Notifications.SchedulableTriggerInputTypes.TIME_INTERVAL,
          seconds,
        },
      });

      setStatus(`Reminder scheduled in ${seconds} seconds.`);
    } catch (error) {
      console.log('Notification error:', error);
      setStatus('Unable to schedule the reminder.');

      Alert.alert(
        'Error',
        error instanceof Error ? error.message : String(error),
      );
    } finally {
      setBusy(false);
    }
  }

  return (
    <SafeAreaView style={styles.screen}>
      <View style={styles.card}>
        <Text style={styles.title}>Smart Reminder</Text>

        <Text style={styles.text}>
          Enter a reminder message and choose when to receive it.
        </Text>

        <TextInput
          style={styles.input}
          placeholder="Enter your reminder"
          placeholderTextColor="#666"
          value={message}
          onChangeText={setMessage}
          editable={!busy}
        />

        <Button
          title="Remind Me in 5 Seconds"
          onPress={() => scheduleReminder(5)}
          disabled={busy}
        />

        <Button
          title="Remind Me in 30 Seconds"
          onPress={() => scheduleReminder(30)}
          disabled={busy}
        />

        <Text style={styles.text} accessibilityLiveRegion="polite">
          {status}
        </Text>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  screen: {
    flex: 1,
    justifyContent: 'center',
    padding: 24,
    backgroundColor: '#eef4fa',
  },
  card: {
    backgroundColor: 'white',
    padding: 24,
    borderRadius: 12,
    gap: 18,
  },
  title: {
    fontSize: 26,
    fontWeight: 'bold',
  },
  text: {
    fontSize: 16,
  },
  input: {
    borderWidth: 1,
    borderColor: '#999',
    borderRadius: 6,
    padding: 12,
    fontSize: 16,
    color: '#222',
  },
});