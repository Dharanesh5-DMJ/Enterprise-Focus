import { useColors } from "@/hooks/useColors";
import { ScreenHeader } from "@/components/ui/ScreenHeader";
import { COMPLAINTS } from "@/data/mockData";
import { Feather } from "@expo/vector-icons";
import React, { useState } from "react";
import { Alert, Platform, ScrollView, StyleSheet, Text, TextInput, TouchableOpacity, View } from "react-native";

const COMPLAINT_TYPES = ["Hostel Food", "Classroom Issue", "Infrastructure", "Faculty", "Transport", "Anonymous"];

export default function ComplaintsScreen() {
  const colors = useColors();
  const [tab, setTab] = useState<"list" | "new">("list");
  const [type, setType] = useState("Hostel Food");
  const [description, setDescription] = useState("");
  const [complaints, setComplaints] = useState(COMPLAINTS);
  const bottomPad = Platform.OS === "web" ? 34 : 0;

  const submitComplaint = () => {
    if (!description.trim()) { Alert.alert("Error", "Please enter a description"); return; }
    const newC = {
      id: `c${Date.now()}`,
      type,
      description: description.trim(),
      date: "Today",
      status: "submitted" as const,
      ticketId: `TKT-${String(complaints.length + 1).padStart(3, "0")}`,
    };
    setComplaints(prev => [newC, ...prev]);
    setDescription("");
    setTab("list");
    Alert.alert("Submitted", `Complaint registered. Ticket: ${newC.ticketId}`);
  };

  const statusColor = (s: string) => s === "resolved" ? "#10B981" : s === "under_review" ? "#F59E0B" : "#3B82F6";
  const statusLabel = (s: string) => s === "resolved" ? "Resolved" : s === "under_review" ? "Under Review" : "Submitted";

  return (
    <View style={[styles.flex, { backgroundColor: colors.background }]}>
      <ScreenHeader title="Complaints" showBack />
      <View style={[styles.tabRow, { borderBottomColor: colors.border }]}>
        {(["list", "new"] as const).map(t => (
          <TouchableOpacity key={t} onPress={() => setTab(t)} style={[styles.tabBtn, tab === t && { borderBottomColor: colors.primary, borderBottomWidth: 2 }]}>
            <Text style={[styles.tabText, { color: tab === t ? colors.primary : colors.mutedForeground }]}>{t === "list" ? "My Complaints" : "Raise New"}</Text>
          </TouchableOpacity>
        ))}
      </View>
      <ScrollView contentContainerStyle={[styles.scroll, { paddingBottom: 90 + bottomPad }]} showsVerticalScrollIndicator={false}>
        {tab === "list" ? (
          complaints.length === 0 ? (
            <View style={styles.empty}>
              <Feather name="message-square" size={40} color={colors.mutedForeground} />
              <Text style={[styles.emptyText, { color: colors.mutedForeground }]}>No complaints yet</Text>
            </View>
          ) : (
            complaints.map(c => (
              <View key={c.id} style={[styles.card, { backgroundColor: colors.card, borderColor: colors.border }]}>
                <View style={styles.cardHeader}>
                  <View style={[styles.typeBadge, { backgroundColor: colors.muted }]}>
                    <Text style={[styles.typeText, { color: colors.mutedForeground }]}>{c.type}</Text>
                  </View>
                  <View style={[styles.statusBadge, { backgroundColor: statusColor(c.status) + "20" }]}>
                    <Text style={[styles.statusText, { color: statusColor(c.status) }]}>{statusLabel(c.status)}</Text>
                  </View>
                </View>
                <Text style={[styles.desc, { color: colors.foreground }]}>{c.description}</Text>
                <View style={styles.cardFooter}>
                  <Text style={[styles.ticket, { color: colors.mutedForeground }]}>{c.ticketId}</Text>
                  <Text style={[styles.date, { color: colors.mutedForeground }]}>{c.date}</Text>
                </View>
              </View>
            ))
          )
        ) : (
          <View style={styles.form}>
            <Text style={[styles.formLabel, { color: colors.foreground }]}>Complaint Type</Text>
            <View style={styles.typeGrid}>
              {COMPLAINT_TYPES.map(t => (
                <TouchableOpacity
                  key={t}
                  onPress={() => setType(t)}
                  style={[styles.typeBtn, {
                    backgroundColor: type === t ? colors.primary : colors.card,
                    borderColor: type === t ? colors.primary : colors.border,
                  }]}
                  activeOpacity={0.8}
                >
                  <Text style={[styles.typeBtnText, { color: type === t ? "#fff" : colors.mutedForeground }]}>{t}</Text>
                </TouchableOpacity>
              ))}
            </View>
            <Text style={[styles.formLabel, { color: colors.foreground }]}>Description</Text>
            <TextInput
              style={[styles.textarea, { backgroundColor: colors.card, borderColor: colors.border, color: colors.foreground }]}
              value={description}
              onChangeText={setDescription}
              placeholder="Describe your complaint in detail..."
              placeholderTextColor={colors.mutedForeground}
              multiline
              numberOfLines={5}
              textAlignVertical="top"
            />
            {type === "Anonymous" && (
              <View style={[styles.anonNote, { backgroundColor: colors.muted }]}>
                <Feather name="shield" size={14} color={colors.mutedForeground} />
                <Text style={[styles.anonText, { color: colors.mutedForeground }]}>Your identity will be kept confidential</Text>
              </View>
            )}
            <TouchableOpacity onPress={submitComplaint} style={[styles.submitBtn, { backgroundColor: colors.primary }]} activeOpacity={0.85}>
              <Text style={styles.submitText}>Submit Complaint</Text>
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
  card: { borderRadius: 12, padding: 14, borderWidth: 1, gap: 8 },
  cardHeader: { flexDirection: "row", alignItems: "center", justifyContent: "space-between" },
  typeBadge: { paddingHorizontal: 10, paddingVertical: 4, borderRadius: 8 },
  typeText: { fontSize: 12, fontFamily: "Inter_500Medium" },
  statusBadge: { paddingHorizontal: 10, paddingVertical: 4, borderRadius: 8 },
  statusText: { fontSize: 12, fontFamily: "Inter_600SemiBold" },
  desc: { fontSize: 14, fontFamily: "Inter_400Regular", lineHeight: 20 },
  cardFooter: { flexDirection: "row", justifyContent: "space-between" },
  ticket: { fontSize: 11, fontFamily: "Inter_500Medium" },
  date: { fontSize: 11, fontFamily: "Inter_400Regular" },
  form: { gap: 14 },
  formLabel: { fontSize: 14, fontFamily: "Inter_600SemiBold" },
  typeGrid: { flexDirection: "row", flexWrap: "wrap", gap: 8 },
  typeBtn: { paddingHorizontal: 14, paddingVertical: 8, borderRadius: 20, borderWidth: 1 },
  typeBtnText: { fontSize: 13, fontFamily: "Inter_500Medium" },
  textarea: { borderRadius: 12, borderWidth: 1, padding: 14, fontSize: 14, fontFamily: "Inter_400Regular", minHeight: 120 },
  anonNote: { flexDirection: "row", alignItems: "center", gap: 8, padding: 12, borderRadius: 10 },
  anonText: { fontSize: 13, fontFamily: "Inter_400Regular" },
  submitBtn: { padding: 16, borderRadius: 12, alignItems: "center" },
  submitText: { color: "#fff", fontSize: 15, fontFamily: "Inter_700Bold" },
  empty: { alignItems: "center", paddingTop: 60, gap: 12 },
  emptyText: { fontSize: 14, fontFamily: "Inter_400Regular" },
});
