import { useColors } from "@/hooks/useColors";
import { ScreenHeader } from "@/components/ui/ScreenHeader";
import { STUDY_MATERIALS } from "@/data/mockData";
import { Feather } from "@expo/vector-icons";
import React, { useState } from "react";
import { Alert, Platform, ScrollView, StyleSheet, Text, TextInput, TouchableOpacity, View } from "react-native";

const FILE_ICONS: Record<string, { icon: keyof typeof Feather.glyphMap; color: string }> = {
  PDF: { icon: "file-text", color: "#EF4444" },
  PPT: { icon: "monitor", color: "#F59E0B" },
  VIDEO: { icon: "video", color: "#8B5CF6" },
  DEFAULT: { icon: "file", color: "#6B7280" },
};

export default function ResourcesScreen() {
  const colors = useColors();
  const [search, setSearch] = useState("");
  const bottomPad = Platform.OS === "web" ? 34 : 0;

  const filtered = STUDY_MATERIALS.filter(m =>
    m.title.toLowerCase().includes(search.toLowerCase()) ||
    m.subject.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <View style={[styles.flex, { backgroundColor: colors.background }]}>
      <ScreenHeader title="Study Materials" showBack />
      <View style={[styles.searchWrap, { backgroundColor: colors.card, borderColor: colors.border }]}>
        <Feather name="search" size={16} color={colors.mutedForeground} />
        <TextInput
          style={[styles.searchInput, { color: colors.foreground }]}
          value={search}
          onChangeText={setSearch}
          placeholder="Search materials..."
          placeholderTextColor={colors.mutedForeground}
        />
        {search.length > 0 && (
          <TouchableOpacity onPress={() => setSearch("")}>
            <Feather name="x" size={16} color={colors.mutedForeground} />
          </TouchableOpacity>
        )}
      </View>
      <ScrollView contentContainerStyle={[styles.scroll, { paddingBottom: 90 + bottomPad }]} showsVerticalScrollIndicator={false}>
        {filtered.map(m => {
          const fileInfo = FILE_ICONS[m.type] ?? FILE_ICONS.DEFAULT;
          return (
            <TouchableOpacity
              key={m.id}
              style={[styles.card, { backgroundColor: colors.card, borderColor: colors.border }]}
              onPress={() => Alert.alert("Download", `Downloading: ${m.title}`)}
              activeOpacity={0.8}
            >
              <View style={[styles.fileIcon, { backgroundColor: fileInfo.color + "20" }]}>
                <Feather name={fileInfo.icon} size={22} color={fileInfo.color} />
              </View>
              <View style={styles.fileInfo}>
                <Text style={[styles.fileTitle, { color: colors.foreground }]}>{m.title}</Text>
                <Text style={[styles.fileMeta, { color: colors.mutedForeground }]}>{m.subject} · {m.uploadedBy}</Text>
                <View style={styles.fileFooter}>
                  <View style={[styles.typeBadge, { backgroundColor: fileInfo.color + "20" }]}>
                    <Text style={[styles.typeText, { color: fileInfo.color }]}>{m.type}</Text>
                  </View>
                  <Text style={[styles.fileDate, { color: colors.mutedForeground }]}>{m.size} · {m.uploaded}</Text>
                </View>
              </View>
              <Feather name="download" size={18} color={colors.mutedForeground} />
            </TouchableOpacity>
          );
        })}
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  flex: { flex: 1 },
  searchWrap: {
    flexDirection: "row",
    alignItems: "center",
    gap: 10,
    margin: 16,
    borderRadius: 12,
    borderWidth: 1,
    paddingHorizontal: 14,
    paddingVertical: 10,
  },
  searchInput: { flex: 1, fontSize: 14, fontFamily: "Inter_400Regular" },
  scroll: { paddingHorizontal: 16, paddingBottom: 0, gap: 10 },
  card: { flexDirection: "row", alignItems: "center", gap: 12, padding: 14, borderRadius: 12, borderWidth: 1 },
  fileIcon: { width: 48, height: 48, borderRadius: 12, alignItems: "center", justifyContent: "center" },
  fileInfo: { flex: 1, gap: 4 },
  fileTitle: { fontSize: 14, fontFamily: "Inter_600SemiBold" },
  fileMeta: { fontSize: 12, fontFamily: "Inter_400Regular" },
  fileFooter: { flexDirection: "row", alignItems: "center", gap: 8 },
  typeBadge: { paddingHorizontal: 8, paddingVertical: 2, borderRadius: 6 },
  typeText: { fontSize: 10, fontFamily: "Inter_600SemiBold" },
  fileDate: { fontSize: 11, fontFamily: "Inter_400Regular" },
});
