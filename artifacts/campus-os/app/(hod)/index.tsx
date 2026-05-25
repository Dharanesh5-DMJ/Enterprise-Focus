import { useAuth } from "@/context/AuthContext";
import { useColors } from "@/hooks/useColors";
import { StatCard } from "@/components/ui/StatCard";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { ScreenHeader } from "@/components/ui/ScreenHeader";
import { FACULTY_LIST, LEAVE_REQUESTS } from "@/data/mockData";
import { Feather } from "@expo/vector-icons";
import { router } from "expo-router";
import React from "react";
import { Platform, ScrollView, StyleSheet, Text, TouchableOpacity, View } from "react-native";

export default function HODDashboard() {
  const { user } = useAuth();
  const colors = useColors();
  const bottomPad = Platform.OS === "web" ? 34 : 0;

  const presentFaculty = FACULTY_LIST.filter(f => f.status !== "absent").length;
  const inClass = FACULTY_LIST.filter(f => f.status === "in_class").length;
  const absent = FACULTY_LIST.filter(f => f.status === "absent").length;
  const pendingApprovals = LEAVE_REQUESTS.filter(l => l.status === "pending").length;

  return (
    <View style={[styles.flex, { backgroundColor: colors.background }]}>
      <ScreenHeader title="HOD Dashboard" subtitle={`${user?.department} Department`} />
      <ScrollView contentContainerStyle={[styles.scroll, { paddingBottom: 90 + bottomPad }]} showsVerticalScrollIndicator={false}>

        {/* Dept Card */}
        <View style={[styles.deptCard, { backgroundColor: "#F59E0B" }]}>
          <View style={styles.deptLeft}>
            <Text style={styles.deptTitle}>Computer Science</Text>
            <Text style={styles.deptSub}>Engineering Department</Text>
            <Text style={styles.deptStats}>{FACULTY_LIST.length} Faculty · 5 Batches · 320 Students</Text>
          </View>
          <View style={[styles.hodAvatar, { backgroundColor: "rgba(255,255,255,0.25)" }]}>
            <Feather name="briefcase" size={28} color="#fff" />
          </View>
        </View>

        {/* Faculty Stats */}
        <SectionHeader title="Today's Faculty Status" actionLabel="View All" onAction={() => router.push("/(hod)/faculty-status")} />
        <View style={styles.statsGrid}>
          <StatCard label="Present" value={presentFaculty} icon="user-check" color="#10B981" />
          <StatCard label="In Class" value={inClass} icon="book-open" color="#3B82F6" />
          <StatCard label="Absent" value={absent} icon="user-x" color="#EF4444" />
          <StatCard label="Approvals Pending" value={pendingApprovals} icon="clock" color="#F59E0B" onPress={() => router.push("/(hod)/approvals")} />
        </View>

        {/* Live Faculty Monitor */}
        <SectionHeader title="Live Faculty Monitor" actionLabel="All" onAction={() => router.push("/(hod)/faculty-status")} />
        {FACULTY_LIST.slice(0, 4).map(f => {
          const statusColor = {
            in_class: "#10B981",
            free: "#3B82F6",
            absent: "#EF4444",
            hall_duty: "#F59E0B",
            out_of_campus: "#8B5CF6",
          }[f.status] ?? "#6B7280";
          return (
            <View key={f.id} style={[styles.facultyRow, { backgroundColor: colors.card, borderColor: colors.border }]}>
              <View style={[styles.fAvatar, { backgroundColor: statusColor + "20" }]}>
                <Text style={[styles.fAvatarText, { color: statusColor }]}>{f.name[0]}</Text>
              </View>
              <View style={styles.fInfo}>
                <Text style={[styles.fName, { color: colors.foreground }]}>{f.name}</Text>
                <Text style={[styles.fSubjects, { color: colors.mutedForeground }]}>{f.subjects.join(", ")} · Entry: {f.inTime}</Text>
              </View>
              <View style={[styles.statusDot, { backgroundColor: statusColor + "20", borderColor: statusColor }]}>
                <Text style={[styles.statusDotText, { color: statusColor }]}>
                  {f.status === "in_class" ? "In Class" : f.status === "free" ? "Free" : f.status === "absent" ? "Absent" : "On Duty"}
                </Text>
              </View>
            </View>
          );
        })}

        {/* Pending Approvals */}
        <SectionHeader title="Pending Approvals" actionLabel="All" onAction={() => router.push("/(hod)/approvals")} />
        {LEAVE_REQUESTS.filter(l => l.status === "pending").map(req => (
          <View key={req.id} style={[styles.approvalCard, { backgroundColor: colors.card, borderColor: "#F59E0B40" }]}>
            <View style={styles.approvalHeader}>
              <Text style={[styles.approvalFaculty, { color: colors.foreground }]}>{req.faculty}</Text>
              <View style={[styles.typeBadge, { backgroundColor: "#F59E0B20" }]}>
                <Text style={[styles.typeText, { color: "#F59E0B" }]}>{req.type}</Text>
              </View>
            </View>
            <Text style={[styles.approvalReason, { color: colors.mutedForeground }]}>{req.reason} · {req.from} to {req.to}</Text>
            <View style={styles.approvalActions}>
              <TouchableOpacity style={[styles.approveBtn, { backgroundColor: "#10B98120" }]} activeOpacity={0.8}>
                <Feather name="check" size={14} color="#10B981" />
                <Text style={{ color: "#10B981", fontSize: 12, fontFamily: "Inter_600SemiBold" }}>Approve</Text>
              </TouchableOpacity>
              <TouchableOpacity style={[styles.approveBtn, { backgroundColor: "#EF444420" }]} activeOpacity={0.8}>
                <Feather name="x" size={14} color="#EF4444" />
                <Text style={{ color: "#EF4444", fontSize: 12, fontFamily: "Inter_600SemiBold" }}>Reject</Text>
              </TouchableOpacity>
            </View>
          </View>
        ))}
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  flex: { flex: 1 },
  scroll: { padding: 16, gap: 16 },
  deptCard: { borderRadius: 16, padding: 20, flexDirection: "row", alignItems: "center", justifyContent: "space-between" },
  deptLeft: { gap: 4 },
  deptTitle: { color: "#fff", fontSize: 20, fontFamily: "Inter_700Bold" },
  deptSub: { color: "rgba(255,255,255,0.7)", fontSize: 12, fontFamily: "Inter_400Regular" },
  deptStats: { color: "rgba(255,255,255,0.6)", fontSize: 11, fontFamily: "Inter_400Regular" },
  hodAvatar: { width: 56, height: 56, borderRadius: 16, alignItems: "center", justifyContent: "center" },
  statsGrid: { flexDirection: "row", flexWrap: "wrap", gap: 10 },
  facultyRow: { flexDirection: "row", alignItems: "center", gap: 12, padding: 12, borderRadius: 12, borderWidth: 1 },
  fAvatar: { width: 44, height: 44, borderRadius: 12, alignItems: "center", justifyContent: "center" },
  fAvatarText: { fontSize: 16, fontFamily: "Inter_700Bold" },
  fInfo: { flex: 1, gap: 3 },
  fName: { fontSize: 14, fontFamily: "Inter_600SemiBold" },
  fSubjects: { fontSize: 12, fontFamily: "Inter_400Regular" },
  statusDot: { borderRadius: 10, borderWidth: 1, paddingHorizontal: 8, paddingVertical: 4 },
  statusDotText: { fontSize: 11, fontFamily: "Inter_600SemiBold" },
  approvalCard: { borderRadius: 12, padding: 14, borderWidth: 1, gap: 10 },
  approvalHeader: { flexDirection: "row", alignItems: "center", justifyContent: "space-between" },
  approvalFaculty: { fontSize: 14, fontFamily: "Inter_600SemiBold" },
  typeBadge: { paddingHorizontal: 10, paddingVertical: 4, borderRadius: 8 },
  typeText: { fontSize: 12, fontFamily: "Inter_600SemiBold" },
  approvalReason: { fontSize: 13, fontFamily: "Inter_400Regular" },
  approvalActions: { flexDirection: "row", gap: 10 },
  approveBtn: { flex: 1, flexDirection: "row", alignItems: "center", justifyContent: "center", gap: 6, padding: 10, borderRadius: 8 },
});
