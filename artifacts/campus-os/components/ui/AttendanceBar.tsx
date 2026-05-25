import React from "react";
import { StyleSheet, Text, View } from "react-native";
import { useColors } from "@/hooks/useColors";

interface AttendanceBarProps {
  subject: string;
  present: number;
  total: number;
  code?: string;
}

export function AttendanceBar({ subject, present, total, code }: AttendanceBarProps) {
  const colors = useColors();
  const pct = total > 0 ? Math.round((present / total) * 100) : 0;
  const isLow = pct < 75;
  const isWarn = pct >= 75 && pct < 85;
  const barColor = isLow ? colors.destructive : isWarn ? colors.warning : colors.success;

  return (
    <View style={[styles.container, { backgroundColor: colors.card, borderColor: colors.border }]}>
      <View style={styles.header}>
        <View style={styles.subjectInfo}>
          {code && (
            <Text style={[styles.code, { color: colors.mutedForeground }]}>{code}</Text>
          )}
          <Text style={[styles.subject, { color: colors.foreground }]} numberOfLines={1}>{subject}</Text>
        </View>
        <View style={[styles.badge, { backgroundColor: barColor + "20" }]}>
          <Text style={[styles.pct, { color: barColor }]}>{pct}%</Text>
        </View>
      </View>
      <View style={[styles.track, { backgroundColor: colors.border }]}>
        <View style={[styles.fill, { width: `${pct}%` as any, backgroundColor: barColor }]} />
      </View>
      <Text style={[styles.count, { color: colors.mutedForeground }]}>
        {present}/{total} classes attended
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    borderRadius: 12,
    padding: 14,
    borderWidth: 1,
    gap: 8,
  },
  header: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
  },
  subjectInfo: { flex: 1, marginRight: 8 },
  code: { fontSize: 11, fontFamily: "Inter_500Medium" },
  subject: { fontSize: 14, fontFamily: "Inter_600SemiBold" },
  badge: {
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 20,
  },
  pct: { fontSize: 13, fontFamily: "Inter_700Bold" },
  track: {
    height: 6,
    borderRadius: 3,
    overflow: "hidden",
  },
  fill: {
    height: 6,
    borderRadius: 3,
  },
  count: {
    fontSize: 11,
    fontFamily: "Inter_400Regular",
  },
});
