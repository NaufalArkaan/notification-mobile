// 1.1 IMPORT SECTION
import * as Notifications from "expo-notifications";
import { Stack, useRouter } from "expo-router";
import React, { useEffect, useRef } from "react";
import { Platform } from "react-native";

// 1.2 CONFIGURE FOREGROUND BEHAVIOR (MANDATORY)
if (Platform.OS !== "web") {
  Notifications.setNotificationHandler({
    handleNotification: async () => ({
      shouldPlaySound: true,
      shouldSetBadge: false,
      shouldShowBanner: true,
      shouldShowList: true,
    }),
  });
}

export default function RootLayout() {
  const router = useRouter();
  const notificationListener = useRef<Notifications.EventSubscription | null>(
    null,
  );
  const responseListener = useRef<Notifications.EventSubscription | null>(null);

  useEffect(() => {
    if (Platform.OS === "web") return;

    // CODELAB 3: Dispatcher Taktis (Perutean Muatan Dalam Aplikasi)
    const routeToMissionScreen = (
      response: Notifications.NotificationResponse | null,
    ) => {
      if (!response) return;

      const data = response.notification.request.content.data;
      console.log("Notification tapped with data payload:", data);

      const targetScreen =
        typeof data?.screen === "string" && data.screen.length > 0
          ? data.screen
          : "/";

      router.push(targetScreen as any);
    };

    // 2.1 COLD START HANDLER (App opened from killed state by tapping notification)
    Notifications.getLastNotificationResponseAsync().then((response) => {
      if (response) {
        console.log(
          "Cold start payload:",
          response.notification.request.content.data,
        );
        routeToMissionScreen(response);
      }
    });

    // 2.2 FOREGROUND LISTENER (Alert arrived while user is active in app)
    notificationListener.current =
      Notifications.addNotificationReceivedListener((notification) => {
        console.log("Foreground notification:", notification.request.content);
      });

    // 2.3 CODELAB 3: RESPONSE LISTENER (User tapped banner in system tray)
    responseListener.current =
      Notifications.addNotificationResponseReceivedListener((response) => {
        routeToMissionScreen(response);
      });

    // 2.4 CLEANUP SUBSCRIPTIONS (Prevent memory leaks)
    return () => {
      notificationListener.current?.remove();
      responseListener.current?.remove();
    };
  }, [router]);

  return (
    <Stack>
      <Stack.Screen name="index" options={{ title: "Home" }} />
      <Stack.Screen name="local" options={{ title: "Local Notifications" }} />
      <Stack.Screen name="push" options={{ title: "Remote Push" }} />
    </Stack>
  );
}
