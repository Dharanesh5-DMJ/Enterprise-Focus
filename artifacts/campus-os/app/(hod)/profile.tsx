import { useAuth } from "@/context/AuthContext";
import { useColors } from "@/hooks/useColors";
import { useTheme } from "@/context/ThemeContext";
import { ScreenHeader } from "@/components/ui/ScreenHeader";
import { InfoRow } from "@/components/ui/InfoRow";
import { Feather } from "@expo/vector-icons";
import { router } from "expo-router";
import React from "react";
import { Alert, Platform, ScrollView, StyleSheet, Switch, Text, TouchableOpacity, View } from "react-native";

export default function HodProfile() {
  const { user, logout } = useAuth();
  const { isDark, setMode } = useTheme();
  const colors = useColors();
  const bottomPad = Platform.OS === "web" ? 34 : 0;
  const handleLogout = () => {
    Alert.alert("Logout", "Sure?", [
      { text: "Cancel", style: "cancel" },
      { text: "Logout", style: "destructive", onPress: async () => { await logout(); router.replace("/(auth)/login"); } },
    ]);
  };
  return (
    <View style={[styles.flex, { backgroundColor: colors.background }]}>
      <ScreenHeader title="HOD Profile" />
      <ScrollView contentContainerStyle={[styles.scroll, { paddingBottom: 90 + bottomPad }]} showsVerticalScrollIndicator={false}>
        <View style={[styles.avatarCard, { backgroundColor: "#F59E0B" }]}>
          <View style={[styles.avatar, { backgroundColor: "rgba(255,255,255,0.25)" }]}>
            <Text style={styles.avatarText}>{user?.name?.[0]}</Text>
          </View>
          <Text style={styles.userName}>{user?.name}</Text>
          <Text style={styles.userRole}>Head of Department</Text>
          <Text style={styles.dept}>{user?.department}</Text>
        </View>
        <View style={[styles.section, { backgroundColor: colors.card, borderColor: colors.border }]}>
          <Text style={[styles.sectionTitle, { color: colors.foreground }]}>Information</Text>
          <InfoRow icon="briefcase" label="Employee ID" value={user?.employeeId ?? ""} />
          <InfoRow icon="mail" label="Email" value={user?.email ?? ""} />
          <InfoRow icon="phone" label="Mobile" value={user?.phone ?? ""} />
        </View>
        <View style={[styles.section, { backgroundColor: colors.card, borderColor: colors.border }]}>
          <Text style={[styles.sectionTitle, { color: colors.foreground }]}>Settings</Text>
          <View style={[styles.settingRow, { borderBottomColor: colors.border }]}>
            <Feather name="moon" size={16} color={colors.mutedForeground} />
            <Text style={[styles.settingLabel, { color: colors.foreground }]}>Dark Mode</Text>
            <Switch value={isDark} onValueChange={v => setMode(v ? "dark" : "light")} trackColor={{ false: colors.border, true: "#F59E0B" }} thumbColor="#fff" />
          </View>
        </View>
        <TouchableOpacity style={[styles.logoutBtn, { borderColor: colors.destructive }]} onPress={handleLogout} activeOpacity={0.8}>
          <Feather name="log-out" size={16} color={colors.destructive} />
          <Text style={[styles.logoutText, { color: colors.destructive }]}>Logout</Text>
        </TouchableOpacity>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  flex: { flex: 1 },
  scroll: { padding: 16, gap: 16 },
  avatarCard: { borderRadius: 16, padding: 24, alignItems: "center", gap: 4 },
  avatar: { width: 72, height: 72, borderRadius: 36, alignItems: "center", justifyContent: "center", marginBottom: 4 },
  avatarText: { color: "#fff", fontSize: 32, fontFamily: "Inter_700Bold" },
  userName: { color: "#fff", fontSize: 20, fontFamily: "Inter_700Bold" },
  userRole: { color: "rgba(255,255,255,0.7)", fontSize: 13, fontFamily: "Inter_400Regular" },
  dept: { color: "rgba(255,255,255,0.6)", fontSize: 12, fontFamily: "Inter_400Regular" },
  section: { borderRadius: 12, borderWidth: 1, padding: 16 },
  sectionTitle: { fontSize: 14, fontFamily: "Inter_700Bold", marginBottom: 8 },
  settingRow: { flexDirection: "row", alignItems: "center", gap: 12, paddingVertical: 14, borderBottomWidth: StyleSheet.hairlineWidth },
  settingLabel: { flex: 1, fontSize: 14, fontFamily: "Inter_400Regular" },
  logoutBtn: { flexDirection: "row", alignItems: "center", justifyContent: "center", gap: 8, padding: 16, borderRadius: 12, borderWidth: 1.5 },
  logoutText: { fontSize: 15, fontFamily: "Inter_600SemiBold" },
});
