import { useColors } from "@/hooks/useColors";
import { ScreenHeader } from "@/components/ui/ScreenHeader";
import { INTERNAL_MARKS } from "@/data/mockData";
import React, { useState } from "react";
import { Platform, ScrollView, StyleSheet, Text, TouchableOpacity, View } from "react-native";

const TABS = ["Internal", "Results", "GPA"];

export default function MarksScreen() {
  const colors = useColors();
  const [tab, setTab] = useState("Internal");
  const bottomPad = Platform.OS === "web" ? 34 : 0;

  const avg = Math.round(INTERNAL_MARKS.reduce((s, m) => s + (m.total / m.max) * 100, 0) / INTERNAL_MARKS.length);

  return (
    <View style={[styles.flex, { backgroundColor: colors.background }]}>
      <ScreenHeader title="Academic Marks" subtitle="Semester 5" showBack />
      <ScrollView contentContainerStyle={[styles.scroll, { paddingBottom: 90 + bottomPad }]} showsVerticalScrollIndicator={false}>

        {/* Summary */}
        <View style={[styles.avgCard, { backgroundColor: "#1B3A8C" }]}>
          <Text style={styles.avgVal}>{avg}%</Text>
          <Text style={styles.avgLabel}>Average Internal Score</Text>
          <Text style={styles.avgSub}>CGPA: 8.4 · GPA: 8.6 · Arrears: 0</Text>
        </View>

        {/* Tabs */}
        <View style={[styles.tabBar, { backgroundColor: colors.card, borderColor: colors.border }]}>
          {TABS.map(t => (
            <TouchableOpacity
              key={t}
              onPress={() => setTab(t)}
              style={[styles.tabBtn, tab === t && [styles.tabActive, { backgroundColor: colors.primary }]]}
            >
              <Text style={[styles.tabText, { color: tab === t ? "#fff" : colors.mutedForeground }]}>{t}</Text>
            </TouchableOpacity>
          ))}
        </View>

        {tab === "Internal" && INTERNAL_MARKS.map(m => {
          const pct = Math.round((m.total / m.max) * 100);
          const barColor = pct >= 80 ? "#10B981" : pct >= 60 ? "#F59E0B" : "#EF4444";
          return (
            <View key={m.id} style={[styles.markCard, { backgroundColor: colors.card, borderColor: colors.border }]}>
              <View style={styles.markHeader}>
                <View style={{ flex: 1 }}>
                  <Text style={[styles.markCode, { color: colors.mutedForeground }]}>{m.code}</Text>
                  <Text style={[styles.markSubject, { color: colors.foreground }]}>{m.subject}</Text>
                </View>
                <View style={[styles.totalBadge, { backgroundColor: barColor + "20" }]}>
                  <Text style={[styles.totalText, { color: barColor }]}>{m.total}/{m.max}</Text>
                </View>
              </View>
              <View style={[styles.track, { backgroundColor: colors.border }]}>
                <View style={[styles.fill, { width: `${pct}%` as any, backgroundColor: barColor }]} />
              </View>
              <View style={styles.breakdown}>
                <Text style={[styles.bItem, { color: colors.mutedForeground }]}>CAT-1: <Text style={{ color: colors.foreground }}>{m.cat1}/25</Text></Text>
                <Text style={[styles.bItem, { color: colors.mutedForeground }]}>CAT-2: <Text style={{ color: colors.foreground }}>{m.cat2}/25</Text></Text>
                <Text style={[styles.bItem, { color: colors.mutedForeground }]}>Assign: <Text style={{ color: colors.foreground }}>{m.assignment}/10</Text></Text>
              </View>
            </View>
          );
        })}

        {tab === "Results" && (
          <View style={[styles.placeholderCard, { backgroundColor: colors.card, borderColor: colors.border }]}>
            <Text style={[styles.placeholderText, { color: colors.mutedForeground }]}>Semester results will be published after exams</Text>
          </View>
        )}

        {tab === "GPA" && (
          <View style={styles.gpaGrid}>
            {[
              { sem: "Sem 1", gpa: "8.2", grade: "A" },
              { sem: "Sem 2", gpa: "8.5", grade: "A+" },
              { sem: "Sem 3", gpa: "8.1", grade: "A" },
              { sem: "Sem 4", gpa: "8.7", grade: "A+" },
              { sem: "Sem 5", gpa: "—", grade: "—" },
            ].map(sem => (
              <View key={sem.sem} style={[styles.gpaCard, { backgroundColor: colors.card, borderColor: colors.border }]}>
                <Text style={[styles.gpaSem, { color: colors.mutedForeground }]}>{sem.sem}</Text>
                <Text style={[styles.gpaVal, { color: colors.primary }]}>{sem.gpa}</Text>
                <Text style={[styles.gpaGrade, { color: colors.foreground }]}>{sem.grade}</Text>
              </View>
            ))}
            <View style={[styles.gpaCard, { backgroundColor: "#1B3A8C", borderColor: "#1B3A8C" }]}>
              <Text style={{ color: "rgba(255,255,255,0.7)", fontSize: 12, fontFamily: "Inter_500Medium" }}>CGPA</Text>
              <Text style={{ color: "#fff", fontSize: 22, fontFamily: "Inter_700Bold" }}>8.4</Text>
              <Text style={{ color: "rgba(255,255,255,0.7)", fontSize: 11, fontFamily: "Inter_400Regular" }}>Overall</Text>
            </View>
          </View>
        )}
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  flex: { flex: 1 },
  scroll: { padding: 16, gap: 12 },
  avgCard: { borderRadius: 16, padding: 24, alignItems: "center", gap: 4 },
  avgVal: { color: "#fff", fontSize: 48, fontFamily: "Inter_700Bold" },
  avgLabel: { color: "rgba(255,255,255,0.9)", fontSize: 15, fontFamily: "Inter_600SemiBold" },
  avgSub: { color: "rgba(255,255,255,0.6)", fontSize: 12, fontFamily: "Inter_400Regular" },
  tabBar: { flexDirection: "row", borderRadius: 12, borderWidth: 1, padding: 4, gap: 4 },
  tabBtn: { flex: 1, paddingVertical: 10, borderRadius: 8, alignItems: "center" },
  tabActive: {},
  tabText: { fontSize: 13, fontFamily: "Inter_600SemiBold" },
  markCard: { borderRadius: 12, padding: 14, borderWidth: 1, gap: 10 },
  markHeader: { flexDirection: "row", alignItems: "center" },
  markCode: { fontSize: 11, fontFamily: "Inter_500Medium" },
  markSubject: { fontSize: 14, fontFamily: "Inter_600SemiBold" },
  totalBadge: { paddingHorizontal: 12, paddingVertical: 6, borderRadius: 10 },
  totalText: { fontSize: 14, fontFamily: "Inter_700Bold" },
  track: { height: 6, borderRadius: 3, overflow: "hidden" },
  fill: { height: 6, borderRadius: 3 },
  breakdown: { flexDirection: "row", gap: 16 },
  bItem: { fontSize: 12, fontFamily: "Inter_400Regular" },
  placeholderCard: { borderRadius: 12, padding: 40, alignItems: "center", borderWidth: 1 },
  placeholderText: { fontSize: 14, fontFamily: "Inter_400Regular", textAlign: "center" },
  gpaGrid: { flexDirection: "row", flexWrap: "wrap", gap: 10 },
  gpaCard: { width: "47%", borderRadius: 12, padding: 16, borderWidth: 1, alignItems: "center", gap: 4 },
  gpaSem: { fontSize: 12, fontFamily: "Inter_500Medium" },
  gpaVal: { fontSize: 22, fontFamily: "Inter_700Bold" },
  gpaGrade: { fontSize: 14, fontFamily: "Inter_600SemiBold" },
});
