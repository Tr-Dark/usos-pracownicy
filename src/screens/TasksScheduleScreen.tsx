import React, { useState } from "react";
import {
  SafeAreaView,
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  TextInput,
  ScrollView,
} from "react-native";
import { mockTasks, mockSchedule } from "../context/mockData";

export default function TasksScheduleScreen() {
  const [tab, setTab] = useState<"tasks" | "schedule">("tasks");

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.inner}>
        <Text style={styles.title}>Zadania i grafik</Text>

        <View style={styles.tabsBar}>
          <TouchableOpacity
            onPress={() => setTab("tasks")}
            style={[styles.tab, tab === "tasks" && styles.tabActive]}
          >
            <Text style={styles.tabText}>ZADANIA</Text>
          </TouchableOpacity>
          <TouchableOpacity
            onPress={() => setTab("schedule")}
            style={[styles.tab, tab === "schedule" && styles.tabActive]}
          >
            <Text style={styles.tabText}>GRAFIK</Text>
          </TouchableOpacity>
        </View>

        {tab === "tasks" ? (
          <View style={{ flex: 1 }}>
            <View style={styles.row}>
              <TextInput
                placeholder="Szukaj zadania..."
                placeholderTextColor="#9aa3b2"
                style={[styles.input, { flex: 1 }]}
              />
              <TouchableOpacity style={styles.btnSmall}>
                <Text style={styles.btnSmallText}>+ Dodaj</Text>
              </TouchableOpacity>
            </View>

            <ScrollView contentContainerStyle={{ paddingTop: 8 }}>
              {mockTasks.map((t) => (
                <View key={t.id} style={styles.taskCard}>
                  <View>
                    <Text style={styles.taskTitle}>{t.title}</Text>
                    <Text style={styles.taskMeta}>
                      {t.due} • {t.assignee}
                    </Text>
                  </View>
                  <Text style={styles.status}>{t.status}</Text>
                </View>
              ))}
            </ScrollView>
          </View>
        ) : (
          <ScrollView contentContainerStyle={{ paddingTop: 8 }}>
            {mockSchedule.map((s) => (
              <View key={s.id} style={styles.taskCard}>
                <View>
                  <Text style={styles.taskTitle}>{s.day}</Text>
                  <Text style={styles.taskMeta}>{s.note}</Text>
                </View>
                <Text style={styles.status}>
                  {s.start}–{s.end}
                </Text>
              </View>
            ))}
            <TouchableOpacity style={styles.btn}>
              <Text style={styles.btnText}>+ Dodaj wpis do grafiku</Text>
            </TouchableOpacity>
          </ScrollView>
        )}
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#0b0f1a" },
  inner: { flex: 1, padding: 16 },
  title: { color: "white", fontSize: 24, fontWeight: "800", marginBottom: 12 },
  tabsBar: {
    flexDirection: "row",
    backgroundColor: "#111827",
    borderRadius: 12,
    padding: 4,
    marginBottom: 10,
  },
  tab: {
    flex: 1,
    paddingVertical: 8,
    borderRadius: 8,
    alignItems: "center",
  },
  tabActive: { backgroundColor: "#1f2937" },
  tabText: { color: "white", fontWeight: "700" },
  row: { flexDirection: "row", alignItems: "center", marginTop: 4 },
  input: {
    backgroundColor: "#1f2937",
    color: "white",
    borderRadius: 10,
    paddingHorizontal: 10,
    paddingVertical: 8,
    marginRight: 8,
  },
  btnSmall: {
    backgroundColor: "#2563eb",
    paddingVertical: 8,
    paddingHorizontal: 10,
    borderRadius: 10,
  },
  btnSmallText: { color: "white", fontWeight: "700", fontSize: 12 },
  taskCard: {
    backgroundColor: "#1f2937",
    borderRadius: 12,
    padding: 12,
    marginBottom: 8,
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },
  taskTitle: { color: "white", fontWeight: "700", marginBottom: 4 },
  taskMeta: { color: "#9aa3b2", fontSize: 12 },
  status: { color: "#22c55e", fontWeight: "700" },
  btn: {
    backgroundColor: "#2563eb",
    paddingVertical: 12,
    borderRadius: 12,
    alignItems: "center",
    marginTop: 4,
  },
  btnText: { color: "white", fontWeight: "800" },
});
