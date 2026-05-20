import { createContext, useContext, useEffect, useState, ReactNode } from "react";

export type User = { name: string; email: string; phone?: string };

type AuthCtx = {
  user: User | null;
  login: (email: string, password: string) => Promise<void>;
  signup: (name: string, email: string, password: string, phone?: string) => Promise<void>;
  logout: () => void;
};

const Ctx = createContext<AuthCtx | null>(null);
const USER_KEY = "neema_user_v1";
const USERS_DB = "neema_users_db_v1";

type Stored = { name: string; email: string; phone?: string; password: string };

function getUsers(): Stored[] {
  try { return JSON.parse(localStorage.getItem(USERS_DB) || "[]"); } catch { return []; }
}
function saveUsers(u: Stored[]) { localStorage.setItem(USERS_DB, JSON.stringify(u)); }

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(() => {
    if (typeof window === "undefined") return null;
    try { return JSON.parse(localStorage.getItem(USER_KEY) || "null"); } catch { return null; }
  });

  useEffect(() => {
    if (typeof window === "undefined") return;
    if (user) localStorage.setItem(USER_KEY, JSON.stringify(user));
    else localStorage.removeItem(USER_KEY);
  }, [user]);

  const login: AuthCtx["login"] = async (email, password) => {
    await new Promise((r) => setTimeout(r, 500));
    const users = getUsers();
    const found = users.find((u) => u.email.toLowerCase() === email.toLowerCase() && u.password === password);
    if (!found) throw new Error("Invalid email or password");
    setUser({ name: found.name, email: found.email, phone: found.phone });
  };

  const signup: AuthCtx["signup"] = async (name, email, password, phone) => {
    await new Promise((r) => setTimeout(r, 500));
    const users = getUsers();
    if (users.some((u) => u.email.toLowerCase() === email.toLowerCase()))
      throw new Error("Account with this email already exists");
    const newUser: Stored = { name, email, password, phone };
    saveUsers([...users, newUser]);
    setUser({ name, email, phone });
  };

  const logout = () => setUser(null);

  return <Ctx.Provider value={{ user, login, signup, logout }}>{children}</Ctx.Provider>;
}

export const useAuth = () => {
  const c = useContext(Ctx);
  if (!c) throw new Error("useAuth must be inside AuthProvider");
  return c;
};
