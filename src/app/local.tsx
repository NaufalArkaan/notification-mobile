// 1.1 IMPORT SECTION
import * as Notifications from "expo-notifications";
import { Alert, StyleSheet, Text, TouchableOpacity, View } from "react-native";

// 1.0 NOTIFICATION HANDLER CONFIG
// This instructs the OS on what to do when a notification arrives while the app is in foreground
Notifications.setNotificationHandler({
  handleNotification: async () => ({
    shouldShowBanner: true,
    shouldShowList: true,
    shouldPlaySound: true,
    shouldSetBadge: false,
  }),
});

// CODELAB 1: REPEATING DAILY ALARM TRIGGER
export async function scheduleDailyLunchReminder() {
  await Notifications.requestPermissionsAsync();

  await Notifications.scheduleNotificationAsync({
    content: {
      title: "Lunchtime Operative! 🍕",
      body: "Your favorite Level 5 Seblak spot is open. Order now before it sells out!",
      sound: true,
      data: { promoCode: "EATGOOD99" },
    },
    trigger: {
      type: Notifications.SchedulableTriggerInputTypes.DAILY,
      hour: 9,
      minute: 46,
    },
  });

  Alert.alert("Codelab 1", "Daily lunch reminder scheduled at 12:00!");
}

export default function LocalScreen() {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>Codelab 1: Daily Alarm</Text>

      <TouchableOpacity
        style={styles.button}
        onPress={scheduleDailyLunchReminder}
      >
        <Text style={styles.buttonText}>Demo Codelab 1 (Daily 12:00)</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
    padding: 20,
    gap: 12,
  },
  title: {
    fontSize: 18,
    fontWeight: "600",
    marginBottom: 8,
  },
  button: {
    backgroundColor: "#2563EB",
    paddingVertical: 12,
    paddingHorizontal: 20,
    borderRadius: 8,
  },
  buttonText: {
    color: "#FFFFFF",
    fontWeight: "600",
  },
});
