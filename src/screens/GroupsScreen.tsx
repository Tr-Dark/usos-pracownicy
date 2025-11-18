import React from "react";
import {
  SafeAreaView,
  View,
  Text,
  StyleSheet,
  ScrollView,
  Image,
} from "react-native";
import { mockGroups } from "../context/mockData";

export default function GroupsScreen() {
  return (
    <SafeAreaView style={styles.container}>
      <ScrollView contentContainerStyle={styles.inner}>
        <Text style={styles.title}>Zespoły i grupy</Text>

        {mockGroups.map((g) => (
          <View key={g.id} style={styles.groupCard}>
            <View style={styles.rowBetween}>
              <Text style={styles.groupName}>{g.name}</Text>
              <Text style={styles.groupCount}>{g.members.length} osób</Text>
            </View>

            <View style={styles.membersRow}>
              {g.members.map((m) => (
                <View key={m.id} style={styles.memberChip}>
                  <Image source={{ uri: m.avatar }} style={styles.avatar} />
                  <View>
                    <Text style={styles.memberName}>{m.name}</Text>
                    <Text style={styles.memberRole}>{m.role}</Text>
                  </View>
                </View>
              ))}
            </View>
          </View>
        ))}
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#0b0f1a" },
  inner: { padding: 16, paddingBottom: 24 },
  title: {
    color: "white",
    fontSize: 24,
    fontWeight: "800",
    marginBottom: 16,
  },
  groupCard: {
    backgroundColor: "#111827",
    borderRadius: 12,
    padding: 12,
    marginBottom: 12,
  },
  rowBetween: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginBottom: 8,
  },
  groupName: { color: "white", fontSize: 18, fontWeight: "700" },
  groupCount: { color: "#9aa3b2" },
  membersRow: { flexDirection: "row", flexWrap: "wrap", gap: 8 },
  memberChip: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#1f2937",
    borderRadius: 999,
    paddingHorizontal: 10,
    paddingVertical: 6,
    marginRight: 6,
    marginBottom: 6,
  },
  avatar: { width: 28, height: 28, borderRadius: 14, marginRight: 6 },
  memberName: { color: "white", fontWeight: "600" },
  memberRole: { color: "#9aa3b2", fontSize: 12 },
});
