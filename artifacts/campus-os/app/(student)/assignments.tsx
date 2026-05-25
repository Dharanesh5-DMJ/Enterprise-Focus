import { useColors } from "@/hooks/useColors";
import { ScreenHeader } from "@/components/ui/ScreenHeader";
import { ASSIGNMENTS } from "@/data/mockData";
import { Feather } from "@expo/vector-icons";
import React, { useState } from "react";
import { Alert, Platform, ScrollView, StyleSheet, Text, TouchableOpacity, View } from "react-native";

export default function AssignmentsScreen() {
  const colors = useColors();
  const [filter, setFilter] = useState("All");
  const bottomPad = Platform.OS === "web" ? 34 : 0;

  const filtered = filter === "All" ? ASSIGNMENTS : ASSIGNMENTS.filter(a => a.status === filter.toLowerCase());

  const statusInfo = (s: string) => {
    if (s === "graded") return { color: "#10B981", label: "Graded", icon: "check-circle" as const };
    if (s === "submitted") return { color: "#3B82F6", label: "Submitted", icon: "upload-cloud" as const };
    return { color: "#F59E0B", label: "Pending", icon: "clock" as const };
  };

  return (
    <View style={[styles.flex, { backgroundColor: colors.background }]}>
      <ScreenHeader title="Assignments" showBack />
      <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={styles.filters}>
        {["All", "Pending", "Submitted", "Graded"].map(f => (
          <TouchableOpacity key={f} onPress={() => setFilter(f)} style={[styles.chip, {
            backgroundColor: filter === f ? colors.primary : colors.card,
            borderColor: filter === f ? colors.primary : colors.border,
          }]} activeOpacity={0.8}>
            <Text style={[styles.chipText, { color: filter === f ? "#fff" : colors.mutedForeground }]}>{f}</Text>
          </TouchableOpacity>
        ))}
      </ScrollView>
      <ScrollView contentContainerStyle={[styles.scroll, { paddingBottom: 90 + bottomPad }]} showsVerticalScrollIndicator={false}>
        {filtered.map(a => {
          const info = statusInfo(a.status);
          return (
            <View key={a.id} style={[styles.card, { backgroundColor: colors.card, borderColor: colors.border }]}>
              <View style={styles.cardHeader}>
                <View style={[styles.subjectBadge, { backgroundColor: colors.muted }]}>
                  <Text style={[styles.subjectText, { color: colors.mutedForeground }]}>{a.subject}</Text>
                </View>
                <View style={[styles.statusBadge, { backgroundColor: info.color + "20" }]}>
                  <Feather name={info.icon} size={12} color={info.color} />
                  <Text style={[styles.statusText, { color: info.color }]}>{info.label}</Text>
                </View>
              </View>
              <Text style={[styles.title, { color: colors.foreground }]}>{a.title}</Text>
              <View style={styles.row}>
                <Feather name="calendar" size={13} color={colors.mutedForeground} />
                <Text style={[styles.dueText, { color: colors.mutedForeground }]}>Due: {a.dueDate}</Text>
                {a.marks != null && (
                  <Text style={[styles.marksText, { color: "#10B981" }]}>Score: {a.marks}/{a.maxMarks}</Text>
                )}
              </View>
              {a.status === "pending" && (
                <TouchableOpacity
                  style={[styles.submitBtn, { backgroundColor: colors.primary }]}
                  onPress={() => Alert.alert("Submit", "File picker would open here")}
                  activeOpacity={0.8}
                >
                  <Feather name="upload" size={14} color="#fff" />
                  <Text style={styles.submitText}>Submit Assignment</Text>
                </TouchableOpacity>
              )}
            </View>
          );
        })}
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  flex: { flex: 1 },
  filters: { paddingHorizontal: 16, paddingVertical: 10, gap: 8 },
  chip: { paddingHorizontal: 16, paddingVertical: 8, borderRadius: 20, borderWidth: 1 },
  chipText: { fontSize: 13, fontFamily: "Inter_500Medium" },
  scroll: { padding: 16, gap: 12 },
  card: { borderRadius: 12, padding: 14, borderWidth: 1, gap: 10 },
  cardHeader: { flexDirection: "row", alignItems: "center", justifyContent: "space-between" },
  subjectBadge: { paddingHorizontal: 10, paddingVertical: 4, borderRadius: 8 },
  subjectText: { fontSize: 12, fontFamily: "Inter_500Medium" },
  statusBadge: { flexDirection: "row", alignItems: "center", gap: 4, paddingHorizontal: 10, paddingVertical: 4, borderRadius: 8 },
  statusText: { fontSize: 12, fontFamily: "Inter_600SemiBold" },
  title: { fontSize: 15, fontFamily: "Inter_600SemiBold" },
  row: { flexDirection: "row", alignItems: "center", gap: 6 },
  dueText: { fontSize: 13, fontFamily: "Inter_400Regular", flex: 1 },
  marksText: { fontSize: 13, fontFamily: "Inter_700Bold" },
  submitBtn: { flexDirection: "row", alignItems: "center", justifyContent: "center", gap: 6, padding: 12, borderRadius: 10 },
  submitText: { color: "#fff", fontSize: 13, fontFamily: "Inter_600SemiBold" },
});
