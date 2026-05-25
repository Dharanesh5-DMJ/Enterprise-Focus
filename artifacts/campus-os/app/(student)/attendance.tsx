import { useColors } from "@/hooks/useColors";
import { AttendanceBar } from "@/components/ui/AttendanceBar";
import { ScreenHeader } from "@/components/ui/ScreenHeader";
import { SUBJECTS } from "@/data/mockData";
import React, { useState } from "react";
import { Platform, ScrollView, StyleSheet, Text, TouchableOpacity, View } from "react-native";

const FILTERS = ["All", "Below 75%", "75-85%", "Above 85%"];

export default function AttendanceScreen() {
  const colors = useColors();
  const [filter, setFilter] = useState("All");

  const overall = Math.round(
    SUBJECTS.reduce((s, x) => s + (x.present / x.total) * 100, 0) / SUBJECTS.length
  );
  const totalPresent = SUBJECTS.reduce((s, x) => s + x.present, 0);
  const totalClasses = SUBJECTS.reduce((s, x) => s + x.total, 0);

  const filtered = SUBJECTS.filter(s => {
    const pct = (s.present / s.total) * 100;
    if (filter === "Below 75%") return pct < 75;
    if (filter === "75-85%") return pct >= 75 && pct < 85;
    if (filter === "Above 85%") return pct >= 85;
    return true;
  });

  const bottomPad = Platform.OS === "web" ? 34 : 0;

  return (
    <View style={[styles.flex, { backgroundColor: colors.background }]}>
      <ScreenHeader title="Attendance" subtitle="Semester 5" showBack />
      <ScrollView contentContainerStyle={[styles.scroll, { paddingBottom: 90 + bottomPad }]} showsVerticalScrollIndicator={false}>

        {/* Summary Card */}
        <View style={[styles.summaryCard, { backgroundColor: overall >= 85 ? "#10B981" : overall >= 75 ? "#F59E0B" : "#EF4444" }]}>
          <Text style={styles.summaryPct}>{overall}%</Text>
          <Text style={styles.summaryLabel}>Overall Attendance</Text>
          <Text style={styles.summarySub}>{totalPresent}/{totalClasses} classes attended</Text>
          {overall < 75 && (
            <View style={styles.alertBanner}>
              <Text style={styles.alertText}>Below minimum requirement. Risk of attendance shortage.</Text>
            </View>
          )}
        </View>

        {/* Stats Row */}
        <View style={styles.statsRow}>
          {[
            { label: "Healthy", count: SUBJECTS.filter(s => (s.present / s.total) * 100 >= 85).length, color: "#10B981" },
            { label: "Warning", count: SUBJECTS.filter(s => { const p = (s.present / s.total) * 100; return p >= 75 && p < 85; }).length, color: "#F59E0B" },
            { label: "Critical", count: SUBJECTS.filter(s => (s.present / s.total) * 100 < 75).length, color: "#EF4444" },
          ].map(stat => (
            <View key={stat.label} style={[styles.statBox, { backgroundColor: colors.card, borderColor: colors.border }]}>
              <Text style={[styles.statCount, { color: stat.color }]}>{stat.count}</Text>
              <Text style={[styles.statLabel, { color: colors.mutedForeground }]}>{stat.label}</Text>
            </View>
          ))}
        </View>

        {/* Filters */}
        <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={styles.filters}>
          {FILTERS.map(f => (
            <TouchableOpacity
              key={f}
              onPress={() => setFilter(f)}
              style={[styles.filterChip, {
                backgroundColor: filter === f ? colors.primary : colors.card,
                borderColor: filter === f ? colors.primary : colors.border,
              }]}
              activeOpacity={0.8}
            >
              <Text style={[styles.filterText, { color: filter === f ? "#fff" : colors.mutedForeground }]}>{f}</Text>
            </TouchableOpacity>
          ))}
        </ScrollView>

        {/* Subject List */}
        {filtered.map(subj => (
          <AttendanceBar key={subj.id} subject={subj.name} code={subj.code} present={subj.present} total={subj.total} />
        ))}

        {/* Condonation Info */}
        <View style={[styles.infoCard, { backgroundColor: colors.card, borderColor: "#3B82F640" }]}>
          <Text style={[styles.infoTitle, { color: colors.foreground }]}>Condonation Policy</Text>
          <Text style={[styles.infoText, { color: colors.mutedForeground }]}>
            Students with attendance between 70-75% may apply for condonation. Below 70% will be detained from exams.
          </Text>
        </View>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  flex: { flex: 1 },
  scroll: { padding: 16, gap: 12 },
  summaryCard: { borderRadius: 16, padding: 24, alignItems: "center", gap: 4 },
  summaryPct: { color: "#fff", fontSize: 52, fontFamily: "Inter_700Bold" },
  summaryLabel: { color: "rgba(255,255,255,0.9)", fontSize: 16, fontFamily: "Inter_600SemiBold" },
  summarySub: { color: "rgba(255,255,255,0.7)", fontSize: 13, fontFamily: "Inter_400Regular" },
  alertBanner: { backgroundColor: "rgba(0,0,0,0.2)", borderRadius: 8, padding: 10, marginTop: 8 },
  alertText: { color: "#fff", fontSize: 12, fontFamily: "Inter_500Medium", textAlign: "center" },
  statsRow: { flexDirection: "row", gap: 10 },
  statBox: { flex: 1, borderRadius: 12, padding: 14, alignItems: "center", borderWidth: 1, gap: 4 },
  statCount: { fontSize: 24, fontFamily: "Inter_700Bold" },
  statLabel: { fontSize: 12, fontFamily: "Inter_500Medium" },
  filters: { gap: 8, paddingVertical: 4 },
  filterChip: { paddingHorizontal: 16, paddingVertical: 8, borderRadius: 20, borderWidth: 1 },
  filterText: { fontSize: 13, fontFamily: "Inter_500Medium" },
  infoCard: { borderRadius: 12, padding: 16, borderWidth: 1, gap: 6 },
  infoTitle: { fontSize: 14, fontFamily: "Inter_600SemiBold" },
  infoText: { fontSize: 12, fontFamily: "Inter_400Regular", lineHeight: 18 },
});
