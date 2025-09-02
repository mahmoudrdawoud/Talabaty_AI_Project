// src/pages/LoginPage.jsx
import React, { useState, useContext, useEffect } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import { UserContext } from "../context/UserContext";

export default function LoginPage() {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loaded, setLoaded] = useState(false);
  const navigate = useNavigate();
  const { login } = useContext(UserContext);

  ///////////////////////////////////////////////////////
  useEffect(() => {
    setTimeout(() => setLoaded(true), 100);
  }, []);
  ///////////////////////////////////////////////////////
  const handleLogin = async (e) => {
    e.preventDefault();
    setError("");
    try {
      const response = await axios.post(
        "http://talabaty-ai.runasp.net/api/Auth/login",
        { username, password }
      );

      if (response.data.success) {
        const { token, user: userData } = response.data.data;
        login(token, userData.role, userData.fullName);

        switch (userData.role.toLowerCase()) {
          case "cashier":
            navigate("/cashier-dashboard");
            break;
          case "kitchen":
            navigate("/kitchen-dashboard");
            break;
          case "waiter":
            navigate("/waiter-dashboard");
            break;
          default:
            navigate("/");
            break;
        }
      } else {
        setError("Username or password is incorrect");
      }
    } catch (err) {
      // لا تطبع أي شيء
      if (err.response) {
        if (err.response.status === 401) {
          setError("Incorrect username or password");
        } else {
          setError("Something went wrong. Please try again later.");
        }
      } else {
        setError("Network error. Please check your connection.");
      }
    }
  };
  ///////////////////////////////////////////////////////
  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-b from-gray-200 to-gray-100 px-4">
      <div
        className={`bg-white p-10 rounded-xl shadow-2xl w-full max-w-md transition-all duration-700 ease-in-out transform ${
          loaded ? "opacity-100 translate-y-0" : "opacity-0 -translate-y-6"
        }`}
      >
        <h1 className="text-3xl font-bold mb-6 text-center text-gray-800">
          Login
        </h1>

        {error && <div className="bg-red-100 ...">{error}</div>}

        <form onSubmit={handleLogin} className="flex flex-col gap-4">
          <input
            type="text"
            placeholder="Username"
            value={username}
            onChange={(e) => setUsername(e.target.value)}
            className="border border-gray-300 px-4 py-2 rounded-lg focus:outline-none focus:ring-2 focus:ring-yellow-400 transition"
            required
          />
          <input
            type="password"
            placeholder="Password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            className="border border-gray-300 px-4 py-2 rounded-lg focus:outline-none focus:ring-2 focus:ring-yellow-400 transition"
            required
          />
          <button
            type="submit"
            className="bg-yellow-400 hover:bg-yellow-500 text-black py-3 rounded-lg font-semibold transition transform hover:scale-105 shadow-md"
          >
            Login
          </button>
        </form>
      </div>

      <style>{`
        @keyframes fadeIn {
          from { opacity: 0; transform: translateY(-10px); }
          to { opacity: 1; transform: translateY(0); }
        }
        .animate-fadeIn {
          animation: fadeIn 0.6s ease forwards;
        }
      `}</style>
    </div>
  );
}
