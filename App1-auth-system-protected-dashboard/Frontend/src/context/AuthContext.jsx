import { createContext, useState, useEffect } from "react";
import API from "../api/axios";
import axios from "axios"; // add this


export const AuthContext = createContext();

export const AuthProvider = ({ children }) => {

  const [user, setUser] = useState(null);
  const [loading, setloading] = useState(true)

  // check login on refresh
  const getUser = async () => {
    try {
      const res = await axios.get("http://localhost:3000/api/user/me", {
        withCredentials: true,
      });
      setUser(res.data.user);
    } catch (error) {
      setUser(null);
    } finally {
      setloading(false); // API call khatam
    }
  };

  // NAYA FUNCTION
  const logoutUser = async () => {
    try {
      await axios.post("http://localhost:3000/api/auth/logout", {}, {
        withCredentials: true // Cookie bhejna zaroori hai taaki backend usko delete kar sake
      });
      setUser(null); // React state clear kar do
    } catch (error) {
      console.error("Logout failed", error);
    }
  };

  useEffect(() => {
    getUser();
  }, []);

  
  return (
    <AuthContext.Provider value={{ user, setUser, getUser, loading, logoutUser }}>
      {children}
    </AuthContext.Provider>
  );
};