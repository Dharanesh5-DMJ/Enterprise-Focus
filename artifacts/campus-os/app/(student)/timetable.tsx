import { useColors } from "@/hooks/useColors";
import { ScreenHeader } from "@/components/ui/ScreenHeader";
import { TIMETABLE_TODAY } from "@/data/mockData";
import React, { useState } from "react";
import { Platform, ScrollView, StyleSheet, Text, TouchableOpacity, View } from "react-native";

const DAYS = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];
const TODAY_IDX = new Date().getDay() - 1;

export default function TimetableScreen() {
  const colors = useColors();
  const [dayIdx, setDayIdx] = useState(Math.max(0, TODAY_IDX));
  const bottomPad = Platform.OS === "web" ? 34 : 0;

  return (
    <View style={[styles.flex, { backgroundColor: colors.background }]}>
      <ScreenHeader title="Timetable" subtitle="Semester 5 · Section A" showBack />
      <View style={styles.dayScroll}>
        <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={styles.days}>
          {DAYS.map((d, i) => (
            <TouchableOpacity
              key={d}
              onPress={() => setDayIdx(i)}
              style={[styles.dayBtn, {
                backgroundColor: dayIdx === i ? colors.primary : colors.card,
                borderColor: dayIdx === i ? colors.primary : colors.border,
              }]}
              activeOpacity={0.8}
            >
              <Text style={[styles.dayText, { color: dayIdx === i ? "#fff" : colors.mutedForeground }]}>{d}</Text>
              {i === Math.max(0, TODAY_IDX) && (
                <View style={[styles.todayDot, { backgroundColor: dayIdx === i ? "#fff" : colors.primary }]} />
              )}
            </TouchableOpacity>
          ))}
        </ScrollView>
      </View>
      <ScrollView contentContainerStyle={[styles.scroll, { paddingBottom: 90 + bottomPad }]} showsVerticalScrollIndicator={false}>
        {TIMETABLE_TODAY.map((cls, idx) => (
          <View key={cls.id} style={styles.row}>
            <View style={styles.timeCol}>
              <Text style={[styles.timeText, { color: colors.mutedForeground }]}>{cls.time.split(" - ")[0]}</Text>
              {idx < TIMETABLE_TODAY.length - 1 && <View style={[styles.timeLine, { backgroundColor: colors.border }]} />}
            </View>
            <View style={[styles.classCard, {
              backgroundColor: colors.card,
              borderColor: cls.type === "lab" ? "#10B98140" : colors.border,
              borderLeftColor: cls.type === "lab" ? "#10B981" : colors.primary,
            }]}>
              <View style={styles.classHeader}>
                <Text style={[styles.classPeriod, { color: colors.mutedForeground }]}>Period {cls.period}</Text>
                {cls.type === "lab" && (
                  <View style={[styles.typeBadge, { backgroundColor: "#10B98120" }]}>
                    <Text style={{ color: "#10B981", fontSize: 10, fontFamily: "Inter_600SemiBold" }}>LAB</Text>
                  </View>
                )}
              </View>
              <Text style={[styles.className, { color: colors.foreground }]}>{cls.subject}</Text>
              <View style={styles.classMeta}>
                <Text style={[styles.metaText, { color: colors.mutedForeground }]}>{cls.faculty}</Text>
                <Text style={[styles.metaDot, { color: colors.border }]}>·</Text>
                <Text style={[styles.metaText, { color: colors.mutedForeground }]}>{cls.room}</Text>
              </View>
              <Text style={[styles.timeRange, { color: colors.mutedForeground }]}>{cls.time}</Text>
            </View>
          </View>
        ))}
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  flex: { flex: 1 },
  dayScroll: { paddingTop: 8 },
  days: { paddingHorizontal: 16, gap: 8, paddingVertical: 8 },
  dayBtn: {
    paddingHorizontal: 16,
    paddingVertical: 10,
    borderRadius: 20,
    borderWidth: 1,
    alignItems: "center",
    minWidth: 52,
  },
  dayText: { fontSize: 13, fontFamily: "Inter_600SemiBold" },
  todayDot: { width: 4, height: 4, borderRadius: 2, marginTop: 3 },
  scroll: { paddingHorizontal: 16, paddingTop: 8 },
  row: { flexDirection: "row", gap: 12, marginBottom: 12 },
  timeCol: { width: 58, alignItems: "center", paddingTop: 6 },
  timeText: { fontSize: 11, fontFamily: "Inter_500Medium", textAlign: "center" },
  timeLine: { width: 2, flex: 1, marginTop: 6 },
  classCard: {
    flex: 1,
    borderRadius: 12,
    padding: 14,
    borderWidth: 1,
    borderLeftWidth: 4,
    gap: 4,
  },
  classHeader: { flexDirection: "row", alignItems: "center", justifyContent: "space-between" },
  classPeriod: { fontSize: 11, fontFamily: "Inter_500Medium" },
  typeBadge: { paddingHorizontal: 8, paddingVertical: 3, borderRadius: 6 },
  className: { fontSize: 15, fontFamily: "Inter_600SemiBold" },
  classMeta: { flexDirection: "row", alignItems: "center", gap: 6 },
  metaText: { fontSize: 12, fontFamily: "Inter_400Regular" },
  metaDot: { fontSize: 12 },
  timeRange: { fontSize: 11, fontFamily: "Inter_400Regular" },
});
