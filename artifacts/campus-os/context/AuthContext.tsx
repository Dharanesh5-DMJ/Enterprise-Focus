import AsyncStorage from "@react-native-async-storage/async-storage";
import React, {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useState,
} from "react";

export type UserRole = "student" | "faculty" | "hod" | "admin";

export interface UserProfile {
  id: string;
  name: string;
  role: UserRole;
  email: string;
  phone?: string;
  department?: string;
  registerNumber?: string;
  employeeId?: string;
  semester?: number;
  section?: string;
  batch?: string;
  course?: string;
  avatar?: string;
  isSetupComplete?: boolean;
}

interface AuthContextType {
  user: UserProfile | null;
  isLoading: boolean;
  isAuthenticated: boolean;
  login: (role: UserRole, credentials: { email: string; password: string }) => Promise<void>;
  logout: () => Promise<void>;
  updateProfile: (updates: Partial<UserProfile>) => Promise<void>;
  notifications: Notification[];
  markNotificationRead: (id: string) => void;
}

export interface Notification {
  id: string;
  title: string;
  body: string;
  time: string;
  read: boolean;
  type: "alert" | "info" | "success" | "warning";
}

const MOCK_USERS: Record<UserRole, UserProfile> = {
  student: {
    id: "s001",
    name: "Arjun Krishnan",
    role: "student",
    email: "arjun@geetorus.edu",
    phone: "+91 98765 43210",
    department: "Computer Science",
    registerNumber: "CS21001",
    semester: 5,
    section: "A",
    batch: "2021-2025",
    course: "B.E. Computer Science",
  },
  faculty: {
    id: "f001",
    name: "Dr. Priya Suresh",
    role: "faculty",
    email: "priya@geetorus.edu",
    phone: "+91 87654 32109",
    department: "Computer Science",
    employeeId: "FAC001",
    isSetupComplete: true,
  },
  hod: {
    id: "h001",
    name: "Prof. Ramesh Kumar",
    role: "hod",
    email: "ramesh.hod@geetorus.edu",
    phone: "+91 76543 21098",
    department: "Computer Science",
    employeeId: "HOD001",
  },
  admin: {
    id: "a001",
    name: "Admin Kumar",
    role: "admin",
    email: "admin@geetorus.edu",
    phone: "+91 65432 10987",
    department: "Administration",
    employeeId: "ADM001",
  },
};

const MOCK_NOTIFICATIONS: Notification[] = [
  { id: "n1", title: "Attendance Alert", body: "Your attendance in DBMS dropped below 75%", time: "10 min ago", read: false, type: "alert" },
  { id: "n2", title: "Fee Reminder", body: "Semester fee due in 5 days", time: "1 hr ago", read: false, type: "warning" },
  { id: "n3", title: "Assignment Posted", body: "New CN assignment posted by Dr. Priya", time: "2 hrs ago", read: false, type: "info" },
  { id: "n4", title: "Internal Marks", body: "CAT-2 marks updated for OS subject", time: "Yesterday", read: true, type: "success" },
  { id: "n5", title: "Holiday Notice", body: "College closed on June 10 for election", time: "2 days ago", read: true, type: "info" },
];

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [user, setUser] = useState<UserProfile | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [notifications, setNotifications] = useState<Notification[]>(MOCK_NOTIFICATIONS);

  useEffect(() => {
    loadUser();
  }, []);

  const loadUser = async () => {
    try {
      const stored = await AsyncStorage.getItem("campus_user");
      if (stored) {
        setUser(JSON.parse(stored));
      }
    } catch {
      // ignore
    } finally {
      setIsLoading(false);
    }
  };

  const login = useCallback(async (role: UserRole, _credentials: { email: string; password: string }) => {
    const mockUser = MOCK_USERS[role];
    await AsyncStorage.setItem("campus_user", JSON.stringify(mockUser));
    setUser(mockUser);
  }, []);

  const logout = useCallback(async () => {
    await AsyncStorage.removeItem("campus_user");
    setUser(null);
  }, []);

  const updateProfile = useCallback(async (updates: Partial<UserProfile>) => {
    if (!user) return;
    const updated = { ...user, ...updates };
    await AsyncStorage.setItem("campus_user", JSON.stringify(updated));
    setUser(updated);
  }, [user]);

  const markNotificationRead = useCallback((id: string) => {
    setNotifications(prev => prev.map(n => n.id === id ? { ...n, read: true } : n));
  }, []);

  return (
    <AuthContext.Provider value={{
      user,
      isLoading,
      isAuthenticated: !!user,
      login,
      logout,
      updateProfile,
      notifications,
      markNotificationRead,
    }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error("useAuth must be used within AuthProvider");
  return ctx;
}
