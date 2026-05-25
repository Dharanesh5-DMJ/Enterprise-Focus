import { useAuth, UserRole } from "@/context/AuthContext";
import { Feather } from "@expo/vector-icons";
import { router } from "expo-router";
import React, { useState } from "react";
import {
  ActivityIndicator,
  Alert,
  Dimensions,
  KeyboardAvoidingView,
  Platform,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";

const { width } = Dimensions.get("window");

const ROLES: { key: UserRole; label: string; icon: keyof typeof Feather.glyphMap; color: string; desc: string }[] = [
  { key: "student", label: "Student", icon: "book-open", color: "#3B82F6", desc: "Academic portal" },
  { key: "faculty", label: "Faculty", icon: "users", color: "#10B981", desc: "Teaching portal" },
  { key: "hod", label: "HOD", icon: "briefcase", color: "#F59E0B", desc: "Department head" },
  { key: "admin", label: "Admin", icon: "settings", color: "#8B5CF6", desc: "Administration" },
];

export default function LoginScreen() {
  const insets = useSafeAreaInsets();
  const { login } = useAuth();
  const [selectedRole, setSelectedRole] = useState<UserRole>("student");
  const [email, setEmail] = useState("demo@geetorus.edu");
  const [password, setPassword] = useState("password");
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleLogin = async () => {
    if (!email || !password) {
      Alert.alert("Error", "Please enter email and password");
      return;
    }
    setLoading(true);
    try {
      await login(selectedRole, { email, password });
      switch (selectedRole) {
        case "student": router.replace("/(student)/"); break;
        case "faculty": router.replace("/(faculty)/"); break;
        case "hod": router.replace("/(hod)/"); break;
        case "admin": router.replace("/(admin)/"); break;
      }
    } catch {
      Alert.alert("Login Failed", "Invalid credentials");
    } finally {
      setLoading(false);
    }
  };

  const selectedRoleData = ROLES.find(r => r.key === selectedRole)!;
  const topPad = Platform.OS === "web" ? 67 : insets.top;
  const bottomPad = Platform.OS === "web" ? 34 : insets.bottom;

  return (
    <KeyboardAvoidingView
      style={styles.flex}
      behavior={Platform.OS === "ios" ? "padding" : "height"}
    >
      <ScrollView
        style={styles.flex}
        contentContainerStyle={[styles.scroll, { paddingTop: topPad, paddingBottom: bottomPad + 20 }]}
        keyboardShouldPersistTaps="handled"
        showsVerticalScrollIndicator={false}
      >
        {/* Header */}
        <View style={styles.header}>
          <View style={[styles.logoWrap, { backgroundColor: selectedRoleData.color + "20" }]}>
            <Text style={[styles.logoText, { color: selectedRoleData.color }]}>G</Text>
          </View>
          <Text style={styles.appName}>Geetorus CampusOS</Text>
          <Text style={styles.tagline}>Enterprise College Management</Text>
        </View>

        {/* Role Selector */}
        <View style={styles.section}>
          <Text style={styles.sectionLabel}>Select Your Role</Text>
          <View style={styles.rolesGrid}>
            {ROLES.map(role => (
              <TouchableOpacity
                key={role.key}
                onPress={() => setSelectedRole(role.key)}
                style={[
                  styles.roleCard,
                  { borderColor: selectedRole === role.key ? role.color : "#2D3748" },
                  selectedRole === role.key && { backgroundColor: role.color + "15" },
                ]}
                activeOpacity={0.8}
              >
                <View style={[styles.roleIcon, { backgroundColor: role.color + "20" }]}>
                  <Feather name={role.icon} size={20} color={role.color} />
                </View>
                <Text style={[styles.roleLabel, { color: selectedRole === role.key ? role.color : "#9CA3AF" }]}>
                  {role.label}
                </Text>
                <Text style={styles.roleDesc}>{role.desc}</Text>
              </TouchableOpacity>
            ))}
          </View>
        </View>

        {/* Form */}
        <View style={styles.form}>
          <View style={styles.inputWrap}>
            <Feather name="mail" size={18} color="#6B7280" style={styles.inputIcon} />
            <TextInput
              style={styles.input}
              value={email}
              onChangeText={setEmail}
              placeholder="Email / Mobile"
              placeholderTextColor="#6B7280"
              keyboardType="email-address"
              autoCapitalize="none"
            />
          </View>
          <View style={styles.inputWrap}>
            <Feather name="lock" size={18} color="#6B7280" style={styles.inputIcon} />
            <TextInput
              style={[styles.input, { flex: 1 }]}
              value={password}
              onChangeText={setPassword}
              placeholder="Password"
              placeholderTextColor="#6B7280"
              secureTextEntry={!showPassword}
            />
            <TouchableOpacity onPress={() => setShowPassword(!showPassword)} style={styles.eyeBtn}>
              <Feather name={showPassword ? "eye-off" : "eye"} size={18} color="#6B7280" />
            </TouchableOpacity>
          </View>
          <TouchableOpacity style={styles.forgot}>
            <Text style={[styles.forgotText, { color: selectedRoleData.color }]}>Forgot Password?</Text>
          </TouchableOpacity>
          <TouchableOpacity
            style={[styles.loginBtn, { backgroundColor: selectedRoleData.color }]}
            onPress={handleLogin}
            activeOpacity={0.85}
            disabled={loading}
          >
            {loading
              ? <ActivityIndicator color="#fff" />
              : <Text style={styles.loginBtnText}>Sign In as {selectedRoleData.label}</Text>
            }
          </TouchableOpacity>
        </View>

        <Text style={styles.footer}>Geetorus College of Engineering · v1.0.0</Text>
      </ScrollView>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  flex: { flex: 1, backgroundColor: "#0A0F1C" },
  scroll: { paddingHorizontal: 20, gap: 24 },
  header: { alignItems: "center", paddingTop: 20, gap: 8 },
  logoWrap: {
    width: 80,
    height: 80,
    borderRadius: 24,
    alignItems: "center",
    justifyContent: "center",
    marginBottom: 8,
  },
  logoText: { fontSize: 40, fontFamily: "Inter_700Bold" },
  appName: { color: "#F9FAFB", fontSize: 24, fontFamily: "Inter_700Bold" },
  tagline: { color: "#9CA3AF", fontSize: 13, fontFamily: "Inter_400Regular" },
  section: { gap: 12 },
  sectionLabel: { color: "#9CA3AF", fontSize: 13, fontFamily: "Inter_500Medium" },
  rolesGrid: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: 10,
  },
  roleCard: {
    width: (width - 50) / 2,
    borderRadius: 12,
    borderWidth: 1.5,
    padding: 14,
    gap: 6,
    backgroundColor: "#111827",
  },
  roleIcon: {
    width: 40,
    height: 40,
    borderRadius: 10,
    alignItems: "center",
    justifyContent: "center",
  },
  roleLabel: { fontSize: 14, fontFamily: "Inter_700Bold" },
  roleDesc: { fontSize: 11, color: "#6B7280", fontFamily: "Inter_400Regular" },
  form: { gap: 14 },
  inputWrap: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#111827",
    borderRadius: 12,
    borderWidth: 1,
    borderColor: "#2D3748",
    paddingHorizontal: 14,
    height: 52,
  },
  inputIcon: { marginRight: 10 },
  input: { flex: 1, color: "#F9FAFB", fontSize: 15, fontFamily: "Inter_400Regular" },
  eyeBtn: { padding: 4 },
  forgot: { alignSelf: "flex-end" },
  forgotText: { fontSize: 13, fontFamily: "Inter_500Medium" },
  loginBtn: {
    height: 52,
    borderRadius: 12,
    alignItems: "center",
    justifyContent: "center",
  },
  loginBtnText: { color: "#fff", fontSize: 16, fontFamily: "Inter_700Bold" },
  footer: { color: "#4B5563", fontSize: 11, textAlign: "center", fontFamily: "Inter_400Regular" },
});
