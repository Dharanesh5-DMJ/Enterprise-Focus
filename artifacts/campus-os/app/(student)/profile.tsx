import { useAuth } from "@/context/AuthContext";
import { useColors } from "@/hooks/useColors";
import { useTheme } from "@/context/ThemeContext";
import { ScreenHeader } from "@/components/ui/ScreenHeader";
import { InfoRow } from "@/components/ui/InfoRow";
import { Feather } from "@expo/vector-icons";
import { router } from "expo-router";
import React from "react";
import { Alert, Platform, ScrollView, StyleSheet, Switch, Text, TouchableOpacity, View } from "react-native";

export default function StudentProfile() {
  const { user, logout } = useAuth();
  const { isDark, setMode, mode } = useTheme();
  const colors = useColors();
  const bottomPad = Platform.OS === "web" ? 34 : 0;

  const handleLogout = () => {
    Alert.alert("Logout", "Are you sure you want to logout?", [
      { text: "Cancel", style: "cancel" },
      { text: "Logout", style: "destructive", onPress: async () => { await logout(); router.replace("/(auth)/login"); } },
    ]);
  };

  return (
    <View style={[styles.flex, { backgroundColor: colors.background }]}>
      <ScreenHeader title="Profile" />
      <ScrollView contentContainerStyle={[styles.scroll, { paddingBottom: 90 + bottomPad }]} showsVerticalScrollIndicator={false}>

        {/* Avatar card */}
        <View style={[styles.avatarCard, { backgroundColor: "#1B3A8C" }]}>
          <View style={[styles.avatar, { backgroundColor: "#3B82F6" }]}>
            <Text style={styles.avatarText}>{user?.name?.[0] ?? "S"}</Text>
          </View>
          <Text style={styles.userName}>{user?.name}</Text>
          <Text style={styles.userRole}>Student · Semester {user?.semester}</Text>
          <View style={[styles.regBadge, { backgroundColor: "rgba(255,255,255,0.2)" }]}>
            <Text style={styles.regText}>{user?.registerNumber}</Text>
          </View>
        </View>

        {/* Academic Info */}
        <View style={[styles.section, { backgroundColor: colors.card, borderColor: colors.border }]}>
          <Text style={[styles.sectionTitle, { color: colors.foreground }]}>Academic Information</Text>
          <InfoRow icon="book" label="Course" value={user?.course ?? ""} />
          <InfoRow icon="layers" label="Department" value={user?.department ?? ""} />
          <InfoRow icon="hash" label="Section" value={user?.section ?? ""} />
          <InfoRow icon="calendar" label="Batch" value={user?.batch ?? ""} />
        </View>

        {/* Contact Info */}
        <View style={[styles.section, { backgroundColor: colors.card, borderColor: colors.border }]}>
          <Text style={[styles.sectionTitle, { color: colors.foreground }]}>Contact Information</Text>
          <InfoRow icon="mail" label="Email" value={user?.email ?? ""} />
          <InfoRow icon="phone" label="Mobile" value={user?.phone ?? ""} />
        </View>

        {/* Settings */}
        <View style={[styles.section, { backgroundColor: colors.card, borderColor: colors.border }]}>
          <Text style={[styles.sectionTitle, { color: colors.foreground }]}>Settings</Text>
          <View style={[styles.settingRow, { borderBottomColor: colors.border }]}>
            <Feather name="moon" size={16} color={colors.mutedForeground} />
            <Text style={[styles.settingLabel, { color: colors.foreground }]}>Dark Mode</Text>
            <Switch
              value={isDark}
              onValueChange={v => setMode(v ? "dark" : "light")}
              trackColor={{ false: colors.border, true: "#3B82F6" }}
              thumbColor="#fff"
            />
          </View>
          <TouchableOpacity style={[styles.settingRow, { borderBottomColor: colors.border }]} activeOpacity={0.7}>
            <Feather name="bell" size={16} color={colors.mutedForeground} />
            <Text style={[styles.settingLabel, { color: colors.foreground }]}>Notifications</Text>
            <Feather name="chevron-right" size={16} color={colors.mutedForeground} />
          </TouchableOpacity>
          <TouchableOpacity style={[styles.settingRow, { borderBottomColor: "transparent" }]} activeOpacity={0.7}>
            <Feather name="help-circle" size={16} color={colors.mutedForeground} />
            <Text style={[styles.settingLabel, { color: colors.foreground }]}>Help & Support</Text>
            <Feather name="chevron-right" size={16} color={colors.mutedForeground} />
          </TouchableOpacity>
        </View>

        <TouchableOpacity style={[styles.logoutBtn, { borderColor: colors.destructive }]} onPress={handleLogout} activeOpacity={0.8}>
          <Feather name="log-out" size={16} color={colors.destructive} />
          <Text style={[styles.logoutText, { color: colors.destructive }]}>Logout</Text>
        </TouchableOpacity>

        <Text style={[styles.version, { color: colors.mutedForeground }]}>Geetorus CampusOS v1.0.0</Text>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  flex: { flex: 1 },
  scroll: { padding: 16, gap: 16 },
  avatarCard: { borderRadius: 16, padding: 24, alignItems: "center", gap: 6 },
  avatar: { width: 72, height: 72, borderRadius: 36, alignItems: "center", justifyContent: "center", marginBottom: 4 },
  avatarText: { color: "#fff", fontSize: 32, fontFamily: "Inter_700Bold" },
  userName: { color: "#fff", fontSize: 20, fontFamily: "Inter_700Bold" },
  userRole: { color: "rgba(255,255,255,0.7)", fontSize: 13, fontFamily: "Inter_400Regular" },
  regBadge: { paddingHorizontal: 16, paddingVertical: 6, borderRadius: 20, marginTop: 4 },
  regText: { color: "#fff", fontSize: 13, fontFamily: "Inter_600SemiBold" },
  section: { borderRadius: 12, borderWidth: 1, padding: 16, gap: 0 },
  sectionTitle: { fontSize: 14, fontFamily: "Inter_700Bold", marginBottom: 8 },
  settingRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: 12,
    paddingVertical: 14,
    borderBottomWidth: StyleSheet.hairlineWidth,
  },
  settingLabel: { flex: 1, fontSize: 14, fontFamily: "Inter_400Regular" },
  logoutBtn: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: 8,
    padding: 16,
    borderRadius: 12,
    borderWidth: 1.5,
  },
  logoutText: { fontSize: 15, fontFamily: "Inter_600SemiBold" },
  version: { textAlign: "center", fontSize: 11, fontFamily: "Inter_400Regular" },
});
