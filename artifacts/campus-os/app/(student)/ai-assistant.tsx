import { useAuth } from "@/context/AuthContext";
import { useColors } from "@/hooks/useColors";
import { SUBJECTS, FEE_DATA, ASSIGNMENTS } from "@/data/mockData";
import { Feather } from "@expo/vector-icons";
import { KeyboardAvoidingView } from "react-native-keyboard-controller";
import React, { useRef, useState } from "react";
import {
  FlatList,
  Platform,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";

interface Message {
  id: string;
  role: "user" | "assistant";
  text: string;
}

const QUICK_PROMPTS = [
  "What is my attendance?",
  "What is my fee balance?",
  "Show today's timetable",
  "Pending assignments?",
  "My CGPA?",
];

function getAIResponse(query: string, user: any): string {
  const q = query.toLowerCase();
  if (q.includes("attendance")) {
    const overall = Math.round(SUBJECTS.reduce((s, x) => s + (x.present / x.total) * 100, 0) / SUBJECTS.length);
    const low = SUBJECTS.filter(s => (s.present / s.total) * 100 < 75);
    return `Your overall attendance is ${overall}%. ${low.length > 0 ? `⚠ ${low.map(s => s.name).join(", ")} are below 75% — please attend more classes.` : "All subjects are above the minimum requirement. Keep it up!"}`;
  }
  if (q.includes("fee") || q.includes("balance")) {
    return `Your total fee is ₹${FEE_DATA.total.toLocaleString("en-IN")}. You have paid ₹${FEE_DATA.paid.toLocaleString("en-IN")} and ₹${FEE_DATA.pending.toLocaleString("en-IN")} is pending. Due date: ${FEE_DATA.dueDate}.`;
  }
  if (q.includes("timetable") || q.includes("schedule") || q.includes("today")) {
    return "Today you have: DBMS (8:00), Computer Networks (8:50), OS Lab (9:50-10:40), Software Engineering (11:40), and Web Technologies (1:20). Don't forget your Lab session!";
  }
  if (q.includes("assignment")) {
    const pending = ASSIGNMENTS.filter(a => a.status === "pending");
    return pending.length > 0
      ? `You have ${pending.length} pending assignment(s): ${pending.map(a => `${a.subject} - "${a.title}" due ${a.dueDate}`).join(". ")}`
      : "Great! No pending assignments right now.";
  }
  if (q.includes("cgpa") || q.includes("gpa") || q.includes("marks")) {
    return "Your current CGPA is 8.4 and Semester 5 GPA (in progress) is approximately 8.6. Average internal score this semester is 84%.";
  }
  if (q.includes("scholarship")) {
    return "You have an active TNMSE scholarship. ₹15,000 has been credited to your account for the current academic year. Eligibility criteria: Family income < ₹2L, attendance > 75%, no arrears.";
  }
  if (q.includes("arrear")) {
    return `Good news! You have 0 arrears. All your previous semester subjects have been cleared.`;
  }
  if (q.includes("hello") || q.includes("hi")) {
    return `Hello ${user?.name?.split(" ")[0]}! I'm your campus AI assistant. Ask me about your attendance, fees, timetable, marks, or assignments!`;
  }
  return "I can help you with attendance, fees, timetable, marks, assignments, scholarship, and arrear details. Try asking something like 'What is my attendance?' or 'Show my fee balance'.";
}

export default function AIAssistantScreen() {
  const { user } = useAuth();
  const colors = useColors();
  const insets = useSafeAreaInsets();
  const [messages, setMessages] = useState<Message[]>([
    {
      id: "init",
      role: "assistant",
      text: `Hi ${user?.name?.split(" ")[0]}! I'm your campus AI assistant. I can answer questions about your attendance, fees, timetable, marks, assignments, and more. How can I help you today?`,
    },
  ]);
  const [input, setInput] = useState("");
  const flatRef = useRef<FlatList>(null);
  const bottomPad = Platform.OS === "web" ? 34 : insets.bottom;

  const sendMessage = () => {
    const text = input.trim();
    if (!text) return;
    const userMsg: Message = { id: Date.now().toString(), role: "user", text };
    const aiMsg: Message = {
      id: (Date.now() + 1).toString(),
      role: "assistant",
      text: getAIResponse(text, user),
    };
    setMessages(prev => [...prev, userMsg, aiMsg]);
    setInput("");
    setTimeout(() => flatRef.current?.scrollToEnd({ animated: true }), 100);
  };

  return (
    <View style={[styles.flex, { backgroundColor: colors.background }]}>
      {/* Header */}
      <View style={[styles.header, { backgroundColor: "#1B3A8C", paddingTop: Platform.OS === "web" ? 67 : insets.top }]}>
        <View style={styles.headerContent}>
          <View style={[styles.aiIcon, { backgroundColor: "rgba(255,255,255,0.2)" }]}>
            <Feather name="cpu" size={20} color="#fff" />
          </View>
          <View>
            <Text style={styles.headerTitle}>Campus AI Assistant</Text>
            <Text style={styles.headerSub}>Powered by Geetorus Intelligence</Text>
          </View>
        </View>
      </View>

      <KeyboardAvoidingView style={styles.flex} behavior="padding" keyboardVerticalOffset={0}>
        <FlatList
          ref={flatRef}
          data={messages}
          keyExtractor={m => m.id}
          contentContainerStyle={[styles.list, { paddingBottom: 20 }]}
          showsVerticalScrollIndicator={false}
          ListHeaderComponent={
            <View style={styles.quickWrap}>
              {QUICK_PROMPTS.map(p => (
                <TouchableOpacity
                  key={p}
                  onPress={() => { setInput(p); }}
                  style={[styles.quickChip, { backgroundColor: colors.card, borderColor: colors.border }]}
                  activeOpacity={0.8}
                >
                  <Text style={[styles.quickText, { color: colors.foreground }]}>{p}</Text>
                </TouchableOpacity>
              ))}
            </View>
          }
          renderItem={({ item }) => (
            <View style={[styles.msgRow, item.role === "user" ? styles.userRow : styles.aiRow]}>
              {item.role === "assistant" && (
                <View style={[styles.aiAvatar, { backgroundColor: "#1B3A8C20" }]}>
                  <Feather name="cpu" size={14} color="#3B82F6" />
                </View>
              )}
              <View style={[styles.bubble, {
                backgroundColor: item.role === "user" ? "#1B3A8C" : colors.card,
                borderColor: item.role === "user" ? "#1B3A8C" : colors.border,
                maxWidth: "80%",
              }]}>
                <Text style={[styles.bubbleText, { color: item.role === "user" ? "#fff" : colors.foreground }]}>{item.text}</Text>
              </View>
            </View>
          )}
        />

        <View style={[styles.inputBar, {
          backgroundColor: colors.card,
          borderTopColor: colors.border,
          paddingBottom: bottomPad + 8,
        }]}>
          <TextInput
            style={[styles.inputField, { backgroundColor: colors.muted, color: colors.foreground }]}
            value={input}
            onChangeText={setInput}
            placeholder="Ask me anything..."
            placeholderTextColor={colors.mutedForeground}
            onSubmitEditing={sendMessage}
            returnKeyType="send"
          />
          <TouchableOpacity
            onPress={sendMessage}
            style={[styles.sendBtn, { backgroundColor: input.trim() ? "#1B3A8C" : colors.muted }]}
            activeOpacity={0.8}
          >
            <Feather name="send" size={18} color={input.trim() ? "#fff" : colors.mutedForeground} />
          </TouchableOpacity>
        </View>
      </KeyboardAvoidingView>
    </View>
  );
}

const styles = StyleSheet.create({
  flex: { flex: 1 },
  header: { paddingHorizontal: 16, paddingBottom: 16 },
  headerContent: { flexDirection: "row", alignItems: "center", gap: 12, paddingTop: 12 },
  aiIcon: { width: 44, height: 44, borderRadius: 12, alignItems: "center", justifyContent: "center" },
  headerTitle: { color: "#fff", fontSize: 16, fontFamily: "Inter_700Bold" },
  headerSub: { color: "rgba(255,255,255,0.6)", fontSize: 11, fontFamily: "Inter_400Regular" },
  list: { padding: 16, gap: 12 },
  quickWrap: { flexDirection: "row", flexWrap: "wrap", gap: 8, marginBottom: 16 },
  quickChip: { paddingHorizontal: 12, paddingVertical: 8, borderRadius: 20, borderWidth: 1 },
  quickText: { fontSize: 12, fontFamily: "Inter_500Medium" },
  msgRow: { flexDirection: "row", alignItems: "flex-end", gap: 8 },
  userRow: { justifyContent: "flex-end" },
  aiRow: { justifyContent: "flex-start" },
  aiAvatar: { width: 28, height: 28, borderRadius: 8, alignItems: "center", justifyContent: "center" },
  bubble: { borderRadius: 14, borderWidth: 1, padding: 12 },
  bubbleText: { fontSize: 14, fontFamily: "Inter_400Regular", lineHeight: 20 },
  inputBar: {
    flexDirection: "row",
    alignItems: "center",
    gap: 10,
    paddingHorizontal: 16,
    paddingTop: 12,
    borderTopWidth: 1,
  },
  inputField: { flex: 1, borderRadius: 20, paddingHorizontal: 16, paddingVertical: 10, fontSize: 14, fontFamily: "Inter_400Regular" },
  sendBtn: { width: 44, height: 44, borderRadius: 22, alignItems: "center", justifyContent: "center" },
});
