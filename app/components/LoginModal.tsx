"use client";

import Link from "next/link";
import { useState } from "react";
import { Eye, EyeOff } from "lucide-react";
import { useRouter } from "next/navigation";
import api from "@/lib/api";

export default function LoginModal({ onClose }: { onClose: () => void }) {
  const [showPassword, setShowPassword] = useState(false);

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const router = useRouter();

  const handleLogin = async () => {
    // 🔴 FRONTEND VALIDATION (IMPORTANT)
    if (!email || !password) {
      alert("Please enter email and password");
      return;
    }

    try {
      console.log("LOGIN TRY:", { email, password });

      const res = await api.post("/auth/login", {
        email: email.trim(),
        password: password.trim(),
      });

      console.log("LOGIN RESPONSE:", res.data);

      // 🔴 CHECK TOKEN FROM BACKEND
      if (res.data?.token) {
        localStorage.setItem("token", res.data.token);

        alert("Login successful!");

        onClose(); // close modal
        router.push("/home"); // go to home
      } else {
        alert("Login failed: No token received");
      }

    } catch (err: any) {
      console.log("LOGIN ERROR:", err.response?.data);

      // 🔴 SHOW BACKEND ERROR MESSAGE
      alert(err.response?.data?.message || "Invalid email or password");
    }
  };

  return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50">

      <div className="bg-white w-full max-w-md rounded-3xl p-6 sm:p-8 shadow-xl relative">

        {/* CLOSE */}
        <button
          onClick={onClose}
          className="absolute top-3 right-4 text-gray-500 text-xl"
        >
          ✕
        </button>

        {/* LOGO */}
        <div className="flex justify-center mb-4">
          <img
            src="/img/pinlogo.jpg"
            alt="logo"
            className="w-10 h-10 object-contain"
          />
        </div>

        {/* TITLE */}
        <h1 className="text-[32px] font-semibold text-center">
          Log in to see more
        </h1>

        {/* EMAIL */}
        <div className="mb-4 mt-4">
          <label className="text-sm">Email</label>
          <input
            type="email"
            placeholder="Email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className="w-full border rounded-2xl px-4 py-3"
          />
        </div>

        {/* PASSWORD */}
        <div className="mb-2">
          <label className="text-xs mb-1 block">Password</label>

          <div className="relative">
            <input
              type={showPassword ? "text" : "password"}
              placeholder="Password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="w-full border rounded-[16px] px-[16px] py-[12px]"
            />

            <button
              type="button"
              onClick={() => setShowPassword(!showPassword)}
              className="absolute right-3 top-1/2 -translate-y-1/2"
            >
              {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
            </button>
          </div>
        </div>

        {/* LOGIN BUTTON */}
        <button
          onClick={handleLogin}
          className="w-full bg-[#e60023] text-white py-3 rounded-[16px] font-semibold hover:scale-[1.02] active:scale-[0.97]"
        >
          Log in
        </button>

        <p className="text-center my-4 font-semibold">OR</p>

        {/* SIGNUP LINK */}
        <Link href="/signup" className="text-blue-600 text-center block mt-3">
          Signup
        </Link>

        <p className="text-[11px] text-center text-gray-500 mt-4">
          By continuing, you agree to Terms and Privacy Policy.
        </p>

      </div>
    </div>
  );
}