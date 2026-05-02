"use client";

import { useState } from "react";
import api from "@/lib/api";
import LoginModal from "../components/LoginModal";

export default function Register() {
  const [showLogin, setShowLogin] = useState(false);

  const [form, setForm] = useState({
    name: "",
    email: "",
    password: "",
  });

  const handleRegister = async (e: React.FormEvent) => {
    e.preventDefault();

    try {
      // 🔥 FIXED: Laravel route is /auth/register
      const res = await api.post("/auth/register", form);

      // safety check
      if (res.data?.token) {
        localStorage.setItem("token", res.data.token);
      }

      alert("Registered successfully!");

      // 👉 open login modal after register
      setShowLogin(true);

    } catch (err) {
      console.log("REGISTER ERROR:", err);
      alert("Failed to register. Check backend or API route.");
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-red-50 via-white to-pink-50">

      {/* LOGIN MODAL */}
      {showLogin && (
        <LoginModal onClose={() => setShowLogin(false)} />
      )}

      {/* REGISTER CARD */}
      <div className="w-full max-w-md bg-white shadow-2xl rounded-3xl p-8">

        {/* Title */}
        <div className="text-center mb-6">
          <h1 className="text-3xl font-bold text-red-600">
            Pinterest
          </h1>
          <p className="text-gray-500 text-sm mt-1">
            Create your account
          </p>
        </div>

        {/* FORM */}
        <form onSubmit={handleRegister} className="space-y-4">

          <input
            type="text"
            placeholder="Full name"
            className="w-full px-4 py-3 border rounded-xl focus:ring-2 focus:ring-red-400"
            onChange={(e) =>
              setForm({ ...form, name: e.target.value })
            }
          />

          <input
            type="email"
            placeholder="Email"
            className="w-full px-4 py-3 border rounded-xl focus:ring-2 focus:ring-red-400"
            onChange={(e) =>
              setForm({ ...form, email: e.target.value })
            }
          />

          <input
            type="password"
            placeholder="Password"
            className="w-full px-4 py-3 border rounded-xl focus:ring-2 focus:ring-red-400"
            onChange={(e) =>
              setForm({ ...form, password: e.target.value })
            }
          />

          <button
            type="submit"
            className="w-full bg-red-600 hover:bg-red-700 text-white font-semibold py-3 rounded-xl transition"
          >
            Sign Up
          </button>
        </form>

        {/* LOGIN TRIGGER */}
        <p className="text-center text-sm text-gray-500 mt-6">
          Already have an account?{" "}
          <span
            onClick={() => setShowLogin(true)}
            className="text-red-600 cursor-pointer font-medium"
          >
            Log in
          </span>
        </p>

      </div>
    </div>
  );
}