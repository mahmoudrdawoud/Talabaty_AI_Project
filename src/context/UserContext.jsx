// src/context/UserContext.jsx
import React, { createContext, useState, useEffect } from "react";

export const UserContext = createContext();

export function UserProvider({ children }) {
  //////////////////////////////////////////////////////////////
  const [user, setUser] = useState(null);

  useEffect(() => {
    const token = localStorage.getItem("token");
    const role = localStorage.getItem("role");
    const fullName = localStorage.getItem("fullName");
    if (token && role && fullName) setUser({ token, role, fullName });
  }, []);
  //////////////////////////////////////////////////////////////
  const login = (token, role, fullName) => {
    localStorage.setItem("token", token);
    localStorage.setItem("role", role);
    localStorage.setItem("fullName", fullName);
    setUser({ token, role, fullName });
  };
  //////////////////////////////////////////////////////////////
  const logout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("role");
    localStorage.removeItem("fullName");
    setUser(null);
  };
  //////////////////////////////////////////////////////////////
  return (
    <UserContext.Provider value={{ user, login, logout }}>
      {children}
    </UserContext.Provider>
  );
}
