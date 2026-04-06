import React, { createContext, useContext, useState, useCallback, useMemo } from "react";

interface User {
  id: string;
  email: string;
  name: string;
  avatar?: string;
  role: string;
}

interface AuthContextType {
  user: User | null;
  isAuthenticated: boolean;
  login: (email: string, password: string) => Promise<boolean>;
  logout: () => void;
  updateProfile: (data: Partial<User>) => void;
}

const AuthContext = createContext<AuthContextType | null>(null);

const MOCK_USER: User = {
  id: "usr_1",
  email: "alex@example.com",
  name: "Alex Morgan",
  role: "Admin",
};

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [user, setUser] = useState<User | null>(null);

  const login = useCallback(async (email: string, _password: string) => {
    // Simulate API delay
    await new Promise((r) => setTimeout(r, 800));
    if (email && _password.length >= 4) {
      setUser({ ...MOCK_USER, email });
      return true;
    }
    return false;
  }, []);

  const logout = useCallback(() => setUser(null), []);

  const updateProfile = useCallback(
    (data: Partial<User>) => setUser((prev) => (prev ? { ...prev, ...data } : null)),
    []
  );

  const value = useMemo(
    () => ({ user, isAuthenticated: !!user, login, logout, updateProfile }),
    [user, login, logout, updateProfile]
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error("useAuth must be used within AuthProvider");
  return ctx;
}
