import React, { useState } from 'react';
import {
  Alert,
  Button,
  SafeAreaView,
  StyleSheet,
  Text,
  View,
} from 'react-native';
import * as Notifications from 'expo-notifications';

// Display notifications while the app is open.
Notifications.setNotificationHandler({
  handleNotification: async () => ({
    shouldShowBanner: true,
    shouldShowList: true,
    shouldPlaySound: true,
    shouldSetBadge: false,
  }),
});

export default function App() {
  const [status, setStatus] = useState('No reminder scheduled');

  async function scheduleReminder(seconds: number) {
    try {
      const permission =
        await Notifications.requestPermissionsAsync();

      console.log(
        'Notification permission status:',
        permission.status,
      );

      if (!permission.granted) {
        setStatus('Notifications permission denied');

        Alert.alert(
          'Permission needed',
          'Enable notifications in device settings to receive reminders.',
        );
        return;
      }

      const id = await Notifications.scheduleNotificationAsync({
        content: {
          title: 'School Reminder',
          body: 'Remember to review your mobile development lab.',
          sound: 'default',
        },
        trigger: {
          type: Notifications.SchedulableTriggerInputTypes.TIME_INTERVAL,
          seconds,
        },
      });

      setStatus(
        `Reminder scheduled in ${seconds} seconds: ${id.slice(0, 8)}...`,
      );
    } catch (error) {
      console.error(error);
      setStatus('Unable to schedule reminder');

      Alert.alert(
        'Error',
        error instanceof Error ? error.message : String(error),
      );
    }
  }

  return (
    <SafeAreaView style={styles.screen}>
      <View style={styles.card}>
        <Text style={styles.title}>Reminder Demo</Text>
        <Text style={styles.text}>{status}</Text>

        <Button
          title="Notify Me in 5 Seconds"
          onPress={() => scheduleReminder(5)}
        />

        <Button
          title="Notify Me in 15 Seconds"
          onPress={() => scheduleReminder(15)}
        />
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
});