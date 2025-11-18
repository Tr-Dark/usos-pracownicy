import React, {
  createContext,
  useContext,
  useState,
  ReactNode,
} from "react";
import { Alert } from "react-native";

export type User = {
  id: string;
  name: string;
  email: string;
};

type AuthContextType = {
  user: User | null;
  loading: boolean;
  login: (email: string, password: string) => Promise<void>;
  register: (name: string, email: string, password: string) => Promise<void>;
  logout: () => void;
};

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) {
    throw new Error("useAuth must be used inside <AuthProvider>");
  }
  return ctx;
}

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(false);

  async function login(email: string, password: string) {
    setLoading(true);
    try {
      // 👇 Тут поки що фейковий логін
      if (email === "anna@firma.pl" && password === "123456") {
        setUser({
          id: "u1",
          name: "Anna Kowalska",
          email,
        });
      } else {
        Alert.alert("Błąd logowania", "Nieprawidłowy login lub hasło");
      }
    } finally {
      setLoading(false);
    }
  }

  async function register(name: string, email: string, password: string) {
    setLoading(true);
    try {
      // Тут пізніше буде POST на json-server
      Alert.alert(
        "Rejestracja demo",
        "Użytkownik został zarejestrowany lokalnie"
      );
      setUser({
        id: "u-demo",
        name,
        email,
      });
    } finally {
      setLoading(false);
    }
  }

  function logout() {
    setUser(null);
  }

  return (
    <AuthContext.Provider value={{ user, loading, login, register, logout }}>
      {children}
    </AuthContext.Provider>
  );
}
