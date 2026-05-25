import { useColors } from "@/hooks/useColors";
import { ScreenHeader } from "@/components/ui/ScreenHeader";
import { Feather } from "@expo/vector-icons";
import React, { useState } from "react";
import { Alert, Platform, ScrollView, StyleSheet, Text, TouchableOpacity, View } from "react-native";

const REPORT_TYPES = [
  { id: "r1", title: "Attendance Report", subtitle: "All departments · This month", icon: "check-square" as const, color: "#3B82F6" },
  { id: "r2", title: "Fee Collection Report", subtitle: "Semester-wise · 2024-25", icon: "dollar-sign" as const, color: "#10B981" },
  { id: "r3", title: "Faculty Performance", subtitle: "Quarterly performance metrics", icon: "user-check" as const, color: "#F59E0B" },
  { id: "r4", title: "Academic Progress", subtitle: "Marks & GPA analysis", icon: "bar-chart-2" as const, color: "#8B5CF6" },
  { id: "r5", title: "Complaint Analysis", subtitle: "Category-wise resolution rate", icon: "message-square" as const, color: "#EF4444" },
  { id: "r6", title: "Placement Report", subtitle: "Current batch placements", icon: "briefcase" as const, color: "#10B981" },
  { id: "r7", title: "Biometric Audit Log", subtitle: "Entry/exit logs · All staff", icon: "activity" as const, color: "#6B7280" },
];

const FORMATS = ["PDF", "Excel", "CSV"];

export default function ReportsScreen() {
  const colors = useColors();
  const [exportFormat, setExportFormat] = useState("PDF");
  const bottomPad = Platform.OS === "web" ? 34 : 0;

  return (
    <View style={[styles.flex, { backgroundColor: colors.background }]}>
      <ScreenHeader title="Reports & Export" />
      <ScrollView contentContainerStyle={[styles.scroll, { paddingBottom: 90 + bottomPad }]} showsVerticalScrollIndicator={false}>

        <View style={[styles.formatCard, { backgroundColor: colors.card, borderColor: colors.border }]}>
          <Text style={[styles.formatTitle, { color: colors.foreground }]}>Export Format</Text>
          <View style={styles.formatRow}>
            {FORMATS.map(f => (
              <TouchableOpacity
                key={f}
                onPress={() => setExportFormat(f)}
                style={[styles.formatBtn, {
                  backgroundColor: exportFormat === f ? "#1B3A8C" : colors.background,
                  borderColor: exportFormat === f ? "#1B3A8C" : colors.border,
                }]}
                activeOpacity={0.8}
              >
                <Feather
                  name={f === "PDF" ? "file-text" : f === "Excel" ? "table" : "file"}
                  size={16}
                  color={exportFormat === f ? "#fff" : colors.mutedForeground}
                />
                <Text style={[styles.formatBtnText, { color: exportFormat === f ? "#fff" : colors.mutedForeground }]}>{f}</Text>
              </TouchableOpacity>
            ))}
          </View>
        </View>

        <Text style={[styles.sectionTitle, { color: colors.foreground }]}>Available Reports</Text>
        {REPORT_TYPES.map(report => (
          <TouchableOpacity
            key={report.id}
            style={[styles.reportCard, { backgroundColor: colors.card, borderColor: colors.border }]}
            onPress={() => Alert.alert("Generate", `Generating ${report.title} as ${exportFormat}`)}
            activeOpacity={0.8}
          >
            <View style={[styles.reportIcon, { backgroundColor: report.color + "20" }]}>
              <Feather name={report.icon} size={20} color={report.color} />
            </View>
            <View style={styles.reportInfo}>
              <Text style={[styles.reportTitle, { color: colors.foreground }]}>{report.title}</Text>
              <Text style={[styles.reportSub, { color: colors.mutedForeground }]}>{report.subtitle}</Text>
            </View>
            <View style={[styles.downloadBtn, { backgroundColor: report.color + "20" }]}>
              <Feather name="download" size={16} color={report.color} />
            </View>
          </TouchableOpacity>
        ))}

        <View style={[styles.auditCard, { backgroundColor: colors.card, borderColor: colors.border }]}>
          <View style={styles.auditHeader}>
            <Feather name="shield" size={16} color="#8B5CF6" />
            <Text style={[styles.auditTitle, { color: colors.foreground }]}>Audit Logs</Text>
          </View>
          {[
            { action: "Student record updated", by: "Admin Kumar", time: "2 min ago" },
            { action: "New faculty added: Mr. Ravi", by: "Admin Kumar", time: "1 hr ago" },
            { action: "Fee structure modified", by: "Admin Kumar", time: "Yesterday" },
            { action: "Complaint resolved: TKT-002", by: "Admin Kumar", time: "Yesterday" },
          ].map((log, i) => (
            <View key={i} style={[styles.auditRow, { borderBottomColor: colors.border }]}>
              <View style={[styles.auditDot, { backgroundColor: "#8B5CF6" }]} />
              <View style={styles.auditInfo}>
                <Text style={[styles.auditAction, { color: colors.foreground }]}>{log.action}</Text>
                <Text style={[styles.auditMeta, { color: colors.mutedForeground }]}>by {log.by} · {log.time}</Text>
              </View>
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
  formatCard: { borderRadius: 12, padding: 16, borderWidth: 1, gap: 12 },
  formatTitle: { fontSize: 14, fontFamily: "Inter_700Bold" },
  formatRow: { flexDirection: "row", gap: 10 },
  formatBtn: { flex: 1, flexDirection: "row", alignItems: "center", justifyContent: "center", gap: 6, padding: 12, borderRadius: 10, borderWidth: 1 },
  formatBtnText: { fontSize: 13, fontFamily: "Inter_600SemiBold" },
  sectionTitle: { fontSize: 15, fontFamily: "Inter_700Bold" },
  reportCard: { flexDirection: "row", alignItems: "center", gap: 12, padding: 14, borderRadius: 12, borderWidth: 1 },
  reportIcon: { width: 48, height: 48, borderRadius: 12, alignItems: "center", justifyContent: "center" },
  reportInfo: { flex: 1, gap: 3 },
  reportTitle: { fontSize: 14, fontFamily: "Inter_600SemiBold" },
  reportSub: { fontSize: 12, fontFamily: "Inter_400Regular" },
  downloadBtn: { width: 36, height: 36, borderRadius: 10, alignItems: "center", justifyContent: "center" },
  auditCard: { borderRadius: 12, padding: 16, borderWidth: 1, gap: 12 },
  auditHeader: { flexDirection: "row", alignItems: "center", gap: 8 },
  auditTitle: { fontSize: 14, fontFamily: "Inter_700Bold" },
  auditRow: { flexDirection: "row", alignItems: "flex-start", gap: 12, paddingVertical: 10, borderBottomWidth: StyleSheet.hairlineWidth },
  auditDot: { width: 8, height: 8, borderRadius: 4, marginTop: 4 },
  auditInfo: { flex: 1, gap: 2 },
  auditAction: { fontSize: 13, fontFamily: "Inter_500Medium" },
  auditMeta: { fontSize: 11, fontFamily: "Inter_400Regular" },
});
