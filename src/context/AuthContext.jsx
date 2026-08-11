import { createContext, useContext } from "react";
import { useLocalStorage } from "../hooks/useLocalStorage";
import { useToast } from "./ToastContext";

const AuthContext = createContext(null);

const DEMO_USER = {
  name: "Dr. Sameer Kulkarni",
  role: "Hospital Administrator",
  email: "admin@medicore.com",
  avatar: "https://i.pravatar.cc/150?img=68",
};

export function AuthProvider({ children }) {
  const [user, setUser] = useLocalStorage("hms-user", null);
  const toastCtx = useToast();

  const login = (email) => {
    let name = DEMO_USER.name;
    if (email) {
      const parts = email.split("@");
      if (parts.length > 0 && parts[0]) {
        const username = parts[0];
        const nameParts = username.split(/[._-]/);
        const formattedName = nameParts
          .map((p) => p.charAt(0).toUpperCase() + p.slice(1))
          .join(" ");
        
        if (!formattedName.toLowerCase().startsWith("dr") && !formattedName.toLowerCase().startsWith("doctor")) {
          name = "Dr. " + formattedName;
        } else {
          name = formattedName;
        }
      }
    }
    setUser({ ...DEMO_USER, email: email || DEMO_USER.email, name });
    toastCtx?.showToast("Welcome back to MediCore", "success");
  };

  const logout = () => {
    setUser(null);
    toastCtx?.showToast("Signed out successfully", "info");
  };

  return (
    <AuthContext.Provider value={{ user, login, logout, isAuthenticated: !!user }}>
      {children}
    </AuthContext.Provider>
  );
}

export const useAuth = () => useContext(AuthContext);
