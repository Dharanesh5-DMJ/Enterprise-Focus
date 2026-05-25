import { useColors } from "@/hooks/useColors";
import { ScreenHeader } from "@/components/ui/ScreenHeader";
import { FEE_DATA } from "@/data/mockData";
import { Feather } from "@expo/vector-icons";
import React from "react";
import { Alert, Platform, ScrollView, StyleSheet, Text, TouchableOpacity, View } from "react-native";

export default function FeesScreen() {
  const colors = useColors();
  const paidPct = Math.round((FEE_DATA.paid / FEE_DATA.total) * 100);
  const bottomPad = Platform.OS === "web" ? 34 : 0;

  return (
    <View style={[styles.flex, { backgroundColor: colors.background }]}>
      <ScreenHeader title="Fee Management" showBack />
      <ScrollView contentContainerStyle={[styles.scroll, { paddingBottom: 90 + bottomPad }]} showsVerticalScrollIndicator={false}>

        {/* Summary Card */}
        <View style={[styles.summaryCard, { backgroundColor: "#1B3A8C" }]}>
          <Text style={styles.summaryTitle}>Total Fee · 2024-25</Text>
          <Text style={styles.summaryAmount}>₹{FEE_DATA.total.toLocaleString("en-IN")}</Text>
          <View style={[styles.track, { backgroundColor: "rgba(255,255,255,0.2)" }]}>
            <View style={[styles.fill, { width: `${paidPct}%` as any, backgroundColor: "#10B981" }]} />
          </View>
          <View style={styles.splitRow}>
            <View>
              <Text style={styles.splitLabel}>Paid</Text>
              <Text style={[styles.splitAmt, { color: "#10B981" }]}>₹{FEE_DATA.paid.toLocaleString("en-IN")}</Text>
            </View>
            <View style={{ alignItems: "flex-end" }}>
              <Text style={styles.splitLabel}>Pending</Text>
              <Text style={[styles.splitAmt, { color: "#F87171" }]}>₹{FEE_DATA.pending.toLocaleString("en-IN")}</Text>
            </View>
          </View>
          <Text style={styles.dueDate}>Due: {FEE_DATA.dueDate}</Text>
        </View>

        {/* Pay Now */}
        <TouchableOpacity
          style={[styles.payBtn, { backgroundColor: "#10B981" }]}
          activeOpacity={0.85}
          onPress={() => Alert.alert("Payment", "Payment gateway integration coming soon")}
        >
          <Feather name="credit-card" size={18} color="#fff" />
          <Text style={styles.payBtnText}>Pay Now — ₹{FEE_DATA.pending.toLocaleString("en-IN")}</Text>
        </TouchableOpacity>

        {/* Scholarship */}
        <View style={[styles.scholarCard, { backgroundColor: colors.card, borderColor: "#10B98140" }]}>
          <View style={styles.scholarHeader}>
            <Feather name="award" size={18} color="#10B981" />
            <Text style={[styles.scholarTitle, { color: colors.foreground }]}>TNMSE Scholarship</Text>
            <View style={[styles.activeBadge, { backgroundColor: "#10B98120" }]}>
              <Text style={{ color: "#10B981", fontSize: 11, fontFamily: "Inter_600SemiBold" }}>Active</Text>
            </View>
          </View>
          <Text style={[styles.scholarAmt, { color: colors.mutedForeground }]}>Amount: ₹15,000/year credited to your account</Text>
        </View>

        {/* Transaction History */}
        <Text style={[styles.sectionTitle, { color: colors.foreground }]}>Transaction History</Text>
        {FEE_DATA.transactions.map(txn => (
          <View key={txn.id} style={[styles.txnCard, { backgroundColor: colors.card, borderColor: colors.border }]}>
            <View style={[styles.txnIcon, {
              backgroundColor: txn.status === "paid" ? "#10B98120" : "#F59E0B20",
            }]}>
              <Feather name={txn.status === "paid" ? "check-circle" : "clock"} size={18} color={txn.status === "paid" ? "#10B981" : "#F59E0B"} />
            </View>
            <View style={styles.txnInfo}>
              <Text style={[styles.txnAmt, { color: colors.foreground }]}>₹{txn.amount.toLocaleString("en-IN")}</Text>
              <Text style={[styles.txnMeta, { color: colors.mutedForeground }]}>{txn.date} · {txn.mode}</Text>
              {txn.ref !== "-" && <Text style={[styles.txnRef, { color: colors.mutedForeground }]}>Ref: {txn.ref}</Text>}
            </View>
            <View style={[styles.txnStatus, {
              backgroundColor: txn.status === "paid" ? "#10B98120" : "#F59E0B20",
            }]}>
              <Text style={{ color: txn.status === "paid" ? "#10B981" : "#F59E0B", fontSize: 11, fontFamily: "Inter_600SemiBold" }}>
                {txn.status === "paid" ? "Paid" : "Pending"}
              </Text>
            </View>
          </View>
        ))}

        <TouchableOpacity
          style={[styles.receiptBtn, { borderColor: colors.primary, backgroundColor: colors.card }]}
          onPress={() => Alert.alert("Download", "Receipt will be generated as PDF")}
        >
          <Feather name="download" size={16} color={colors.primary} />
          <Text style={[styles.receiptBtnText, { color: colors.primary }]}>Download Fee Receipt</Text>
        </TouchableOpacity>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  flex: { flex: 1 },
  scroll: { padding: 16, gap: 14 },
  summaryCard: { borderRadius: 16, padding: 20, gap: 10 },
  summaryTitle: { color: "rgba(255,255,255,0.7)", fontSize: 13, fontFamily: "Inter_500Medium" },
  summaryAmount: { color: "#fff", fontSize: 32, fontFamily: "Inter_700Bold" },
  track: { height: 8, borderRadius: 4, overflow: "hidden" },
  fill: { height: 8, borderRadius: 4 },
  splitRow: { flexDirection: "row", justifyContent: "space-between" },
  splitLabel: { color: "rgba(255,255,255,0.6)", fontSize: 12, fontFamily: "Inter_400Regular" },
  splitAmt: { fontSize: 16, fontFamily: "Inter_700Bold" },
  dueDate: { color: "rgba(255,255,255,0.5)", fontSize: 12, fontFamily: "Inter_400Regular" },
  payBtn: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: 8,
    padding: 16,
    borderRadius: 12,
  },
  payBtnText: { color: "#fff", fontSize: 16, fontFamily: "Inter_700Bold" },
  scholarCard: { borderRadius: 12, padding: 16, borderWidth: 1, gap: 8 },
  scholarHeader: { flexDirection: "row", alignItems: "center", gap: 8 },
  scholarTitle: { flex: 1, fontSize: 14, fontFamily: "Inter_600SemiBold" },
  activeBadge: { paddingHorizontal: 10, paddingVertical: 4, borderRadius: 10 },
  scholarAmt: { fontSize: 13, fontFamily: "Inter_400Regular" },
  sectionTitle: { fontSize: 16, fontFamily: "Inter_700Bold" },
  txnCard: {
    flexDirection: "row",
    alignItems: "center",
    gap: 12,
    padding: 14,
    borderRadius: 12,
    borderWidth: 1,
  },
  txnIcon: { width: 44, height: 44, borderRadius: 12, alignItems: "center", justifyContent: "center" },
  txnInfo: { flex: 1, gap: 2 },
  txnAmt: { fontSize: 16, fontFamily: "Inter_700Bold" },
  txnMeta: { fontSize: 12, fontFamily: "Inter_400Regular" },
  txnRef: { fontSize: 11, fontFamily: "Inter_400Regular" },
  txnStatus: { paddingHorizontal: 10, paddingVertical: 5, borderRadius: 8 },
  receiptBtn: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: 8,
    padding: 14,
    borderRadius: 12,
    borderWidth: 1.5,
  },
  receiptBtnText: { fontSize: 14, fontFamily: "Inter_600SemiBold" },
});
