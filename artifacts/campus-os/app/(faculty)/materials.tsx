import { useColors } from "@/hooks/useColors";
import { ScreenHeader } from "@/components/ui/ScreenHeader";
import { STUDY_MATERIALS } from "@/data/mockData";
import { Feather } from "@expo/vector-icons";
import React, { useState } from "react";
import { Alert, Platform, ScrollView, StyleSheet, Text, TextInput, TouchableOpacity, View } from "react-native";

export default function MaterialsScreen() {
  const colors = useColors();
  const [title, setTitle] = useState("");
  const [subject, setSubject] = useState("DBMS");
  const [type, setType] = useState("PDF");
  const bottomPad = Platform.OS === "web" ? 34 : 0;
  const TYPES = ["PDF", "PPT", "Video", "Assignment", "Question Paper"];
  const SUBJECTS = ["DBMS", "CN", "OS", "SE", "Web Tech"];

  const upload = () => {
    if (!title) { Alert.alert("Error", "Please enter a title"); return; }
    Alert.alert("Uploaded", `${title} uploaded for ${subject} students`);
    setTitle("");
  };

  return (
    <View style={[styles.flex, { backgroundColor: colors.background }]}>
      <ScreenHeader title="Upload Materials" showBack />
      <ScrollView contentContainerStyle={[styles.scroll, { paddingBottom: 90 + bottomPad }]} showsVerticalScrollIndicator={false}>

        {/* Upload Form */}
        <View style={[styles.formCard, { backgroundColor: colors.card, borderColor: colors.border }]}>
          <Text style={[styles.formTitle, { color: colors.foreground }]}>Upload New Material</Text>

          <TextInput
            style={[styles.input, { backgroundColor: colors.background, borderColor: colors.border, color: colors.foreground }]}
            value={title}
            onChangeText={setTitle}
            placeholder="Title (e.g. Unit 1 Notes - ER Model)"
            placeholderTextColor={colors.mutedForeground}
          />

          <Text style={[styles.label, { color: colors.foreground }]}>Subject</Text>
          <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={styles.chips}>
            {SUBJECTS.map(s => (
              <TouchableOpacity key={s} onPress={() => setSubject(s)} style={[styles.chip, {
                backgroundColor: subject === s ? colors.primary : colors.background,
                borderColor: subject === s ? colors.primary : colors.border,
              }]} activeOpacity={0.8}>
                <Text style={[styles.chipText, { color: subject === s ? "#fff" : colors.mutedForeground }]}>{s}</Text>
              </TouchableOpacity>
            ))}
          </ScrollView>

          <Text style={[styles.label, { color: colors.foreground }]}>Type</Text>
          <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={styles.chips}>
            {TYPES.map(t => (
              <TouchableOpacity key={t} onPress={() => setType(t)} style={[styles.chip, {
                backgroundColor: type === t ? "#F59E0B" : colors.background,
                borderColor: type === t ? "#F59E0B" : colors.border,
              }]} activeOpacity={0.8}>
                <Text style={[styles.chipText, { color: type === t ? "#fff" : colors.mutedForeground }]}>{t}</Text>
              </TouchableOpacity>
            ))}
          </ScrollView>

          <TouchableOpacity
            onPress={() => Alert.alert("Pick File", "File picker would open here")}
            style={[styles.pickBtn, { borderColor: colors.border, backgroundColor: colors.background }]}
            activeOpacity={0.8}
          >
            <Feather name="upload-cloud" size={24} color={colors.mutedForeground} />
            <Text style={[styles.pickText, { color: colors.mutedForeground }]}>Tap to select file</Text>
            <Text style={[styles.pickSub, { color: colors.mutedForeground }]}>PDF, PPT, Video, Images supported</Text>
          </TouchableOpacity>

          <TouchableOpacity onPress={upload} style={[styles.uploadBtn, { backgroundColor: "#F59E0B" }]} activeOpacity={0.85}>
            <Feather name="upload" size={16} color="#fff" />
            <Text style={styles.uploadBtnText}>Upload Material</Text>
          </TouchableOpacity>
        </View>

        {/* Uploaded Materials */}
        <Text style={[styles.sectionTitle, { color: colors.foreground }]}>Recently Uploaded</Text>
        {STUDY_MATERIALS.map(m => (
          <View key={m.id} style={[styles.materialRow, { backgroundColor: colors.card, borderColor: colors.border }]}>
            <View style={[styles.fileIcon, { backgroundColor: "#F59E0B20" }]}>
              <Feather name="file-text" size={18} color="#F59E0B" />
            </View>
            <View style={styles.fileInfo}>
              <Text style={[styles.fileTitle, { color: colors.foreground }]}>{m.title}</Text>
              <Text style={[styles.fileMeta, { color: colors.mutedForeground }]}>{m.subject} · {m.size} · {m.uploaded}</Text>
            </View>
            <TouchableOpacity onPress={() => Alert.alert("Delete", "Delete this material?")} style={styles.deleteBtn} activeOpacity={0.7}>
              <Feather name="trash-2" size={16} color="#EF4444" />
            </TouchableOpacity>
          </View>
        ))}
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  flex: { flex: 1 },
  scroll: { padding: 16, gap: 16 },
  formCard: { borderRadius: 12, padding: 16, borderWidth: 1, gap: 12 },
  formTitle: { fontSize: 15, fontFamily: "Inter_700Bold" },
  label: { fontSize: 13, fontFamily: "Inter_600SemiBold" },
  input: { borderRadius: 10, borderWidth: 1, paddingHorizontal: 14, paddingVertical: 12, fontSize: 14, fontFamily: "Inter_400Regular" },
  chips: { gap: 8 },
  chip: { paddingHorizontal: 14, paddingVertical: 8, borderRadius: 20, borderWidth: 1 },
  chipText: { fontSize: 13, fontFamily: "Inter_500Medium" },
  pickBtn: { borderRadius: 12, borderWidth: 1.5, borderStyle: "dashed", padding: 24, alignItems: "center", gap: 6 },
  pickText: { fontSize: 14, fontFamily: "Inter_500Medium" },
  pickSub: { fontSize: 12, fontFamily: "Inter_400Regular" },
  uploadBtn: { flexDirection: "row", alignItems: "center", justifyContent: "center", gap: 8, padding: 14, borderRadius: 12 },
  uploadBtnText: { color: "#fff", fontSize: 15, fontFamily: "Inter_700Bold" },
  sectionTitle: { fontSize: 16, fontFamily: "Inter_700Bold" },
  materialRow: { flexDirection: "row", alignItems: "center", gap: 12, padding: 12, borderRadius: 10, borderWidth: 1 },
  fileIcon: { width: 40, height: 40, borderRadius: 10, alignItems: "center", justifyContent: "center" },
  fileInfo: { flex: 1 },
  fileTitle: { fontSize: 13, fontFamily: "Inter_600SemiBold" },
  fileMeta: { fontSize: 12, fontFamily: "Inter_400Regular" },
  deleteBtn: { padding: 8 },
});
