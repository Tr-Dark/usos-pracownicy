import React from "react";
import {
  SafeAreaView,
  View,
  Text,
  StyleSheet,
  Image,
  TextInput,
  TouchableOpacity,
} from "react-native";
import { useAuth } from "../context/AuthContext";
import { mockUser } from "../context/mockData";

export default function ProfileScreen() {
  const { user } = useAuth();
  const displayUser = user ?? mockUser;

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.inner}>
        <Text style={styles.title}>Profil użytkownika</Text>

        <View style={styles.center}>
          <Image
            // source={{ uri: displayUser.avatar ?? mockUser.avatar }}
            source={{ uri: mockUser.avatar }}
            style={styles.avatar}
          />
          <Text style={styles.name}>{displayUser.name}</Text>
          <Text style={styles.meta}>
            {mockUser.role} • {mockUser.team}
          </Text>
        </View>

        <View style={styles.form}>
          <TextInput
            defaultValue={displayUser.name}
            placeholder="Imię i nazwisko"
            placeholderTextColor="#9aa3b2"
            style={styles.input}
          />
          <TextInput
            defaultValue={displayUser.email}
            placeholder="E-mail"
            placeholderTextColor="#9aa3b2"
            style={styles.input}
          />
          <TouchableOpacity style={styles.btn}>
            <Text style={styles.btnText}>Zapisz zmiany (demo)</Text>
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
    fontSize: 24,
    fontWeight: "800",
    marginBottom: 12,
  },
  center: { alignItems: "center", marginBottom: 16 },
  avatar: {
    width: 100,
    height: 100,
    borderRadius: 50,
    marginBottom: 8,
  },
  name: { color: "white", fontSize: 20, fontWeight: "700" },
  meta: { color: "#9aa3b2", marginTop: 2 },
  form: { marginTop: 12 },
  input: {
    backgroundColor: "#1f2937",
    color: "white",
    borderRadius: 12,
    paddingHorizontal: 12,
    paddingVertical: 10,
    marginBottom: 10,
  },
  btn: {
    backgroundColor: "#2563eb",
    paddingVertical: 12,
    borderRadius: 12,
    alignItems: "center",
  },
  btnText: { color: "white", fontWeight: "800" },
});
