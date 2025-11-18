import React, { useState } from "react";
import {
  SafeAreaView,
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  Image,
} from "react-native";
import { NativeStackScreenProps } from "@react-navigation/native-stack";
import { useAuth } from "../context/AuthContext";
import { RootStackParamList } from "../context/navigationTypes";

type Props = NativeStackScreenProps<RootStackParamList, "Login">;

const loginPhoto = require("../../assets/login-picture.png"); // заміни на свій файл

export default function LoginScreen({ navigation }: Props) {
  const { login, loading } = useAuth();
  const [email, setEmail] = useState("anna@firma.pl");
  const [password, setPassword] = useState("123456");

  async function handleLogin() {
    await login(email.trim(), password);
  }

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.inner}>
        <Image source={loginPhoto} style={styles.avatar} />
        <Text style={styles.title}>USOS dla pracowników</Text>

        <TextInput
          value={email}
          onChangeText={setEmail}
          placeholder="E-mail"
          placeholderTextColor="#9aa3b2"
          style={styles.input}
          keyboardType="email-address"
          autoCapitalize="none"
        />
        <TextInput
          value={password}
          onChangeText={setPassword}
          placeholder="Hasło"
          placeholderTextColor="#9aa3b2"
          style={styles.input}
          secureTextEntry
        />

        <TouchableOpacity style={styles.btn} onPress={handleLogin}>
          <Text style={styles.btnText}>
            {loading ? "Logowanie..." : "Zaloguj"}
          </Text>
        </TouchableOpacity>

        <TouchableOpacity onPress={() => navigation.navigate("Register")}>
          <Text style={styles.linkText}>
            Nie masz konta? Zarejestruj się
          </Text>
        </TouchableOpacity>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#0b0f1a" },
  inner: {
    flex: 1,
    padding: 24,
    alignItems: "center",
    justifyContent: "center",
  },
  avatar: {
    width: 160,
    height: 160,
    borderRadius: 32,
    marginBottom: 20,
  },
  title: {
    color: "white",
    fontSize: 22,
    fontWeight: "800",
    marginBottom: 24,
  },
  input: {
    width: "100%",
    backgroundColor: "#1f2937",
    color: "white",
    borderRadius: 12,
    paddingHorizontal: 12,
    paddingVertical: 10,
    marginBottom: 12,
  },
  btn: {
    width: "100%",
    backgroundColor: "#2563eb",
    paddingVertical: 12,
    borderRadius: 12,
    alignItems: "center",
    marginTop: 4,
  },
  btnText: { color: "white", fontWeight: "800" },
  linkText: {
    color: "#9aa3b2",
    marginTop: 12,
  },
});
