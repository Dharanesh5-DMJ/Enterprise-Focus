import { useColors } from "@/hooks/useColors";
import { ScreenHeader } from "@/components/ui/ScreenHeader";
import { LEAVE_REQUESTS } from "@/data/mockData";
import { Feather } from "@expo/vector-icons";
import * as Haptics from "expo-haptics";
import React, { useState } from "react";
import { Platform, ScrollView, StyleSheet, Text, TouchableOpacity, View } from "react-native";

interface LeaveRequest {
  id: string;
  faculty: string;
  type: string;
  from: string;
  to: string;
  reason: string;
  status: string;
}

export default function ApprovalsScreen() {
  const colors = useColors();
  const [requests, setRequests] = useState<LeaveRequest[]>(LEAVE_REQUESTS);
  const bottomPad = Platform.OS === "web" ? 34 : 0;

  const updateStatus = (id: string, status: "approved" | "rejected") => {
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Medium);
    setRequests(prev => prev.map(r => r.id === id ? { ...r, status } : r));
  };

  const statusColor = (s: string) => ({ approved: "#10B981", rejected: "#EF4444", pending: "#F59E0B" }[s] ?? "#6B7280");

  return (
    <View style={[styles.flex, { backgroundColor: colors.background }]}>
      <ScreenHeader title="Approvals" subtitle={`${requests.filter(r => r.status === "pending").length} pending`} />
      <ScrollView contentContainerStyle={[styles.scroll, { paddingBottom: 90 + bottomPad }]} showsVerticalScrollIndicator={false}>
        {["pending", "approved", "rejected"].map(status => {
          const group = requests.filter(r => r.status === status);
          if (!group.length) return null;
          return (
            <View key={status}>
              <Text style={[styles.groupTitle, { color: statusColor(status) }]}>
                {status.charAt(0).toUpperCase() + status.slice(1)} ({group.length})
              </Text>
              {group.map(req => (
                <View key={req.id} style={[styles.card, { backgroundColor: colors.card, borderColor: colors.border, borderLeftColor: statusColor(status) }]}>
                  <View style={styles.cardHeader}>
                    <Text style={[styles.faculty, { color: colors.foreground }]}>{req.faculty}</Text>
                    <View style={[styles.typeBadge, { backgroundColor: "#1B3A8C20" }]}>
                      <Text style={[styles.typeText, { color: "#3B82F6" }]}>{req.type}</Text>
                    </View>
                  </View>
                  <Text style={[styles.reason, { color: colors.mutedForeground }]}>{req.reason}</Text>
                  <View style={styles.datesRow}>
                    <Feather name="calendar" size={12} color={colors.mutedForeground} />
                    <Text style={[styles.dates, { color: colors.mutedForeground }]}>{req.from} → {req.to}</Text>
                  </View>
                  {status === "pending" && (
                    <View style={styles.actions}>
                      <TouchableOpacity
                        onPress={() => updateStatus(req.id, "approved")}
                        style={[styles.actionBtn, { backgroundColor: "#10B981" }]}
                        activeOpacity={0.8}
                      >
                        <Feather name="check" size={14} color="#fff" />
                        <Text style={styles.actionBtnText}>Approve</Text>
                      </TouchableOpacity>
                      <TouchableOpacity
                        onPress={() => updateStatus(req.id, "rejected")}
                        style={[styles.actionBtn, { backgroundColor: "#EF4444" }]}
                        activeOpacity={0.8}
                      >
                        <Feather name="x" size={14} color="#fff" />
                        <Text style={styles.actionBtnText}>Reject</Text>
                      </TouchableOpacity>
                    </View>
                  )}
                </View>
              ))}
            </View>
          );
        })}
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  flex: { flex: 1 },
  scroll: { padding: 16, gap: 10 },
  groupTitle: { fontSize: 13, fontFamily: "Inter_700Bold", marginBottom: 8, marginTop: 4 },
  card: { borderRadius: 12, padding: 14, borderWidth: 1, borderLeftWidth: 4, gap: 8, marginBottom: 8 },
  cardHeader: { flexDirection: "row", alignItems: "center", justifyContent: "space-between" },
  faculty: { fontSize: 15, fontFamily: "Inter_600SemiBold" },
  typeBadge: { paddingHorizontal: 10, paddingVertical: 4, borderRadius: 8 },
  typeText: { fontSize: 12, fontFamily: "Inter_600SemiBold" },
  reason: { fontSize: 13, fontFamily: "Inter_400Regular" },
  datesRow: { flexDirection: "row", alignItems: "center", gap: 6 },
  dates: { fontSize: 12, fontFamily: "Inter_400Regular" },
  actions: { flexDirection: "row", gap: 10 },
  actionBtn: { flex: 1, flexDirection: "row", alignItems: "center", justifyContent: "center", gap: 6, padding: 10, borderRadius: 8 },
  actionBtnText: { color: "#fff", fontSize: 13, fontFamily: "Inter_600SemiBold" },
});
