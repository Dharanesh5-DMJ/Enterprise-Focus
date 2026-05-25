import { useColors } from "@/hooks/useColors";
import { ScreenHeader } from "@/components/ui/ScreenHeader";
import { STUDENT_LIST, FACULTY_CLASSES_TODAY } from "@/data/mockData";
import { Feather } from "@expo/vector-icons";
import * as Haptics from "expo-haptics";
import React, { useState } from "react";
import { Alert, FlatList, Platform, StyleSheet, Text, TextInput, TouchableOpacity, View } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";

interface Student {
  id: string;
  name: string;
  regNo: string;
  rollNo: number;
  isPresent: boolean;
}

export default function FacultyAttendanceScreen() {
  const colors = useColors();
  const insets = useSafeAreaInsets();
  const [selectedClass, setSelectedClass] = useState(FACULTY_CLASSES_TODAY[1]);
  const [students, setStudents] = useState<Student[]>(STUDENT_LIST.map(s => ({ ...s, isPresent: true })));
  const [search, setSearch] = useState("");
  const [submitted, setSubmitted] = useState(false);
  const bottomPad = Platform.OS === "web" ? 34 + 8 : insets.bottom + 8;

  const toggle = (id: string) => {
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
    setStudents(prev => prev.map(s => s.id === id ? { ...s, isPresent: !s.isPresent } : s));
  };

  const markAll = (present: boolean) => {
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Medium);
    setStudents(prev => prev.map(s => ({ ...s, isPresent: present })));
  };

  const presentCount = students.filter(s => s.isPresent).length;
  const absentCount = students.length - presentCount;

  const filtered = students.filter(s =>
    s.name.toLowerCase().includes(search.toLowerCase()) ||
    s.regNo.toLowerCase().includes(search.toLowerCase())
  );

  const submit = () => {
    Alert.alert(
      "Submit Attendance",
      `Present: ${presentCount}, Absent: ${absentCount}. Confirm?`,
      [
        { text: "Cancel", style: "cancel" },
        {
          text: "Submit",
          onPress: () => {
            Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success);
            setSubmitted(true);
            Alert.alert("Success", "Attendance submitted successfully!");
          },
        },
      ]
    );
  };

  return (
    <View style={[styles.flex, { backgroundColor: colors.background }]}>
      <ScreenHeader title="Mark Attendance" subtitle="Smart Attendance" showBack />

      {/* Class selector */}
      <View style={[styles.classSelector, { borderBottomColor: colors.border }]}>
        <FlatList
          horizontal
          data={FACULTY_CLASSES_TODAY}
          keyExtractor={c => c.id}
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={styles.classSelectorContent}
          renderItem={({ item }) => (
            <TouchableOpacity
              onPress={() => { setSelectedClass(item); setSubmitted(false); }}
              style={[styles.classChip, {
                backgroundColor: selectedClass.id === item.id ? colors.primary : colors.card,
                borderColor: selectedClass.id === item.id ? colors.primary : colors.border,
              }]}
              activeOpacity={0.8}
            >
              <Text style={[styles.chipText, { color: selectedClass.id === item.id ? "#fff" : colors.foreground }]}>
                {item.subject}
              </Text>
              <Text style={[styles.chipSub, { color: selectedClass.id === item.id ? "rgba(255,255,255,0.7)" : colors.mutedForeground }]}>
                {item.section} · {item.time.split(" - ")[0]}
              </Text>
            </TouchableOpacity>
          )}
        />
      </View>

      {/* Stats bar */}
      <View style={[styles.statsBar, { backgroundColor: colors.card, borderBottomColor: colors.border }]}>
        <View style={styles.statItem}>
          <Text style={[styles.statNum, { color: "#10B981" }]}>{presentCount}</Text>
          <Text style={[styles.statLabel, { color: colors.mutedForeground }]}>Present</Text>
        </View>
        <View style={[styles.statDivider, { backgroundColor: colors.border }]} />
        <View style={styles.statItem}>
          <Text style={[styles.statNum, { color: "#EF4444" }]}>{absentCount}</Text>
          <Text style={[styles.statLabel, { color: colors.mutedForeground }]}>Absent</Text>
        </View>
        <View style={[styles.statDivider, { backgroundColor: colors.border }]} />
        <View style={styles.statItem}>
          <Text style={[styles.statNum, { color: colors.foreground }]}>{students.length}</Text>
          <Text style={[styles.statLabel, { color: colors.mutedForeground }]}>Total</Text>
        </View>
        <View style={styles.bulkBtns}>
          <TouchableOpacity onPress={() => markAll(true)} style={[styles.bulkBtn, { backgroundColor: "#10B98120" }]} activeOpacity={0.8}>
            <Text style={{ color: "#10B981", fontSize: 11, fontFamily: "Inter_600SemiBold" }}>All Present</Text>
          </TouchableOpacity>
          <TouchableOpacity onPress={() => markAll(false)} style={[styles.bulkBtn, { backgroundColor: "#EF444420" }]} activeOpacity={0.8}>
            <Text style={{ color: "#EF4444", fontSize: 11, fontFamily: "Inter_600SemiBold" }}>All Absent</Text>
          </TouchableOpacity>
        </View>
      </View>

      {/* Search */}
      <View style={[styles.searchWrap, { borderBottomColor: colors.border }]}>
        <View style={[styles.searchBar, { backgroundColor: colors.card, borderColor: colors.border }]}>
          <Feather name="search" size={16} color={colors.mutedForeground} />
          <TextInput
            style={[styles.searchInput, { color: colors.foreground }]}
            value={search}
            onChangeText={setSearch}
            placeholder="Search student..."
            placeholderTextColor={colors.mutedForeground}
          />
        </View>
      </View>

      {/* Student List */}
      <FlatList
        data={filtered}
        keyExtractor={s => s.id}
        contentContainerStyle={[styles.list, { paddingBottom: 80 + bottomPad }]}
        renderItem={({ item }) => (
          <TouchableOpacity
            onPress={() => toggle(item.id)}
            style={[styles.studentRow, {
              backgroundColor: colors.card,
              borderColor: item.isPresent ? "#10B98130" : "#EF444430",
              borderLeftColor: item.isPresent ? "#10B981" : "#EF4444",
            }]}
            activeOpacity={0.8}
          >
            <View style={[styles.rollBadge, { backgroundColor: item.isPresent ? "#10B98120" : "#EF444420" }]}>
              <Text style={[styles.rollText, { color: item.isPresent ? "#10B981" : "#EF4444" }]}>{item.rollNo}</Text>
            </View>
            <View style={styles.studentInfo}>
              <Text style={[styles.studentName, { color: colors.foreground }]}>{item.name}</Text>
              <Text style={[styles.studentReg, { color: colors.mutedForeground }]}>{item.regNo}</Text>
            </View>
            <View style={[styles.statusToggle, {
              backgroundColor: item.isPresent ? "#10B981" : colors.muted,
            }]}>
              <Feather name={item.isPresent ? "check" : "x"} size={16} color={item.isPresent ? "#fff" : colors.mutedForeground} />
            </View>
          </TouchableOpacity>
        )}
        scrollEnabled={!!filtered.length}
      />

      {/* Submit Button */}
      <View style={[styles.footer, { backgroundColor: colors.background, borderTopColor: colors.border, paddingBottom: bottomPad }]}>
        <TouchableOpacity
          onPress={submit}
          style={[styles.submitBtn, { backgroundColor: submitted ? "#10B981" : colors.primary }]}
          activeOpacity={0.85}
          disabled={submitted}
        >
          <Feather name={submitted ? "check-circle" : "send"} size={18} color="#fff" />
          <Text style={styles.submitText}>{submitted ? "Submitted" : `Submit Attendance`}</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  flex: { flex: 1 },
  classSelector: { borderBottomWidth: 1 },
  classSelectorContent: { paddingHorizontal: 16, paddingVertical: 10, gap: 10 },
  classChip: { borderRadius: 12, borderWidth: 1, paddingHorizontal: 14, paddingVertical: 10, gap: 2 },
  chipText: { fontSize: 13, fontFamily: "Inter_600SemiBold" },
  chipSub: { fontSize: 11, fontFamily: "Inter_400Regular" },
  statsBar: { flexDirection: "row", alignItems: "center", padding: 12, borderBottomWidth: 1, gap: 12 },
  statItem: { alignItems: "center", flex: 1 },
  statNum: { fontSize: 20, fontFamily: "Inter_700Bold" },
  statLabel: { fontSize: 11, fontFamily: "Inter_500Medium" },
  statDivider: { width: 1, height: 30 },
  bulkBtns: { flexDirection: "column", gap: 4 },
  bulkBtn: { paddingHorizontal: 10, paddingVertical: 4, borderRadius: 6 },
  searchWrap: { padding: 12, borderBottomWidth: 1 },
  searchBar: {
    flexDirection: "row",
    alignItems: "center",
    gap: 10,
    borderRadius: 10,
    borderWidth: 1,
    paddingHorizontal: 12,
    paddingVertical: 8,
  },
  searchInput: { flex: 1, fontSize: 14, fontFamily: "Inter_400Regular" },
  list: { paddingHorizontal: 12, paddingTop: 8, gap: 8 },
  studentRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: 12,
    padding: 12,
    borderRadius: 10,
    borderWidth: 1,
    borderLeftWidth: 4,
  },
  rollBadge: { width: 36, height: 36, borderRadius: 8, alignItems: "center", justifyContent: "center" },
  rollText: { fontSize: 13, fontFamily: "Inter_700Bold" },
  studentInfo: { flex: 1 },
  studentName: { fontSize: 14, fontFamily: "Inter_600SemiBold" },
  studentReg: { fontSize: 12, fontFamily: "Inter_400Regular" },
  statusToggle: { width: 36, height: 36, borderRadius: 18, alignItems: "center", justifyContent: "center" },
  footer: { padding: 16, borderTopWidth: 1 },
  submitBtn: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: 8,
    padding: 16,
    borderRadius: 12,
  },
  submitText: { color: "#fff", fontSize: 16, fontFamily: "Inter_700Bold" },
});
