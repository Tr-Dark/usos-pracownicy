import React, { useState } from "react";
import {
  SafeAreaView,
  View,
  Text,
  StyleSheet,
  ScrollView,
  TextInput,
  TouchableOpacity,
  Image,
} from "react-native";
import { mockGroups, mockMessages } from "../context/mockData";

export default function MessagesScreen() {
  const contacts = mockGroups[0].members.map((m) => m.name);
  const [selected, setSelected] = useState(contacts[0]);
  const [message, setMessage] = useState("");
  const [history, setHistory] = useState(mockMessages);

  function handleSend() {
    if (!message.trim()) return;
    const now = new Date();
    const hh = String(now.getHours()).padStart(2, "0");
    const mm = String(now.getMinutes()).padStart(2, "0");

    setHistory((prev) => [
      ...prev,
      {
        id: Math.random().toString(36).slice(2),
        from: selected,
        text: message.trim(),
        time: `${hh}:${mm}`,
      },
    ]);
    setMessage("");
  }

  const avatarForSelected =
    mockGroups[0].members.find((m) => m.name === selected)?.avatar ??
    "https://i.pravatar.cc/150?img=1";

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.inner}>
        <Text style={styles.title}>Wiadomości</Text>

        <View style={styles.contactsRow}>
          <ScrollView horizontal showsHorizontalScrollIndicator={false}>
            {contacts.map((c) => (
              <TouchableOpacity
                key={c}
                onPress={() => setSelected(c)}
                style={[
                  styles.contactChip,
                  selected === c && styles.contactChipActive,
                ]}
              >
                <Text style={styles.contactText}>{c}</Text>
              </TouchableOpacity>
            ))}
          </ScrollView>
        </View>

        <ScrollView
          style={styles.messages}
          contentContainerStyle={{ paddingBottom: 8 }}
        >
          {history
            .filter((m) => m.from === selected)
            .map((m) => (
              <View key={m.id} style={styles.messageBubble}>
                <View style={styles.messageHeader}>
                  <Image
                    source={{ uri: avatarForSelected }}
                    style={styles.avatar}
                  />
                  <View style={{ flex: 1 }}>
                    <Text style={styles.messageFrom}>{m.from}</Text>
                    <Text style={styles.messageText}>{m.text}</Text>
                  </View>
                  <Text style={styles.messageTime}>{m.time}</Text>
                </View>
              </View>
            ))}
        </ScrollView>

        <View style={styles.inputRow}>
          <TextInput
            value={message}
            onChangeText={setMessage}
            placeholder={`Napisz do ${selected}...`}
            placeholderTextColor="#9aa3b2"
            style={styles.input}
          />
          <TouchableOpacity style={styles.btnSend} onPress={handleSend}>
            <Text style={styles.btnSendText}>Wyślij</Text>
          </TouchableOpacity>
        </View>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#0b0f1a" },
  inner: { flex: 1, padding: 12 },
  title: {
    color: "white",
    fontSize: 24,
    fontWeight: "800",
    marginBottom: 8,
  },
  contactsRow: { marginBottom: 8 },
  contactChip: {
    backgroundColor: "#1f2937",
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 999,
    marginRight: 6,
  },
  contactChipActive: {
    backgroundColor: "#2563eb",
  },
  contactText: { color: "white" },
  messages: { flex: 1, marginBottom: 8 },
  messageBubble: {
    backgroundColor: "#1f2937",
    borderRadius: 12,
    padding: 10,
    marginBottom: 6,
  },
  messageHeader: { flexDirection: "row", alignItems: "center" },
  avatar: { width: 30, height: 30, borderRadius: 15, marginRight: 8 },
  messageFrom: { color: "white", fontWeight: "700" },
  messageText: { color: "white", marginTop: 2 },
  messageTime: { color: "#9aa3b2", marginLeft: 6, fontSize: 11 },
  inputRow: { flexDirection: "row", alignItems: "center" },
  input: {
    flex: 1,
    backgroundColor: "#1f2937",
    color: "white",
    borderRadius: 12,
    paddingHorizontal: 10,
    paddingVertical: 8,
    marginRight: 8,
  },
  btnSend: {
    backgroundColor: "#2563eb",
    paddingVertical: 10,
    paddingHorizontal: 14,
    borderRadius: 12,
  },
  btnSendText: { color: "white", fontWeight: "700" },
});
