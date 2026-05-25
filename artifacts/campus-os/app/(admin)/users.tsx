import { useColors } from "@/hooks/useColors";
import { ScreenHeader } from "@/components/ui/ScreenHeader";
import { FACULTY_LIST } from "@/data/mockData";
import { Feather } from "@expo/vector-icons";
import React, { useState } from "react";
import { Alert, Platform, ScrollView, StyleSheet, Text, TextInput, TouchableOpacity, View } from "react-native";

const ROLES = ["All", "Student", "Faculty", "HOD", "Admin"];

export default function UsersScreen() {
  const colors = useColors();
  const [roleFilter, setRoleFilter] = useState("All");
  const [search, setSearch] = useState("");
  const bottomPad = Platform.OS === "web" ? 34 : 0;

  return (
    <View style={[styles.flex, { backgroundColor: colors.background }]}>
      <ScreenHeader title="User Management" rightIcon="plus" onRightPress={() => Alert.alert("Add User", "User creation form")} />

      <View style={[styles.searchWrap, { borderBottomColor: colors.border }]}>
        <View style={[styles.searchBar, { backgroundColor: colors.card, borderColor: colors.border }]}>
          <Feather name="search" size={16} color={colors.mutedForeground} />
          <TextInput
            style={[styles.searchInput, { color: colors.foreground }]}
            value={search}
            onChangeText={setSearch}
            placeholder="Search users..."
            placeholderTextColor={colors.mutedForeground}
          />
        </View>
      </View>

      <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={styles.filters}>
        {ROLES.map(r => (
          <TouchableOpacity key={r} onPress={() => setRoleFilter(r)} style={[styles.filterChip, {
            backgroundColor: roleFilter === r ? "#8B5CF6" : colors.card,
            borderColor: roleFilter === r ? "#8B5CF6" : colors.border,
          }]} activeOpacity={0.8}>
            <Text style={[styles.filterText, { color: roleFilter === r ? "#fff" : colors.mutedForeground }]}>{r}</Text>
          </TouchableOpacity>
        ))}
      </ScrollView>

      <ScrollView contentContainerStyle={[styles.scroll, { paddingBottom: 90 + bottomPad }]} showsVerticalScrollIndicator={false}>

        {/* Summary Counts */}
        <View style={styles.countsRow}>
          {[{ label: "Students", count: 1240, color: "#3B82F6" }, { label: "Faculty", count: 48, color: "#10B981" }, { label: "HODs", count: 8, color: "#F59E0B" }].map(c => (
            <View key={c.label} style={[styles.countCard, { backgroundColor: colors.card, borderColor: colors.border }]}>
              <Text style={[styles.countNum, { color: c.color }]}>{c.count}</Text>
              <Text style={[styles.countLabel, { color: colors.mutedForeground }]}>{c.label}</Text>
            </View>
          ))}
        </View>

        {/* Faculty List */}
        <Text style={[styles.sectionTitle, { color: colors.foreground }]}>Faculty</Text>
        {FACULTY_LIST.map(f => (
          <View key={f.id} style={[styles.userCard, { backgroundColor: colors.card, borderColor: colors.border }]}>
            <View style={[styles.userAvatar, { backgroundColor: "#10B98120" }]}>
              <Text style={[styles.userAvatarText, { color: "#10B981" }]}>{f.name.split(" ").slice(-1)[0][0]}</Text>
            </View>
            <View style={styles.userInfo}>
              <Text style={[styles.userName, { color: colors.foreground }]}>{f.name}</Text>
              <Text style={[styles.userMeta, { color: colors.mutedForeground }]}>{f.emp} · {f.subjects.join(", ")}</Text>
            </View>
            <View style={styles.userActions}>
              <TouchableOpacity onPress={() => Alert.alert("Edit", f.name)} style={styles.actionIcon} activeOpacity={0.7}>
                <Feather name="edit-2" size={15} color={colors.mutedForeground} />
              </TouchableOpacity>
              <TouchableOpacity onPress={() => Alert.alert("Delete", `Delete ${f.name}?`)} style={styles.actionIcon} activeOpacity={0.7}>
                <Feather name="trash-2" size={15} color="#EF4444" />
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
  searchWrap: { padding: 12, borderBottomWidth: 1 },
  searchBar: { flexDirection: "row", alignItems: "center", gap: 10, borderRadius: 10, borderWidth: 1, paddingHorizontal: 12, paddingVertical: 8 },
  searchInput: { flex: 1, fontSize: 14, fontFamily: "Inter_400Regular" },
  filters: { paddingHorizontal: 16, paddingVertical: 10, gap: 8 },
  filterChip: { paddingHorizontal: 16, paddingVertical: 8, borderRadius: 20, borderWidth: 1 },
  filterText: { fontSize: 13, fontFamily: "Inter_500Medium" },
  scroll: { padding: 16, gap: 10 },
  countsRow: { flexDirection: "row", gap: 10 },
  countCard: { flex: 1, borderRadius: 12, padding: 14, alignItems: "center", borderWidth: 1, gap: 4 },
  countNum: { fontSize: 22, fontFamily: "Inter_700Bold" },
  countLabel: { fontSize: 12, fontFamily: "Inter_500Medium" },
  sectionTitle: { fontSize: 15, fontFamily: "Inter_700Bold" },
  userCard: { flexDirection: "row", alignItems: "center", gap: 12, padding: 12, borderRadius: 10, borderWidth: 1 },
  userAvatar: { width: 44, height: 44, borderRadius: 12, alignItems: "center", justifyContent: "center" },
  userAvatarText: { fontSize: 16, fontFamily: "Inter_700Bold" },
  userInfo: { flex: 1 },
  userName: { fontSize: 14, fontFamily: "Inter_600SemiBold" },
  userMeta: { fontSize: 12, fontFamily: "Inter_400Regular" },
  userActions: { flexDirection: "row", gap: 8 },
  actionIcon: { padding: 6 },
});
