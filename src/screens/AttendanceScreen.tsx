import React, { useEffect, useState } from "react";
import {
  SafeAreaView,
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
} from "react-native";

export default function AttendanceScreen() {
  const [time, setTime] = useState("");

  useEffect(() => {
    const interval = setInterval(() => {
      const now = new Date();
      setTime(now.toLocaleTimeString());
    }, 1000);
    return () => clearInterval(interval);
  }, []);

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.inner}>
        <Text style={styles.title}>Rejestracja obecności</Text>

        <View style={styles.cameraMock}>
          <Text style={styles.cameraText}>[Podgląd kamery / QR]</Text>
        </View>

        <Text style={styles.time}>{time}</Text>

        <TouchableOpacity style={styles.btn}>
          <Text style={styles.btnText}>Zarejestruj</Text>
        </TouchableOpacity>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#0b0f1a" },
  inner: {
    flex: 1,
    padding: 16,
    justifyContent: "center",
    alignItems: "center",
  },
  title: {
    color: "white",
    fontSize: 24,
    fontWeight: "800",
    marginBottom: 16,
  },
  cameraMock: {
    width: "100%",
    height: 200,
    backgroundColor: "black",
    borderRadius: 12,
    alignItems: "center",
    justifyContent: "center",
    marginBottom: 16,
  },
  cameraText: { color: "#9aa3b2" },
  time: { color: "white", fontSize: 20, marginBottom: 16 },
  btn: {
    backgroundColor: "#22c55e",
    paddingVertical: 12,
    paddingHorizontal: 24,
    borderRadius: 12,
  },
  btnText: { color: "white", fontWeight: "800" },
});
