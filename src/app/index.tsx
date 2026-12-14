// 1.1 IMPORT SECTION
import * as Notifications from "expo-notifications";
import { router } from "expo-router";
import { Alert, StyleSheet, Text, TouchableOpacity, View } from "react-native";

/**
 * Cancels a specific scheduled notification by its ID.
 * @param {string} notificationId The ID returned when scheduling the notification.
 */
export async function cancelSpecificReminder(
  notificationId: string,
): Promise<void> {
  await Notifications.cancelScheduledNotificationAsync(notificationId);
  Alert.alert("Mission Aborted", "Scheduled reminder has been canceled!");
}

/**
 * Wipes all scheduled notifications and dismisses active alerts in the tray.
 */
export async function clearAllReminders(): Promise<void> {
  // Cancel all future upcoming scheduled alerts
  await Notifications.cancelAllScheduledNotificationsAsync();

  // Clear all currently displayed notifications sitting in the user's notification tray
  await Notifications.dismissAllNotificationsAsync();

  Alert.alert("Tray Cleared", "All reminders have been wiped clean.");
}

// CODELAB 2: CANCEL SPECIFIC SCHEDULED NOTIFICATION
let activeReminderId: string | null = null;

// 1.2 FUNCTION: START MISSION & SCHEDULE TIMER
export async function startMissionWithReminder() {
  await Notifications.requestPermissionsAsync();

  activeReminderId = await Notifications.scheduleNotificationAsync({
    content: {
      title: "Tactical HQ Alert",
      body: "Operative! Only 5 minutes remaining to secure your sector!",
      sound: true,
    },
    trigger: {
      type: Notifications.SchedulableTriggerInputTypes.TIME_INTERVAL,
      seconds: 7, // 30 Minutes
      repeats: false,
    },
  });

  console.log("Reminder scheduled with ID:", activeReminderId);
  Alert.alert("Mission Started", `Reminder ID: ${activeReminderId}`);
}

// 1.3 FUNCTION: COMPLETE MISSION & CANCEL ALARM EARLY
export async function completeMissionAndCancelAlert() {
  if (!activeReminderId) {
    console.log("No active reminder to cancel.");
    Alert.alert("Info", "No active reminder to cancel.");
    return;
  }

  await Notifications.cancelScheduledNotificationAsync(activeReminderId);

  activeReminderId = null;
  console.log("Mission accomplished! Scheduled alarm successfully canceled.");
  Alert.alert("Mission Accomplished", "Scheduled alarm successfully canceled.");
}

export default function Index() {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>Demo Codelab 1 & 2</Text>

      <TouchableOpacity
        style={styles.button}
        onPress={() => router.push("/local")}
      >
        <Text style={styles.buttonText}>Buka Codelab 1 (/local)</Text>
      </TouchableOpacity>

      <TouchableOpacity
        style={styles.button}
        onPress={() => router.push("/push")}
      >
        <Text style={styles.buttonText}>Buka Layar Push (/push)</Text>
      </TouchableOpacity>

      <TouchableOpacity
        style={styles.button}
        onPress={startMissionWithReminder}
      >
        <Text style={styles.buttonText}>Codelab 2: Start Mission (30m)</Text>
      </TouchableOpacity>

      <TouchableOpacity
        style={[styles.button, styles.cancelButton]}
        onPress={completeMissionAndCancelAlert}
      >
        <Text style={styles.buttonText}>Codelab 2: Complete & Cancel</Text>
      </TouchableOpacity>

      <TouchableOpacity
        style={[styles.button, styles.clearButton]}
        onPress={clearAllReminders}
      >
        <Text style={styles.buttonText}>Clear All Reminders</Text>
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
    width: "100%",
    maxWidth: 280,
    backgroundColor: "#2563EB",
    paddingVertical: 12,
    paddingHorizontal: 16,
    borderRadius: 8,
    alignItems: "center",
  },
  cancelButton: {
    backgroundColor: "#DC2626",
  },
  clearButton: {
    backgroundColor: "#475569",
  },
  buttonText: {
    color: "#FFFFFF",
    fontWeight: "600",
  },
});
