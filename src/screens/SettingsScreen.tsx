import React from "react";
import {
  SafeAreaView,
  View,
  Text,
  StyleSheet,
  Switch,
  TouchableOpacity,
} from "react-native";
import { usePrefs } from "../context/PrefsContext";
import { useAuth } from "../context/AuthContext";

export default function SettingsScreen() {
  const { dark, setDark, fontSize, setFontSize } = usePrefs();
  const { logout } = useAuth();

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.inner}>
        <Text style={styles.title}>Ustawienia</Text>

        <View style={styles.row}>
          <Text style={styles.label}>Tryb ciemny</Text>
          <Switch value={dark} onValueChange={setDark} />
        </View>

        <View style={styles.row}>
          <Text style={styles.label}>Rozmiar czcionki</Text>
          <View style={styles.fontRow}>
            {(["small", "normal", "large"] as const).map((size) => (
              <TouchableOpacity
                key={size}
                onPress={() => setFontSize(size)}
                style={[
                  styles.badge,
                  fontSize === size && styles.badgeActive,
                ]}
              >
                <Text style={styles.badgeText}>
                  {size === "small"
                    ? "Mała"
                    : size === "normal"
                    ? "Normalna"
                    : "Duża"}
                </Text>
              </TouchableOpacity>
            ))}
          </View>
        </View>

        <TouchableOpacity style={styles.btnLogout} onPress={logout}>
          <Text style={styles.btnLogoutText}>Wyloguj</Text>
        </TouchableOpacity>

        <Text style={styles.hint}>
          Na razie dark mode i rozmiar czcionki są zapisane tylko lokalnie
          (demo). Później użyjemy PUT /settings.
        </Text>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#0b0f1a" },
  inner: { flex: 1, padding: 16 },
  title: {
    color: "white",
    fontSize: 24,
    fontWeight: "800",
    marginBottom: 16,
  },
  row: {
    backgroundColor: "#111827",
    borderRadius: 12,
    padding: 12,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    marginBottom: 10,
  },
  label: { color: "white", fontSize: 16 },
  fontRow: { flexDirection: "row", gap: 8 },
  badge: {
    backgroundColor: "#1f2937",
    borderRadius: 999,
    paddingHorizontal: 10,
    paddingVertical: 6,
  },
  badgeActive: { backgroundColor: "#2563eb" },
  badgeText: { color: "white", fontSize: 12, fontWeight: "700" },
  btnLogout: {
    backgroundColor: "transparent",
    borderWidth: 1,
    borderColor: "#ef4444",
    borderRadius: 12,
    paddingVertical: 12,
    alignItems: "center",
    marginTop: 16,
  },
  btnLogoutText: { color: "#ef4444", fontWeight: "800" },
  hint: { color: "#9aa3b2", fontSize: 12, marginTop: 10 },
});
