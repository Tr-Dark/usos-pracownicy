import React from "react";
import {
  SafeAreaView,
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
} from "react-native";
import { NativeStackScreenProps } from "@react-navigation/native-stack";
import { useAuth } from "../context/AuthContext";
import { mockUser } from "../context/mockData";
import { RootStackParamList } from "../context/navigationTypes";

type Props = NativeStackScreenProps<RootStackParamList, "Dashboard">;

export default function DashboardScreen({ navigation }: Props) {
  const { user } = useAuth();
  const displayUser = user ?? mockUser;

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.inner}>
        <Text style={styles.title}>Panel główny</Text>

        <View style={styles.card}>
          <Text style={styles.label}>Witaj,</Text>
          <Text style={styles.name}>{displayUser.name}</Text>
          <Text style={styles.email}>{displayUser.email}</Text>
        </View>

        <Text style={styles.sectionTitle}>Nawigacja</Text>

        <View style={styles.buttons}>
          <TouchableOpacity
            style={styles.btnNav}
            onPress={() => navigation.navigate("TasksSchedule")}
          >
            <Text style={styles.btnNavText}>Zadania / Grafik</Text>
          </TouchableOpacity>
          <TouchableOpacity
            style={styles.btnNav}
            onPress={() => navigation.navigate("Groups")}
          >
            <Text style={styles.btnNavText}>Zespoły</Text>
          </TouchableOpacity>
          <TouchableOpacity
            style={styles.btnNav}
            onPress={() => navigation.navigate("Attendance")}
          >
            <Text style={styles.btnNavText}>Obecność</Text>
          </TouchableOpacity>
          <TouchableOpacity
            style={styles.btnNav}
            onPress={() => navigation.navigate("Messages")}
          >
            <Text style={styles.btnNavText}>Wiadomości</Text>
          </TouchableOpacity>
          <TouchableOpacity
            style={styles.btnNav}
            onPress={() => navigation.navigate("Profile")}
          >
            <Text style={styles.btnNavText}>Profil</Text>
          </TouchableOpacity>
          <TouchableOpacity
            style={styles.btnNav}
            onPress={() => navigation.navigate("Settings")}
          >
            <Text style={styles.btnNavText}>Ustawienia</Text>
          </TouchableOpacity>
        </View>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#0b0f1a" },
  inner: { flex: 1, padding: 16 },
  title: {
    color: "white",
    fontSize: 26,
    fontWeight: "800",
    marginBottom: 16,
  },
  card: {
    backgroundColor: "#111827",
    padding: 16,
    borderRadius: 12,
    marginBottom: 16,
  },
  label: { color: "#9aa3b2", marginBottom: 4 },
  name: { color: "white", fontSize: 20, fontWeight: "700" },
  email: { color: "#9aa3b2", marginTop: 4 },
  sectionTitle: {
    color: "white",
    fontSize: 18,
    fontWeight: "700",
    marginBottom: 8,
  },
  buttons: { gap: 8 },
  btnNav: {
    backgroundColor: "#2563eb",
    paddingVertical: 10,
    borderRadius: 10,
    alignItems: "center",
  },
  btnNavText: { color: "white", fontWeight: "700" },
});
