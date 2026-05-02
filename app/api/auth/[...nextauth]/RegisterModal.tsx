"use client";

import { useState } from "react";

export default function RegisterModal() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const handleRegister = async () => {
    const res = await fetch("/api/auth/register", {
      method: "POST",
      body: JSON.stringify({ email, password }),
    });

    const data = await res.json();

    if (res.ok) {
      alert("Registered successfully!");
    } else {
      alert(data.message);
    }
  };

  return (
    <div className="bg-white p-6 rounded-3xl shadow-xl">
      <h1 className="text-2xl font-semibold mb-4 text-center">
        Sign up
      </h1>

      <input
        type="email"
        placeholder="Email"
        className="w-full border rounded-xl px-4 py-3 mb-3"
        onChange={(e) => setEmail(e.target.value)}
      />

      <input
        type="password"
        placeholder="Password"
        className="w-full border rounded-xl px-4 py-3 mb-4"
        onChange={(e) => setPassword(e.target.value)}
      />

      <button
        onClick={handleRegister}
        className="w-full bg-green-500 text-white py-3 rounded-xl"
      >
        Register
      </button>
    </div>
  );
}