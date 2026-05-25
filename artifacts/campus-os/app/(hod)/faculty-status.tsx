import { useColors } from "@/hooks/useColors";
import { ScreenHeader } from "@/components/ui/ScreenHeader";
import { FACULTY_LIST } from "@/data/mockData";
import { Feather } from "@expo/vector-icons";
import React, { useState } from "react";
import { Platform, ScrollView, StyleSheet, Text, TouchableOpacity, View } from "react-native";

const STATUS_FILTERS = ["All", "In Class", "Free", "Absent", "On Duty"];

export default function FacultyStatusScreen() {
  const colors = useColors();
  const [filter, setFilter] = useState("All");
  const bottomPad = Platform.OS === "web" ? 34 : 0;

  const statusKey: Record<string, string> = {
    "In Class": "in_class",
    "Free": "free",
    "Absent": "absent",
    "On Duty": "hall_duty",
  };

  const filtered = filter === "All" ? FACULTY_LIST : FACULTY_LIST.filter(f => f.status === statusKey[filter]);

  const statusColor = (s: string) => ({
    in_class: "#10B981",
    free: "#3B82F6",
    absent: "#EF4444",
    hall_duty: "#F59E0B",
    out_of_campus: "#8B5CF6",
  }[s] ?? "#6B7280");

  const statusLabel = (s: string) => ({
    in_class: "In Class",
    free: "Free",
    absent: "Absent",
    hall_duty: "On Duty",
    out_of_campus: "Out",
  }[s] ?? s);

  return (
    <View style={[styles.flex, { backgroundColor: colors.background }]}>
      <ScreenHeader title="Faculty Live Status" subtitle="Real-time monitoring" showBack />
      <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={styles.filters}>
        {STATUS_FILTERS.map(f => (
          <TouchableOpacity key={f} onPress={() => setFilter(f)} style={[styles.chip, {
            backgroundColor: filter === f ? "#F59E0B" : colors.card,
            borderColor: filter === f ? "#F59E0B" : colors.border,
          }]} activeOpacity={0.8}>
            <Text style={[styles.chipText, { color: filter === f ? "#fff" : colors.mutedForeground }]}>{f}</Text>
          </TouchableOpacity>
        ))}
      </ScrollView>
      <ScrollView contentContainerStyle={[styles.scroll, { paddingBottom: 90 + bottomPad }]} showsVerticalScrollIndicator={false}>
        {filtered.map(f => {
          const color = statusColor(f.status);
          return (
            <View key={f.id} style={[styles.card, { backgroundColor: colors.card, borderColor: colors.border, borderLeftColor: color }]}>
              <View style={[styles.avatar, { backgroundColor: color + "20" }]}>
                <Text style={[styles.avatarText, { color }]}>{f.name.split(" ").map(w => w[0]).slice(0, 2).join("")}</Text>
              </View>
              <View style={styles.info}>
                <View style={styles.infoHeader}>
                  <Text style={[styles.name, { color: colors.foreground }]}>{f.name}</Text>
                  <View style={[styles.statusBadge, { backgroundColor: color + "20" }]}>
                    <View style={[styles.dot, { backgroundColor: color }]} />
                    <Text style={[styles.statusText, { color }]}>{statusLabel(f.status)}</Text>
                  </View>
                </View>
                <Text style={[styles.empId, { color: colors.mutedForeground }]}>{f.emp} · {f.subjects.join(", ")}</Text>
                <View style={styles.detailRow}>
                  {f.status === "in_class" && (
                    <View style={styles.detail}>
                      <Feather name="map-pin" size={12} color={colors.mutedForeground} />
                      <Text style={[styles.detailText, { color: colors.mutedForeground }]}>{f.room}</Text>
                    </View>
                  )}
                  {f.inTime !== "-" && (
                    <View style={styles.detail}>
                      <Feather name="clock" size={12} color={colors.mutedForeground} />
                      <Text style={[styles.detailText, { color: colors.mutedForeground }]}>In: {f.inTime}</Text>
                    </View>
                  )}
                </View>
              </View>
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
  scroll: { padding: 16, gap: 10 },
  card: {
    flexDirection: "row",
    alignItems: "flex-start",
    gap: 12,
    padding: 14,
    borderRadius: 12,
    borderWidth: 1,
    borderLeftWidth: 4,
  },
  avatar: { width: 48, height: 48, borderRadius: 12, alignItems: "center", justifyContent: "center" },
  avatarText: { fontSize: 14, fontFamily: "Inter_700Bold" },
  info: { flex: 1, gap: 4 },
  infoHeader: { flexDirection: "row", alignItems: "center", justifyContent: "space-between" },
  name: { fontSize: 14, fontFamily: "Inter_600SemiBold" },
  statusBadge: { flexDirection: "row", alignItems: "center", gap: 5, paddingHorizontal: 8, paddingVertical: 4, borderRadius: 8 },
  dot: { width: 6, height: 6, borderRadius: 3 },
  statusText: { fontSize: 11, fontFamily: "Inter_600SemiBold" },
  empId: { fontSize: 12, fontFamily: "Inter_400Regular" },
  detailRow: { flexDirection: "row", gap: 12 },
  detail: { flexDirection: "row", alignItems: "center", gap: 4 },
  detailText: { fontSize: 11, fontFamily: "Inter_400Regular" },
});
