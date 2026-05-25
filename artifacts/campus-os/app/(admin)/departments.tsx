import { useColors } from "@/hooks/useColors";
import { ScreenHeader } from "@/components/ui/ScreenHeader";
import { Feather } from "@expo/vector-icons";
import React from "react";
import { Platform, ScrollView, StyleSheet, Text, TouchableOpacity, View } from "react-native";

const DEPARTMENTS = [
  { id: "d1", name: "Computer Science", code: "CS", hod: "Prof. Ramesh Kumar", students: 320, faculty: 12, batches: 4, color: "#3B82F6" },
  { id: "d2", name: "Electronics & Comm.", code: "ECE", hod: "Dr. Sunita Rao", students: 280, faculty: 10, batches: 4, color: "#10B981" },
  { id: "d3", name: "Mechanical Engg.", code: "MECH", hod: "Prof. Karthik M", students: 240, faculty: 9, batches: 4, color: "#F59E0B" },
  { id: "d4", name: "Civil Engineering", code: "CIVIL", hod: "Dr. Anitha K", students: 200, faculty: 8, batches: 4, color: "#8B5CF6" },
  { id: "d5", name: "Information Tech.", code: "IT", hod: "Prof. Divya S", students: 200, faculty: 8, batches: 3, color: "#EF4444" },
];

export default function DepartmentsScreen() {
  const colors = useColors();
  const bottomPad = Platform.OS === "web" ? 34 : 0;

  return (
    <View style={[styles.flex, { backgroundColor: colors.background }]}>
      <ScreenHeader title="Departments" rightIcon="plus" />
      <ScrollView contentContainerStyle={[styles.scroll, { paddingBottom: 90 + bottomPad }]} showsVerticalScrollIndicator={false}>
        <View style={styles.statsRow}>
          <View style={[styles.statCard, { backgroundColor: colors.card, borderColor: colors.border }]}>
            <Text style={[styles.statNum, { color: "#3B82F6" }]}>{DEPARTMENTS.length}</Text>
            <Text style={[styles.statLabel, { color: colors.mutedForeground }]}>Departments</Text>
          </View>
          <View style={[styles.statCard, { backgroundColor: colors.card, borderColor: colors.border }]}>
            <Text style={[styles.statNum, { color: "#10B981" }]}>{DEPARTMENTS.reduce((s, d) => s + d.students, 0)}</Text>
            <Text style={[styles.statLabel, { color: colors.mutedForeground }]}>Total Students</Text>
          </View>
          <View style={[styles.statCard, { backgroundColor: colors.card, borderColor: colors.border }]}>
            <Text style={[styles.statNum, { color: "#F59E0B" }]}>{DEPARTMENTS.reduce((s, d) => s + d.faculty, 0)}</Text>
            <Text style={[styles.statLabel, { color: colors.mutedForeground }]}>Total Faculty</Text>
          </View>
        </View>

        {DEPARTMENTS.map(dept => (
          <TouchableOpacity key={dept.id} style={[styles.deptCard, { backgroundColor: colors.card, borderColor: colors.border, borderLeftColor: dept.color }]} activeOpacity={0.8}>
            <View style={styles.deptHeader}>
              <View style={[styles.deptCodeBadge, { backgroundColor: dept.color + "20" }]}>
                <Text style={[styles.deptCode, { color: dept.color }]}>{dept.code}</Text>
              </View>
              <Text style={[styles.deptName, { color: colors.foreground }]}>{dept.name}</Text>
              <TouchableOpacity style={styles.editBtn} activeOpacity={0.7}>
                <Feather name="edit-2" size={14} color={colors.mutedForeground} />
              </TouchableOpacity>
            </View>
            <Text style={[styles.hodName, { color: colors.mutedForeground }]}>HOD: {dept.hod}</Text>
            <View style={styles.deptStats}>
              <View style={styles.deptStat}>
                <Feather name="users" size={13} color={colors.mutedForeground} />
                <Text style={[styles.deptStatText, { color: colors.mutedForeground }]}>{dept.students} students</Text>
              </View>
              <View style={styles.deptStat}>
                <Feather name="user" size={13} color={colors.mutedForeground} />
                <Text style={[styles.deptStatText, { color: colors.mutedForeground }]}>{dept.faculty} faculty</Text>
              </View>
              <View style={styles.deptStat}>
                <Feather name="layers" size={13} color={colors.mutedForeground} />
                <Text style={[styles.deptStatText, { color: colors.mutedForeground }]}>{dept.batches} batches</Text>
              </View>
            </View>
          </TouchableOpacity>
        ))}
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  flex: { flex: 1 },
  scroll: { padding: 16, gap: 12 },
  statsRow: { flexDirection: "row", gap: 10 },
  statCard: { flex: 1, borderRadius: 12, padding: 14, alignItems: "center", borderWidth: 1, gap: 4 },
  statNum: { fontSize: 20, fontFamily: "Inter_700Bold" },
  statLabel: { fontSize: 11, fontFamily: "Inter_500Medium", textAlign: "center" },
  deptCard: { borderRadius: 12, padding: 14, borderWidth: 1, borderLeftWidth: 4, gap: 8 },
  deptHeader: { flexDirection: "row", alignItems: "center", gap: 10 },
  deptCodeBadge: { paddingHorizontal: 10, paddingVertical: 4, borderRadius: 8 },
  deptCode: { fontSize: 12, fontFamily: "Inter_700Bold" },
  deptName: { flex: 1, fontSize: 15, fontFamily: "Inter_600SemiBold" },
  editBtn: { padding: 4 },
  hodName: { fontSize: 13, fontFamily: "Inter_400Regular" },
  deptStats: { flexDirection: "row", gap: 16 },
  deptStat: { flexDirection: "row", alignItems: "center", gap: 4 },
  deptStatText: { fontSize: 12, fontFamily: "Inter_400Regular" },
});
