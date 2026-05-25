import { useColors } from "@/hooks/useColors";
import { ScreenHeader } from "@/components/ui/ScreenHeader";
import { Feather } from "@expo/vector-icons";
import React, { useState } from "react";
import { Alert, Platform, ScrollView, StyleSheet, Text, TextInput, TouchableOpacity, View } from "react-native";

const REASONS = ["External Exam Duty", "University Inspection", "Board Meeting", "Training Program", "Conference", "Other"];

interface HallDuty {
  id: string;
  college: string;
  city: string;
  reason: string;
  from: string;
  to: string;
  status: "pending" | "approved" | "rejected";
}

export default function HallDutyScreen() {
  const colors = useColors();
  const [tab, setTab] = useState<"history" | "new">("history");
  const [college, setCollege] = useState("");
  const [city, setCity] = useState("");
  const [reason, setReason] = useState(REASONS[0]);
  const [description, setDescription] = useState("");
  const [duties, setDuties] = useState<HallDuty[]>([
    { id: "hd1", college: "Anna University", city: "Chennai", reason: "External Exam Duty", from: "May 20", to: "May 21", status: "approved" },
    { id: "hd2", college: "VIT University", city: "Vellore", reason: "Conference", from: "Jun 10", to: "Jun 11", status: "pending" },
  ]);
  const bottomPad = Platform.OS === "web" ? 34 : 0;

  const statusInfo = (s: string) => ({
    pending: { color: "#F59E0B", label: "Pending" },
    approved: { color: "#10B981", label: "Approved" },
    rejected: { color: "#EF4444", label: "Rejected" },
  }[s] ?? { color: "#6B7280", label: s });

  const submit = () => {
    if (!college || !city) { Alert.alert("Error", "Please fill college name and city"); return; }
    const duty: HallDuty = {
      id: `hd${Date.now()}`,
      college,
      city,
      reason,
      from: "Jun 20",
      to: "Jun 21",
      status: "pending",
    };
    setDuties(prev => [duty, ...prev]);
    setCollege("");
    setCity("");
    setDescription("");
    setTab("history");
    Alert.alert("Submitted", "Hall duty request submitted for HOD approval");
  };

  return (
    <View style={[styles.flex, { backgroundColor: colors.background }]}>
      <ScreenHeader title="Hall Duty / On Duty" showBack />
      <View style={[styles.tabRow, { borderBottomColor: colors.border }]}>
        {(["history", "new"] as const).map(t => (
          <TouchableOpacity key={t} onPress={() => setTab(t)} style={[styles.tabBtn, tab === t && { borderBottomColor: colors.primary, borderBottomWidth: 2 }]}>
            <Text style={[styles.tabText, { color: tab === t ? colors.primary : colors.mutedForeground }]}>
              {t === "history" ? "My Requests" : "New Request"}
            </Text>
          </TouchableOpacity>
        ))}
      </View>
      <ScrollView contentContainerStyle={[styles.scroll, { paddingBottom: 90 + bottomPad }]} showsVerticalScrollIndicator={false}>
        {tab === "history" ? (
          duties.map(d => {
            const info = statusInfo(d.status);
            return (
              <View key={d.id} style={[styles.card, { backgroundColor: colors.card, borderColor: colors.border }]}>
                <View style={styles.cardHeader}>
                  <Feather name="map-pin" size={16} color={colors.mutedForeground} />
                  <Text style={[styles.college, { color: colors.foreground }]}>{d.college}</Text>
                  <View style={[styles.statusBadge, { backgroundColor: info.color + "20" }]}>
                    <Text style={[styles.statusText, { color: info.color }]}>{info.label}</Text>
                  </View>
                </View>
                <Text style={[styles.city, { color: colors.mutedForeground }]}>{d.city} · {d.reason}</Text>
                <Text style={[styles.dates, { color: colors.mutedForeground }]}>{d.from} → {d.to}</Text>
              </View>
            );
          })
        ) : (
          <View style={styles.form}>
            <View>
              <Text style={[styles.formLabel, { color: colors.foreground }]}>College Name</Text>
              <TextInput
                style={[styles.input, { backgroundColor: colors.card, borderColor: colors.border, color: colors.foreground }]}
                value={college}
                onChangeText={setCollege}
                placeholder="Enter college name"
                placeholderTextColor={colors.mutedForeground}
              />
            </View>
            <View>
              <Text style={[styles.formLabel, { color: colors.foreground }]}>City</Text>
              <TextInput
                style={[styles.input, { backgroundColor: colors.card, borderColor: colors.border, color: colors.foreground }]}
                value={city}
                onChangeText={setCity}
                placeholder="City"
                placeholderTextColor={colors.mutedForeground}
              />
            </View>
            <View>
              <Text style={[styles.formLabel, { color: colors.foreground }]}>Reason</Text>
              <View style={styles.reasonGrid}>
                {REASONS.map(r => (
                  <TouchableOpacity
                    key={r}
                    onPress={() => setReason(r)}
                    style={[styles.reasonBtn, {
                      backgroundColor: reason === r ? colors.primary : colors.card,
                      borderColor: reason === r ? colors.primary : colors.border,
                    }]}
                    activeOpacity={0.8}
                  >
                    <Text style={[styles.reasonText, { color: reason === r ? "#fff" : colors.mutedForeground }]}>{r}</Text>
                  </TouchableOpacity>
                ))}
              </View>
            </View>
            <View>
              <Text style={[styles.formLabel, { color: colors.foreground }]}>Description</Text>
              <TextInput
                style={[styles.textarea, { backgroundColor: colors.card, borderColor: colors.border, color: colors.foreground }]}
                value={description}
                onChangeText={setDescription}
                placeholder="Additional details..."
                placeholderTextColor={colors.mutedForeground}
                multiline
                numberOfLines={4}
                textAlignVertical="top"
              />
            </View>
            <TouchableOpacity onPress={submit} style={[styles.submitBtn, { backgroundColor: colors.primary }]} activeOpacity={0.85}>
              <Text style={styles.submitText}>Submit Request</Text>
            </TouchableOpacity>
          </View>
        )}
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  flex: { flex: 1 },
  tabRow: { flexDirection: "row", borderBottomWidth: 1 },
  tabBtn: { flex: 1, paddingVertical: 14, alignItems: "center" },
  tabText: { fontSize: 14, fontFamily: "Inter_600SemiBold" },
  scroll: { padding: 16, gap: 12 },
  card: { borderRadius: 12, padding: 14, borderWidth: 1, gap: 6 },
  cardHeader: { flexDirection: "row", alignItems: "center", gap: 8 },
  college: { flex: 1, fontSize: 15, fontFamily: "Inter_600SemiBold" },
  statusBadge: { paddingHorizontal: 10, paddingVertical: 4, borderRadius: 8 },
  statusText: { fontSize: 12, fontFamily: "Inter_600SemiBold" },
  city: { fontSize: 13, fontFamily: "Inter_400Regular" },
  dates: { fontSize: 12, fontFamily: "Inter_400Regular" },
  form: { gap: 16 },
  formLabel: { fontSize: 13, fontFamily: "Inter_600SemiBold", marginBottom: 8 },
  input: { borderRadius: 12, borderWidth: 1, paddingHorizontal: 14, paddingVertical: 12, fontSize: 14, fontFamily: "Inter_400Regular" },
  reasonGrid: { flexDirection: "row", flexWrap: "wrap", gap: 8 },
  reasonBtn: { paddingHorizontal: 12, paddingVertical: 8, borderRadius: 20, borderWidth: 1 },
  reasonText: { fontSize: 12, fontFamily: "Inter_500Medium" },
  textarea: { borderRadius: 12, borderWidth: 1, padding: 14, fontSize: 14, fontFamily: "Inter_400Regular", minHeight: 100 },
  submitBtn: { padding: 16, borderRadius: 12, alignItems: "center" },
  submitText: { color: "#fff", fontSize: 15, fontFamily: "Inter_700Bold" },
});
