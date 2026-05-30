"use client";

import { createContext, useContext, useState, useCallback, useEffect } from "react";

const UserContext = createContext(null);

const STORAGE_KEY = "passione_user";

export function UserProvider({ children }) {
  const [user, setUser] = useState(null);

  // Hydrate from localStorage on mount (client only)
  useEffect(() => {
    try {
      const stored = localStorage.getItem(STORAGE_KEY);
      if (stored) setUser(JSON.parse(stored));
    } catch {
      // ignore parse errors
    }
  }, []);

  // Persist whenever user changes
  useEffect(() => {
    if (user) {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(user));
    } else {
      localStorage.removeItem(STORAGE_KEY);
    }
  }, [user]);

  const login = useCallback((email, _password) => {
    // TODO: replace with real API call — for now simulate a successful login
    const userData = {
      firstName: "John",
      lastName: "Deo",
      email,
      phone: "(+91) 1234567890",
      birthday: "06/29/1999",
      gender: "Male",
      relationship: "Married",
      anniversaryDate: "11/03/2012",
      country: "India",
    };
    setUser(userData);
    return true;
  }, []);

  const register = useCallback((data) => {
    // TODO: replace with real API call
    setUser({ ...data });
    return true;
  }, []);

  const logout = useCallback(() => setUser(null), []);

  const updateUser = useCallback((data) => {
    setUser((prev) => ({ ...prev, ...data }));
  }, []);

  return (
    <UserContext.Provider value={{ user, login, register, logout, updateUser }}>
      {children}
    </UserContext.Provider>
  );
}

export function useUser() {
  const ctx = useContext(UserContext);
  if (!ctx) throw new Error("useUser must be used inside <UserProvider>");
  return ctx;
}
