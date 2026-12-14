import React, { useState } from "react";
import {
  ActivityIndicator,
  Alert,
  Share,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";

import { registerForPushNotificationsAsync } from "@/lib/notificationService";

export default function PushScreen() {
  const [expoPushToken, setExpoPushToken] = useState<string | null>(null);
  const [loading, setLoading] = useState<boolean>(false);
  const [status, setStatus] = useState<string>("Belum terdaftar");

  const handleRegisterPush = async () => {
    setLoading(true);
    setStatus("Mendaftarkan perangkat...");

    try {
      const token = await registerForPushNotificationsAsync();
      if (token) {
        setExpoPushToken(token);
        setStatus("Terdaftar! Token siap digunakan.");
      } else {
        setStatus("Gagal mendapatkan token. Cek izin atau log terminal.");
      }
    } catch (error) {
      console.error("Push registration error:", error);
      setStatus("Terjadi kesalahan saat pendaftaran.");
    } finally {
      setLoading(false);
    }
  };

  const handleCopyToken = async () => {
    if (!expoPushToken) {
      Alert.alert("Info", "Ambil token terlebih dahulu.");
      return;
    }

    // Menggunakan Share + Text selectable agar langsung berjalan di build ini tanpa modul native tambahan
    await Share.share({ message: expoPushToken });
  };

  // Bagian 3.5: Pengiriman Muatan HTTP POST ke Expo Push Server
  const handleSendTestPush = async () => {
    if (!expoPushToken) {
      Alert.alert("Info", "Ambil Expo Push Token terlebih dahulu.");
      return;
    }

    setStatus("Mengirim push notification via Expo Server...");
    try {
      const response = await fetch("https://exp.host/--/api/v2/push/send", {
        method: "POST",
        headers: {
          Accept: "application/json",
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          to: expoPushToken,
          title: "Diskon Spesial 99%!",
          body: "Halo! Ini adalah notifikasi jarak jauh pertama yang berhasil dikirim dari cloud.",
          sound: "default",
          data: { orderId: "ORD-771", discount: 99, screen: "/push" },
        }),
      });

      const result = await response.json();
      console.log("Expo Push response:", result);
      setStatus("Push terkirim! Cek notifikasi di HP.");
    } catch (error) {
      console.error("Failed to send push:", error);
      setStatus("Gagal mengirim push notification.");
      Alert.alert("Error", "Gagal menghubungi Expo Push Server.");
    }
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Remote Push Token</Text>
      <Text style={styles.status}>Status: {status}</Text>

      <View style={styles.tokenBox}>
        <Text style={styles.tokenLabel}>ExponentPushToken:</Text>
        <Text selectable style={styles.tokenText}>
          {expoPushToken ?? "Tekan tombol di bawah untuk mengambil token"}
        </Text>
      </View>

      <TouchableOpacity
        style={styles.button}
        onPress={handleRegisterPush}
        disabled={loading}
      >
        {loading ? (
          <ActivityIndicator color="#FFFFFF" />
        ) : (
          <Text style={styles.buttonText}>Ambil Expo Push Token</Text>
        )}
      </TouchableOpacity>

      {expoPushToken && (
        <>
          <TouchableOpacity
            style={[styles.button, styles.copyButton]}
            onPress={handleCopyToken}
          >
            <Text style={styles.buttonText}>Salin / Bagikan Token</Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={[styles.button, styles.sendButton]}
            onPress={handleSendTestPush}
          >
            <Text style={styles.buttonText}>Kirim Test Push (Cloud)</Text>
          </TouchableOpacity>
        </>
      )}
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
  },
  status: {
    fontSize: 13,
    color: "#475569",
  },
  tokenBox: {
    width: "100%",
    maxWidth: 320,
    backgroundColor: "#F1F5F9",
    padding: 12,
    borderRadius: 8,
    gap: 4,
  },
  tokenLabel: {
    fontSize: 12,
    fontWeight: "600",
    color: "#334155",
  },
  tokenText: {
    fontSize: 12,
    color: "#0F172A",
  },
  button: {
    width: "100%",
    maxWidth: 320,
    backgroundColor: "#2563EB",
    paddingVertical: 12,
    paddingHorizontal: 16,
    borderRadius: 8,
    alignItems: "center",
  },
  copyButton: {
    backgroundColor: "#0D9488",
  },
  sendButton: {
    backgroundColor: "#7C3AED",
  },
  buttonText: {
    color: "#FFFFFF",
    fontWeight: "600",
  },
});
