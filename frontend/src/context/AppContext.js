// src/context/AppContext.js
import React, { createContext, useState, useEffect } from "react";
import API from "../api/api";

const AppContext = createContext(); // ✅ create context

export default AppContext; // default export

export function AppProvider({ children }) {
  const [user, setUser] = useState(null);

  useEffect(() => {
    const loadUser = async () => {
      try {
        const res = await API.get("/user/profile");
        setUser(res.data);
      } catch (err) {
        console.error("Failed to load user", err);
      }
    };
    loadUser();
  }, []);

  return (
    <AppContext.Provider value={{ user, setUser }}>
      {children}
    </AppContext.Provider>
  );
}