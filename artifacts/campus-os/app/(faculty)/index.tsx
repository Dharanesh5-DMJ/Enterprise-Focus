import { useAuth } from "@/context/AuthContext";
import { useColors } from "@/hooks/useColors";
import { StatCard } from "@/components/ui/StatCard";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { ScreenHeader } from "@/components/ui/ScreenHeader";
import { FACULTY_CLASSES_TODAY } from "@/data/mockData";
import { Feather } from "@expo/vector-icons";
import { router } from "expo-router";
import React from "react";
import { Platform, ScrollView, StyleSheet, Text, TouchableOpacity, View } from "react-native";

export default function FacultyDashboard() {
  const { user, notifications } = useAuth();
  const colors = useColors();
  const unread = notifications.filter(n => !n.read).length;
  const pendingAttendance = FACULTY_CLASSES_TODAY.filter(c => !c.attendanceDone).length;
  const bottomPad = Platform.OS === "web" ? 34 : 0;

  const now = new Date();
  const currentHour = now.getHours();
  const activeClass = FACULTY_CLASSES_TODAY.find(c => {
    const [start] = c.time.split(" - ");
    const [h] = start.split(":").map(Number);
    return currentHour === h;
  });

  return (
    <View style={[styles.flex, { backgroundColor: colors.background }]}>
      <ScreenHeader
        title="Faculty Portal"
        subtitle={user?.name}
        rightIcon="bell"
        badge={unread}
      />
      <ScrollView contentContainerStyle={[styles.scroll, { paddingBottom: 90 + bottomPad }]} showsVerticalScrollIndicator={false}>

        {/* Status Card */}
        <View style={[styles.statusCard, { backgroundColor: "#10B98115", borderColor: "#10B98140" }]}>
          <View style={styles.statusDot} />
          <Text style={[styles.statusText, { color: "#10B981" }]}>Present · In Campus</Text>
          <Text style={[styles.statusTime, { color: colors.mutedForeground }]}>Entry: 8:02 AM</Text>
        </View>

        {/* Active Class Banner */}
        {activeClass && (
          <View style={[styles.activeCard, { backgroundColor: "#1B3A8C" }]}>
            <View style={styles.activeLive}>
              <View style={styles.liveDot} />
              <Text style={styles.liveText}>LIVE CLASS</Text>
            </View>
            <Text style={styles.activeSubject}>{activeClass.subject}</Text>
            <Text style={styles.activeMeta}>{activeClass.section} · {activeClass.room} · {activeClass.time}</Text>
            <TouchableOpacity
              style={[styles.markBtn, { backgroundColor: "rgba(255,255,255,0.2)" }]}
              onPress={() => router.push("/(faculty)/attendance")}
              activeOpacity={0.8}
            >
              <Text style={styles.markBtnText}>Mark Attendance Now</Text>
            </TouchableOpacity>
          </View>
        )}

        {/* Stats */}
        <SectionHeader title="Today's Overview" />
        <View style={styles.statsRow}>
          <StatCard label="Classes Today" value={FACULTY_CLASSES_TODAY.length} icon="calendar" color="#3B82F6" />
          <StatCard label="Pending Attendance" value={pendingAttendance} icon="clock" color={pendingAttendance > 0 ? "#EF4444" : "#10B981"} />
        </View>

        {/* Quick Actions */}
        <SectionHeader title="Quick Actions" />
        <View style={styles.actionsGrid}>
          {[
            { label: "Mark Attendance", icon: "check-square" as const, route: "/(faculty)/attendance", color: "#10B981" },
            { label: "Internal Marks", icon: "bar-chart-2" as const, route: "/(faculty)/assessments", color: "#3B82F6" },
            { label: "Upload Materials", icon: "upload-cloud" as const, route: "/(faculty)/materials", color: "#F59E0B" },
            { label: "Hall Duty", icon: "map-pin" as const, route: "/(faculty)/hall-duty", color: "#8B5CF6" },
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

        {/* Today's Classes */}
        <SectionHeader title="My Classes Today" actionLabel="Attendance" onAction={() => router.push("/(faculty)/attendance")} />
        {FACULTY_CLASSES_TODAY.map(cls => (
          <TouchableOpacity
            key={cls.id}
            onPress={() => router.push("/(faculty)/attendance")}
            style={[styles.classCard, { backgroundColor: colors.card, borderColor: colors.border }]}
            activeOpacity={0.8}
          >
            <View style={[styles.classPeriod, { backgroundColor: "#1B3A8C20" }]}>
              <Text style={[styles.classPeriodText, { color: "#3B82F6" }]}>P{cls.period}</Text>
            </View>
            <View style={styles.classInfo}>
              <Text style={[styles.classSubject, { color: colors.foreground }]}>{cls.subject}</Text>
              <Text style={[styles.classMeta, { color: colors.mutedForeground }]}>{cls.section} · {cls.room} · {cls.students} students</Text>
              <Text style={[styles.classTime, { color: colors.mutedForeground }]}>{cls.time}</Text>
            </View>
            <View style={[styles.doneBadge, {
              backgroundColor: cls.attendanceDone ? "#10B98120" : "#EF444420",
            }]}>
              <Feather name={cls.attendanceDone ? "check" : "clock"} size={14} color={cls.attendanceDone ? "#10B981" : "#EF4444"} />
              <Text style={{ fontSize: 10, fontFamily: "Inter_600SemiBold", color: cls.attendanceDone ? "#10B981" : "#EF4444" }}>
                {cls.attendanceDone ? "Done" : "Pending"}
              </Text>
            </View>
          </TouchableOpacity>
        ))}
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  flex: { flex: 1 },
  scroll: { padding: 16, gap: 16 },
  statusCard: {
    flexDirection: "row",
    alignItems: "center",
    gap: 8,
    padding: 12,
    borderRadius: 12,
    borderWidth: 1,
  },
  statusDot: { width: 8, height: 8, borderRadius: 4, backgroundColor: "#10B981" },
  statusText: { flex: 1, fontSize: 14, fontFamily: "Inter_600SemiBold" },
  statusTime: { fontSize: 12, fontFamily: "Inter_400Regular" },
  activeCard: { borderRadius: 16, padding: 20, gap: 8 },
  activeLive: { flexDirection: "row", alignItems: "center", gap: 6 },
  liveDot: { width: 8, height: 8, borderRadius: 4, backgroundColor: "#EF4444" },
  liveText: { color: "#EF4444", fontSize: 11, fontFamily: "Inter_700Bold" },
  activeSubject: { color: "#fff", fontSize: 20, fontFamily: "Inter_700Bold" },
  activeMeta: { color: "rgba(255,255,255,0.7)", fontSize: 13, fontFamily: "Inter_400Regular" },
  markBtn: { padding: 12, borderRadius: 10, alignItems: "center", marginTop: 4 },
  markBtnText: { color: "#fff", fontSize: 14, fontFamily: "Inter_600SemiBold" },
  statsRow: { flexDirection: "row", gap: 10 },
  actionsGrid: { flexDirection: "row", flexWrap: "wrap", gap: 10 },
  actionCard: {
    width: "47%",
    borderRadius: 12,
    padding: 16,
    alignItems: "center",
    gap: 10,
    borderWidth: 1,
  },
  actionIcon: { width: 52, height: 52, borderRadius: 14, alignItems: "center", justifyContent: "center" },
  actionLabel: { fontSize: 13, fontFamily: "Inter_600SemiBold", textAlign: "center" },
  classCard: {
    flexDirection: "row",
    alignItems: "center",
    gap: 12,
    padding: 14,
    borderRadius: 12,
    borderWidth: 1,
  },
  classPeriod: { width: 44, height: 44, borderRadius: 10, alignItems: "center", justifyContent: "center" },
  classPeriodText: { fontSize: 12, fontFamily: "Inter_700Bold" },
  classInfo: { flex: 1, gap: 3 },
  classSubject: { fontSize: 14, fontFamily: "Inter_600SemiBold" },
  classMeta: { fontSize: 12, fontFamily: "Inter_400Regular" },
  classTime: { fontSize: 11, fontFamily: "Inter_400Regular" },
  doneBadge: { flexDirection: "row", alignItems: "center", gap: 4, paddingHorizontal: 10, paddingVertical: 6, borderRadius: 8 },
});
