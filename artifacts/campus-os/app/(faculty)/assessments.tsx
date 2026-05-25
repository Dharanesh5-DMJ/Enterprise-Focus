import { useColors } from "@/hooks/useColors";
import { ScreenHeader } from "@/components/ui/ScreenHeader";
import { STUDENT_LIST } from "@/data/mockData";
import { Feather } from "@expo/vector-icons";
import React, { useState } from "react";
import { Alert, Platform, ScrollView, StyleSheet, Text, TextInput, TouchableOpacity, View } from "react-native";

const SUBJECTS_FACULTY = ["DBMS (CS-A)", "DBMS (CS-B)", "DBMS (CS-C)"];
const EXAM_TYPES = ["CAT-1", "CAT-2", "Assignment", "Model Exam"];

export default function AssessmentsScreen() {
  const colors = useColors();
  const [selectedSubject, setSelectedSubject] = useState(SUBJECTS_FACULTY[0]);
  const [selectedExam, setSelectedExam] = useState(EXAM_TYPES[0]);
  const [marks, setMarks] = useState<Record<string, string>>({});
  const bottomPad = Platform.OS === "web" ? 34 : 0;

  const maxMarks = selectedExam === "Assignment" ? 10 : selectedExam === "Model Exam" ? 100 : 25;

  const saveMarks = () => {
    Alert.alert("Saved", "Marks saved successfully for " + selectedSubject);
  };

  return (
    <View style={[styles.flex, { backgroundColor: colors.background }]}>
      <ScreenHeader title="Assessment & Marks" showBack />
      <ScrollView contentContainerStyle={[styles.scroll, { paddingBottom: 90 + bottomPad }]} showsVerticalScrollIndicator={false}>

        {/* Subject Selector */}
        <View style={styles.selectorRow}>
          <Text style={[styles.label, { color: colors.foreground }]}>Subject</Text>
          <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={styles.chips}>
            {SUBJECTS_FACULTY.map(s => (
              <TouchableOpacity
                key={s}
                onPress={() => setSelectedSubject(s)}
                style={[styles.chip, {
                  backgroundColor: selectedSubject === s ? "#10B981" : colors.card,
                  borderColor: selectedSubject === s ? "#10B981" : colors.border,
                }]}
                activeOpacity={0.8}
              >
                <Text style={[styles.chipText, { color: selectedSubject === s ? "#fff" : colors.mutedForeground }]}>{s}</Text>
              </TouchableOpacity>
            ))}
          </ScrollView>
        </View>

        {/* Exam Type Selector */}
        <View style={styles.selectorRow}>
          <Text style={[styles.label, { color: colors.foreground }]}>Exam Type</Text>
          <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={styles.chips}>
            {EXAM_TYPES.map(e => (
              <TouchableOpacity
                key={e}
                onPress={() => setSelectedExam(e)}
                style={[styles.chip, {
                  backgroundColor: selectedExam === e ? "#3B82F6" : colors.card,
                  borderColor: selectedExam === e ? "#3B82F6" : colors.border,
                }]}
                activeOpacity={0.8}
              >
                <Text style={[styles.chipText, { color: selectedExam === e ? "#fff" : colors.mutedForeground }]}>{e}</Text>
              </TouchableOpacity>
            ))}
          </ScrollView>
        </View>

        <View style={[styles.infoRow, { backgroundColor: colors.card, borderColor: colors.border }]}>
          <Feather name="info" size={14} color={colors.mutedForeground} />
          <Text style={[styles.infoText, { color: colors.mutedForeground }]}>
            Max Marks: {maxMarks} · {selectedSubject}
          </Text>
        </View>

        {/* Student marks list */}
        {STUDENT_LIST.slice(0, 10).map(student => (
          <View key={student.id} style={[styles.studentRow, { backgroundColor: colors.card, borderColor: colors.border }]}>
            <View style={[styles.rollBadge, { backgroundColor: colors.muted }]}>
              <Text style={[styles.rollText, { color: colors.mutedForeground }]}>{student.rollNo}</Text>
            </View>
            <View style={styles.studentInfo}>
              <Text style={[styles.studentName, { color: colors.foreground }]}>{student.name}</Text>
              <Text style={[styles.studentReg, { color: colors.mutedForeground }]}>{student.regNo}</Text>
            </View>
            <View style={[styles.marksInput, { borderColor: colors.border, backgroundColor: colors.background }]}>
              <TextInput
                style={[styles.marksField, { color: colors.foreground }]}
                value={marks[student.id] ?? ""}
                onChangeText={v => {
                  const num = parseInt(v);
                  if (v === "" || (!isNaN(num) && num <= maxMarks)) {
                    setMarks(prev => ({ ...prev, [student.id]: v }));
                  }
                }}
                placeholder={`/${maxMarks}`}
                placeholderTextColor={colors.mutedForeground}
                keyboardType="number-pad"
                maxLength={3}
              />
            </View>
          </View>
        ))}

        <TouchableOpacity onPress={saveMarks} style={[styles.saveBtn, { backgroundColor: "#10B981" }]} activeOpacity={0.85}>
          <Feather name="save" size={16} color="#fff" />
          <Text style={styles.saveBtnText}>Save Marks</Text>
        </TouchableOpacity>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  flex: { flex: 1 },
  scroll: { padding: 16, gap: 14 },
  selectorRow: { gap: 8 },
  label: { fontSize: 13, fontFamily: "Inter_600SemiBold" },
  chips: { gap: 8 },
  chip: { paddingHorizontal: 14, paddingVertical: 8, borderRadius: 20, borderWidth: 1 },
  chipText: { fontSize: 13, fontFamily: "Inter_500Medium" },
  infoRow: { flexDirection: "row", alignItems: "center", gap: 8, padding: 12, borderRadius: 10, borderWidth: 1 },
  infoText: { fontSize: 13, fontFamily: "Inter_400Regular" },
  studentRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: 12,
    padding: 12,
    borderRadius: 10,
    borderWidth: 1,
  },
  rollBadge: { width: 34, height: 34, borderRadius: 8, alignItems: "center", justifyContent: "center" },
  rollText: { fontSize: 12, fontFamily: "Inter_700Bold" },
  studentInfo: { flex: 1 },
  studentName: { fontSize: 14, fontFamily: "Inter_600SemiBold" },
  studentReg: { fontSize: 12, fontFamily: "Inter_400Regular" },
  marksInput: { borderRadius: 8, borderWidth: 1, paddingHorizontal: 10, paddingVertical: 6 },
  marksField: { fontSize: 15, fontFamily: "Inter_700Bold", width: 48, textAlign: "center" },
  saveBtn: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: 8,
    padding: 16,
    borderRadius: 12,
  },
  saveBtnText: { color: "#fff", fontSize: 15, fontFamily: "Inter_700Bold" },
});
