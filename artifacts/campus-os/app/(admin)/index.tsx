import { useAuth } from "@/context/AuthContext";
import { useColors } from "@/hooks/useColors";
import { StatCard } from "@/components/ui/StatCard";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { ScreenHeader } from "@/components/ui/ScreenHeader";
import { ADMIN_STATS, FACULTY_LIST, COMPLAINTS } from "@/data/mockData";
import { Feather } from "@expo/vector-icons";
import { router } from "expo-router";
import React from "react";
import { Platform, ScrollView, StyleSheet, Text, TouchableOpacity, View } from "react-native";

export default function AdminDashboard() {
  const { user, notifications } = useAuth();
  const colors = useColors();
  const unread = notifications.filter(n => !n.read).length;
  const bottomPad = Platform.OS === "web" ? 34 : 0;

  const attendancePct = Math.round((ADMIN_STATS.todayPresent / ADMIN_STATS.totalStudents) * 100);

  return (
    <View style={[styles.flex, { backgroundColor: colors.background }]}>
      <ScreenHeader title="Admin Control Panel" subtitle="Geetorus College" rightIcon="bell" badge={unread} />
      <ScrollView contentContainerStyle={[styles.scroll, { paddingBottom: 90 + bottomPad }]} showsVerticalScrollIndicator={false}>

        {/* College Overview */}
        <View style={[styles.overviewCard, { backgroundColor: "#1B3A8C" }]}>
          <Text style={styles.overviewTitle}>Geetorus College of Engineering</Text>
          <Text style={styles.overviewSub}>Accredited — NAAC A+ Grade</Text>
          <View style={styles.overviewStats}>
            <View style={styles.overviewStat}>
              <Text style={styles.overviewNum}>{ADMIN_STATS.totalStudents}</Text>
              <Text style={styles.overviewLabel}>Students</Text>
            </View>
            <View style={[styles.divider, { backgroundColor: "rgba(255,255,255,0.2)" }]} />
            <View style={styles.overviewStat}>
              <Text style={styles.overviewNum}>{ADMIN_STATS.totalFaculty}</Text>
              <Text style={styles.overviewLabel}>Faculty</Text>
            </View>
            <View style={[styles.divider, { backgroundColor: "rgba(255,255,255,0.2)" }]} />
            <View style={styles.overviewStat}>
              <Text style={styles.overviewNum}>{ADMIN_STATS.departments}</Text>
              <Text style={styles.overviewLabel}>Depts</Text>
            </View>
          </View>
        </View>

        {/* Today's stats */}
        <SectionHeader title="Today's Overview" />
        <View style={styles.statsGrid}>
          <StatCard label="Students Present" value={`${attendancePct}%`} icon="users" color="#10B981" />
          <StatCard label="Fee Collected" value={`₹${(ADMIN_STATS.feeCollected / 10000000).toFixed(1)}Cr`} icon="dollar-sign" color="#3B82F6" />
          <StatCard label="Open Complaints" value={ADMIN_STATS.openComplaints} icon="message-square" color="#EF4444" />
          <StatCard label="Low Attendance" value={ADMIN_STATS.lowAttendance} icon="alert-triangle" color="#F59E0B" />
        </View>

        {/* Quick Actions */}
        <SectionHeader title="Management" />
        <View style={styles.actionsGrid}>
          {[
            { label: "User Mgmt", icon: "users" as const, route: "/(admin)/users", color: "#8B5CF6" },
            { label: "Departments", icon: "layers" as const, route: "/(admin)/departments", color: "#3B82F6" },
            { label: "Reports", icon: "file-text" as const, route: "/(admin)/reports", color: "#10B981" },
            { label: "Complaints", icon: "message-square" as const, route: "/(admin)/reports", color: "#EF4444" },
          ].map(action => (
            <TouchableOpacity
              key={action.label}
              onPress={() => router.push(action.route as any)}
              style={[styles.actionCard, { backgroundColor: colors.card, borderColor: colors.border }]}
              activeOpacity={0.8}
            >
              <View style={[styles.actionIcon, { backgroundColor: action.color + "20" }]}>
                <Feather name={action.icon} size={22} color={action.color} />
              </View>
              <Text style={[styles.actionLabel, { color: colors.foreground }]}>{action.label}</Text>
            </TouchableOpacity>
          ))}
        </View>

        {/* Biometric Sync Status */}
        <View style={[styles.biometricCard, { backgroundColor: colors.card, borderColor: colors.border }]}>
          <View style={styles.biometricHeader}>
            <Feather name="activity" size={18} color="#8B5CF6" />
            <Text style={[styles.biometricTitle, { color: colors.foreground }]}>Biometric Sync Status</Text>
            <View style={[styles.liveBadge, { backgroundColor: "#10B98120" }]}>
              <View style={styles.liveDot} />
              <Text style={{ color: "#10B981", fontSize: 10, fontFamily: "Inter_600SemiBold" }}>LIVE</Text>
            </View>
          </View>
          {[
            { device: "Main Gate Terminal", id: "BIO-001", status: "synced", lastSync: "2 min ago" },
            { device: "Faculty Block Terminal", id: "BIO-002", status: "synced", lastSync: "1 min ago" },
            { device: "Hostel Gate Terminal", id: "BIO-003", status: "offline", lastSync: "1 hr ago" },
          ].map(d => (
            <View key={d.id} style={[styles.deviceRow, { borderBottomColor: colors.border }]}>
              <Feather name="cpu" size={14} color={d.status === "synced" ? "#10B981" : "#EF4444"} />
              <View style={{ flex: 1 }}>
                <Text style={[styles.deviceName, { color: colors.foreground }]}>{d.device}</Text>
                <Text style={[styles.deviceMeta, { color: colors.mutedForeground }]}>{d.id} · {d.lastSync}</Text>
              </View>
              <View style={[styles.syncBadge, { backgroundColor: d.status === "synced" ? "#10B98120" : "#EF444420" }]}>
                <Text style={{ color: d.status === "synced" ? "#10B981" : "#EF4444", fontSize: 10, fontFamily: "Inter_600SemiBold" }}>
                  {d.status === "synced" ? "Online" : "Offline"}
                </Text>
              </View>
            </View>
          ))}
        </View>

        {/* Recent Complaints */}
        <SectionHeader title="Recent Complaints" />
        {COMPLAINTS.map(c => (
          <View key={c.id} style={[styles.complaintRow, { backgroundColor: colors.card, borderColor: colors.border }]}>
            <Text style={[styles.complaintType, { color: colors.foreground }]}>{c.type}</Text>
            <Text style={[styles.complaintDesc, { color: colors.mutedForeground }]} numberOfLines={1}>{c.description}</Text>
            <Text style={[styles.complaintStatus, { color: c.status === "resolved" ? "#10B981" : "#F59E0B" }]}>
              {c.status === "resolved" ? "Resolved" : "Under Review"}
            </Text>
          </View>
        ))}
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  flex: { flex: 1 },
  scroll: { padding: 16, gap: 16 },
  overviewCard: { borderRadius: 16, padding: 20, gap: 14 },
  overviewTitle: { color: "#fff", fontSize: 18, fontFamily: "Inter_700Bold" },
  overviewSub: { color: "rgba(255,255,255,0.6)", fontSize: 12, fontFamily: "Inter_400Regular" },
  overviewStats: { flexDirection: "row", alignItems: "center" },
  overviewStat: { flex: 1, alignItems: "center", gap: 4 },
  overviewNum: { color: "#fff", fontSize: 24, fontFamily: "Inter_700Bold" },
  overviewLabel: { color: "rgba(255,255,255,0.7)", fontSize: 11, fontFamily: "Inter_400Regular" },
  divider: { width: 1, height: 40 },
  statsGrid: { flexDirection: "row", flexWrap: "wrap", gap: 10 },
  actionsGrid: { flexDirection: "row", flexWrap: "wrap", gap: 10 },
  actionCard: { width: "47%", borderRadius: 12, padding: 16, alignItems: "center", gap: 10, borderWidth: 1 },
  actionIcon: { width: 52, height: 52, borderRadius: 14, alignItems: "center", justifyContent: "center" },
  actionLabel: { fontSize: 13, fontFamily: "Inter_600SemiBold", textAlign: "center" },
  biometricCard: { borderRadius: 12, padding: 16, borderWidth: 1, gap: 12 },
  biometricHeader: { flexDirection: "row", alignItems: "center", gap: 8 },
  biometricTitle: { flex: 1, fontSize: 14, fontFamily: "Inter_700Bold" },
  liveBadge: { flexDirection: "row", alignItems: "center", gap: 4, paddingHorizontal: 8, paddingVertical: 4, borderRadius: 8 },
  liveDot: { width: 5, height: 5, borderRadius: 2.5, backgroundColor: "#10B981" },
  deviceRow: { flexDirection: "row", alignItems: "center", gap: 10, paddingVertical: 10, borderBottomWidth: StyleSheet.hairlineWidth },
  deviceName: { fontSize: 13, fontFamily: "Inter_500Medium" },
  deviceMeta: { fontSize: 11, fontFamily: "Inter_400Regular" },
  syncBadge: { paddingHorizontal: 8, paddingVertical: 4, borderRadius: 6 },
  complaintRow: { borderRadius: 10, padding: 12, borderWidth: 1, gap: 4 },
  complaintType: { fontSize: 13, fontFamily: "Inter_600SemiBold" },
  complaintDesc: { fontSize: 12, fontFamily: "Inter_400Regular" },
  complaintStatus: { fontSize: 11, fontFamily: "Inter_600SemiBold" },
});
