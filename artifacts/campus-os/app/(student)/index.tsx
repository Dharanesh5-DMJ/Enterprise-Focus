import { useAuth } from "@/context/AuthContext";
import { useColors } from "@/hooks/useColors";
import { StatCard } from "@/components/ui/StatCard";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { AttendanceBar } from "@/components/ui/AttendanceBar";
import { ScreenHeader } from "@/components/ui/ScreenHeader";
import { SUBJECTS, TIMETABLE_TODAY, FEE_DATA } from "@/data/mockData";
import { Feather } from "@expo/vector-icons";
import { router } from "expo-router";
import React from "react";
import {
  Platform,
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";

const QUICK_ACTIONS = [
  { label: "Timetable", icon: "calendar" as const, route: "/(student)/timetable", color: "#3B82F6" },
  { label: "Assignments", icon: "file-text" as const, route: "/(student)/assignments", color: "#10B981" },
  { label: "Resources", icon: "folder" as const, route: "/(student)/resources", color: "#F59E0B" },
  { label: "Complaints", icon: "message-square" as const, route: "/(student)/complaints", color: "#EF4444" },
  { label: "AI Assistant", icon: "cpu" as const, route: "/(student)/ai-assistant", color: "#8B5CF6" },
];

export default function StudentDashboard() {
  const { user, notifications } = useAuth();
  const colors = useColors();
  const unread = notifications.filter(n => !n.read).length;

  const overallPct = Math.round(
    SUBJECTS.reduce((sum, s) => sum + (s.present / s.total) * 100, 0) / SUBJECTS.length
  );

  const bottomPad = Platform.OS === "web" ? 34 : 0;

  return (
    <View style={[styles.flex, { backgroundColor: colors.background }]}>
      <ScreenHeader
        title="Geetorus CampusOS"
        subtitle={`Welcome, ${user?.name?.split(" ")[0]}`}
        rightIcon="bell"
        badge={unread}
      />
      <ScrollView
        contentContainerStyle={[styles.scroll, { paddingBottom: 90 + bottomPad }]}
        showsVerticalScrollIndicator={false}
      >
        {/* Student ID Card */}
        <View style={[styles.idCard, { backgroundColor: "#1B3A8C" }]}>
          <View style={styles.idLeft}>
            <Text style={styles.idName}>{user?.name}</Text>
            <Text style={styles.idReg}>{user?.registerNumber}</Text>
            <Text style={styles.idDept}>{user?.course} · Sem {user?.semester}</Text>
            <Text style={styles.idSec}>Section {user?.section} · {user?.batch}</Text>
          </View>
          <View style={[styles.idAvatar, { backgroundColor: "#3B82F6" }]}>
            <Text style={styles.idAvatarText}>{user?.name?.[0] ?? "S"}</Text>
          </View>
        </View>

        {/* Stats Row */}
        <SectionHeader title="At a Glance" />
        <View style={styles.statsRow}>
          <StatCard
            label="Attendance"
            value={`${overallPct}%`}
            icon="check-circle"
            color={overallPct >= 85 ? "#10B981" : overallPct >= 75 ? "#F59E0B" : "#EF4444"}
            onPress={() => router.push("/(student)/attendance")}
          />
          <StatCard
            label="Fee Pending"
            value={`₹${(FEE_DATA.pending / 1000).toFixed(0)}K`}
            icon="credit-card"
            color="#EF4444"
            onPress={() => router.push("/(student)/fees")}
          />
        </View>

        {/* Quick Actions */}
        <SectionHeader title="Quick Access" />
        <ScrollView horizontal showsHorizontalScrollIndicator={false} style={styles.quickScroll} contentContainerStyle={styles.quickContent}>
          {QUICK_ACTIONS.map(action => (
            <TouchableOpacity
              key={action.label}
              onPress={() => router.push(action.route as any)}
              style={[styles.quickCard, { backgroundColor: colors.card, borderColor: colors.border }]}
              activeOpacity={0.8}
            >
              <View style={[styles.quickIcon, { backgroundColor: action.color + "20" }]}>
                <Feather name={action.icon} size={22} color={action.color} />
              </View>
              <Text style={[styles.quickLabel, { color: colors.foreground }]}>{action.label}</Text>
            </TouchableOpacity>
          ))}
        </ScrollView>

        {/* Today's Schedule */}
        <SectionHeader title="Today's Schedule" actionLabel="Full" onAction={() => router.push("/(student)/timetable")} />
        {TIMETABLE_TODAY.slice(0, 4).map(cls => (
          <View key={cls.id} style={[styles.classRow, { backgroundColor: colors.card, borderColor: colors.border }]}>
            <View style={[styles.classTime, { backgroundColor: "#1B3A8C20" }]}>
              <Text style={[styles.classPeriod, { color: "#3B82F6" }]}>P{cls.period}</Text>
              <Text style={[styles.classTimeText, { color: colors.mutedForeground }]}>{cls.time.split(" - ")[0]}</Text>
            </View>
            <View style={styles.classInfo}>
              <Text style={[styles.className, { color: colors.foreground }]}>{cls.subject}</Text>
              <Text style={[styles.classMeta, { color: colors.mutedForeground }]}>{cls.faculty} · {cls.room}</Text>
            </View>
            {cls.type === "lab" && (
              <View style={[styles.labBadge, { backgroundColor: "#10B98120" }]}>
                <Text style={{ color: "#10B981", fontSize: 10, fontFamily: "Inter_600SemiBold" }}>LAB</Text>
              </View>
            )}
          </View>
        ))}

        {/* Attendance Overview */}
        <SectionHeader title="Attendance" actionLabel="Details" onAction={() => router.push("/(student)/attendance")} />
        {SUBJECTS.slice(0, 3).map(subj => (
          <AttendanceBar key={subj.id} subject={subj.name} code={subj.code} present={subj.present} total={subj.total} />
        ))}

        {/* Scholarship / Arrear banner */}
        <View style={[styles.bannerRow, { gap: 10 }]}>
          <View style={[styles.banner, { backgroundColor: "#10B98115", borderColor: "#10B98140" }]}>
            <Feather name="award" size={18} color="#10B981" />
            <View>
              <Text style={{ color: "#10B981", fontFamily: "Inter_700Bold", fontSize: 13 }}>Scholarship</Text>
              <Text style={{ color: "#6B7280", fontSize: 11, fontFamily: "Inter_400Regular" }}>Active · TNMSE</Text>
            </View>
          </View>
          <View style={[styles.banner, { backgroundColor: "#EF444415", borderColor: "#EF444440" }]}>
            <Feather name="alert-circle" size={18} color="#EF4444" />
            <View>
              <Text style={{ color: "#EF4444", fontFamily: "Inter_700Bold", fontSize: 13 }}>Arrears</Text>
              <Text style={{ color: "#6B7280", fontSize: 11, fontFamily: "Inter_400Regular" }}>0 subjects pending</Text>
            </View>
          </View>
        </View>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  flex: { flex: 1 },
  scroll: { padding: 16, gap: 16 },
  idCard: {
    borderRadius: 16,
    padding: 20,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
  },
  idLeft: { gap: 3 },
  idName: { color: "#fff", fontSize: 18, fontFamily: "Inter_700Bold" },
  idReg: { color: "rgba(255,255,255,0.7)", fontSize: 13, fontFamily: "Inter_500Medium" },
  idDept: { color: "rgba(255,255,255,0.6)", fontSize: 12, fontFamily: "Inter_400Regular" },
  idSec: { color: "rgba(255,255,255,0.5)", fontSize: 11, fontFamily: "Inter_400Regular" },
  idAvatar: {
    width: 56,
    height: 56,
    borderRadius: 28,
    alignItems: "center",
    justifyContent: "center",
  },
  idAvatarText: { color: "#fff", fontSize: 24, fontFamily: "Inter_700Bold" },
  statsRow: { flexDirection: "row", gap: 10 },
  quickScroll: { marginHorizontal: -16 },
  quickContent: { paddingHorizontal: 16, gap: 10 },
  quickCard: {
    width: 80,
    borderRadius: 12,
    padding: 12,
    alignItems: "center",
    gap: 8,
    borderWidth: 1,
  },
  quickIcon: { width: 44, height: 44, borderRadius: 12, alignItems: "center", justifyContent: "center" },
  quickLabel: { fontSize: 11, fontFamily: "Inter_500Medium", textAlign: "center" },
  classRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: 12,
    padding: 12,
    borderRadius: 12,
    borderWidth: 1,
  },
  classTime: {
    width: 52,
    height: 52,
    borderRadius: 10,
    alignItems: "center",
    justifyContent: "center",
  },
  classPeriod: { fontSize: 13, fontFamily: "Inter_700Bold" },
  classTimeText: { fontSize: 10, fontFamily: "Inter_400Regular" },
  classInfo: { flex: 1 },
  className: { fontSize: 14, fontFamily: "Inter_600SemiBold" },
  classMeta: { fontSize: 12, fontFamily: "Inter_400Regular" },
  labBadge: { paddingHorizontal: 8, paddingVertical: 3, borderRadius: 6 },
  bannerRow: { flexDirection: "row" },
  banner: {
    flex: 1,
    flexDirection: "row",
    alignItems: "center",
    gap: 10,
    padding: 14,
    borderRadius: 12,
    borderWidth: 1,
  },
});
