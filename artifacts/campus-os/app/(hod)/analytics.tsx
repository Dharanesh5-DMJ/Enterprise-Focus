import { useColors } from "@/hooks/useColors";
import { ScreenHeader } from "@/components/ui/ScreenHeader";
import { SUBJECTS } from "@/data/mockData";
import { Feather } from "@expo/vector-icons";
import React from "react";
import { Platform, ScrollView, StyleSheet, Text, View } from "react-native";

const MONTH_LABELS = ["Jan", "Feb", "Mar", "Apr", "May", "Jun"];
const ATTENDANCE_TREND = [82, 78, 85, 79, 81, 77];

export default function AnalyticsScreen() {
  const colors = useColors();
  const maxVal = Math.max(...ATTENDANCE_TREND);
  const bottomPad = Platform.OS === "web" ? 34 : 0;

  return (
    <View style={[styles.flex, { backgroundColor: colors.background }]}>
      <ScreenHeader title="Department Analytics" subtitle="Computer Science" />
      <ScrollView contentContainerStyle={[styles.scroll, { paddingBottom: 90 + bottomPad }]} showsVerticalScrollIndicator={false}>

        {/* Attendance Trend Chart */}
        <View style={[styles.chartCard, { backgroundColor: colors.card, borderColor: colors.border }]}>
          <Text style={[styles.chartTitle, { color: colors.foreground }]}>Attendance Trend (%)</Text>
          <View style={styles.chart}>
            {ATTENDANCE_TREND.map((val, i) => {
              const barH = (val / maxVal) * 120;
              const barColor = val >= 80 ? "#10B981" : val >= 75 ? "#F59E0B" : "#EF4444";
              return (
                <View key={i} style={styles.barCol}>
                  <Text style={[styles.barVal, { color: barColor }]}>{val}</Text>
                  <View style={styles.barWrap}>
                    <View style={[styles.bar, { height: barH, backgroundColor: barColor }]} />
                  </View>
                  <Text style={[styles.barLabel, { color: colors.mutedForeground }]}>{MONTH_LABELS[i]}</Text>
                </View>
              );
            })}
          </View>
        </View>

        {/* Subject-wise Attendance */}
        <View style={[styles.card, { backgroundColor: colors.card, borderColor: colors.border }]}>
          <Text style={[styles.cardTitle, { color: colors.foreground }]}>Subject-wise Avg Attendance</Text>
          {SUBJECTS.map(s => {
            const pct = Math.round((s.present / s.total) * 100);
            const color = pct >= 85 ? "#10B981" : pct >= 75 ? "#F59E0B" : "#EF4444";
            return (
              <View key={s.id} style={styles.subjectRow}>
                <View style={{ flex: 1 }}>
                  <Text style={[styles.subjectCode, { color: colors.mutedForeground }]}>{s.code}</Text>
                  <View style={styles.trackWrap}>
                    <View style={[styles.track, { backgroundColor: colors.border }]}>
                      <View style={[styles.fill, { width: `${pct}%` as any, backgroundColor: color }]} />
                    </View>
                  </View>
                </View>
                <Text style={[styles.subjectPct, { color }]}>{pct}%</Text>
              </View>
            );
          })}
        </View>

        {/* Risk Analysis */}
        <View style={[styles.card, { backgroundColor: colors.card, borderColor: colors.border }]}>
          <Text style={[styles.cardTitle, { color: colors.foreground }]}>Student Risk Analysis</Text>
          {[
            { label: "Low Attendance Risk (<75%)", count: 34, color: "#EF4444", icon: "alert-triangle" as const },
            { label: "Fee Default Risk", count: 12, color: "#F59E0B", icon: "credit-card" as const },
            { label: "Academic Failure Risk", count: 8, color: "#8B5CF6", icon: "alert-circle" as const },
            { label: "Students on Track", count: 268, color: "#10B981", icon: "check-circle" as const },
          ].map(item => (
            <View key={item.label} style={[styles.riskRow, { borderBottomColor: colors.border }]}>
              <View style={[styles.riskIcon, { backgroundColor: item.color + "20" }]}>
                <Feather name={item.icon} size={16} color={item.color} />
              </View>
              <Text style={[styles.riskLabel, { color: colors.foreground }]}>{item.label}</Text>
              <Text style={[styles.riskCount, { color: item.color }]}>{item.count}</Text>
            </View>
          ))}
        </View>

        {/* Faculty Performance */}
        <View style={[styles.card, { backgroundColor: colors.card, borderColor: colors.border }]}>
          <Text style={[styles.cardTitle, { color: colors.foreground }]}>Faculty Performance Score</Text>
          {[
            { name: "Dr. Priya Suresh", score: 94, color: "#10B981" },
            { name: "Mr. Vijay Kumar", score: 88, color: "#3B82F6" },
            { name: "Dr. Meena Raj", score: 91, color: "#10B981" },
            { name: "Dr. Anil Sharma", score: 72, color: "#EF4444" },
          ].map(f => (
            <View key={f.name} style={styles.perfRow}>
              <Text style={[styles.perfName, { color: colors.foreground }]} numberOfLines={1}>{f.name}</Text>
              <View style={[styles.track, { backgroundColor: colors.border, flex: 1, marginHorizontal: 10 }]}>
                <View style={[styles.fill, { width: `${f.score}%` as any, backgroundColor: f.color }]} />
              </View>
              <Text style={[styles.perfScore, { color: f.color }]}>{f.score}</Text>
            </View>
          ))}
        </View>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  flex: { flex: 1 },
  scroll: { padding: 16, gap: 14 },
  chartCard: { borderRadius: 12, padding: 16, borderWidth: 1, gap: 16 },
  chartTitle: { fontSize: 14, fontFamily: "Inter_700Bold" },
  chart: { flexDirection: "row", alignItems: "flex-end", justifyContent: "space-around", height: 160 },
  barCol: { alignItems: "center", gap: 4, flex: 1 },
  barVal: { fontSize: 11, fontFamily: "Inter_700Bold" },
  barWrap: { height: 120, justifyContent: "flex-end", width: "70%" },
  bar: { borderRadius: 4, width: "100%" },
  barLabel: { fontSize: 10, fontFamily: "Inter_500Medium" },
  card: { borderRadius: 12, padding: 16, borderWidth: 1, gap: 12 },
  cardTitle: { fontSize: 14, fontFamily: "Inter_700Bold" },
  subjectRow: { flexDirection: "row", alignItems: "center", gap: 10 },
  subjectCode: { fontSize: 11, fontFamily: "Inter_500Medium", marginBottom: 4 },
  trackWrap: { flex: 1 },
  track: { height: 6, borderRadius: 3, overflow: "hidden" },
  fill: { height: 6, borderRadius: 3 },
  subjectPct: { fontSize: 13, fontFamily: "Inter_700Bold", width: 36, textAlign: "right" },
  riskRow: { flexDirection: "row", alignItems: "center", gap: 10, paddingVertical: 10, borderBottomWidth: StyleSheet.hairlineWidth },
  riskIcon: { width: 36, height: 36, borderRadius: 10, alignItems: "center", justifyContent: "center" },
  riskLabel: { flex: 1, fontSize: 13, fontFamily: "Inter_400Regular" },
  riskCount: { fontSize: 18, fontFamily: "Inter_700Bold" },
  perfRow: { flexDirection: "row", alignItems: "center" },
  perfName: { width: 120, fontSize: 12, fontFamily: "Inter_500Medium" },
  perfScore: { width: 30, fontSize: 13, fontFamily: "Inter_700Bold", textAlign: "right" },
});
