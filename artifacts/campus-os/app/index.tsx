import { useAuth } from "@/context/AuthContext";
import { Redirect } from "expo-router";
import { ActivityIndicator, View } from "react-native";

export default function Index() {
  const { isAuthenticated, isLoading, user } = useAuth();

  if (isLoading) {
    return (
      <View style={{ flex: 1, alignItems: "center", justifyContent: "center", backgroundColor: "#0A0F1C" }}>
        <ActivityIndicator size="large" color="#3B82F6" />
      </View>
    );
  }

  if (!isAuthenticated) {
    return <Redirect href="/(auth)/login" />;
  }

  switch (user?.role) {
    case "student": return <Redirect href="/(student)/" />;
    case "faculty": return <Redirect href="/(faculty)/" />;
    case "hod": return <Redirect href="/(hod)/" />;
    case "admin": return <Redirect href="/(admin)/" />;
    default: return <Redirect href="/(auth)/login" />;
  }
}
