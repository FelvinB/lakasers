"use client";

import { useEffect, useState } from "react";
import { signOut } from "next-auth/react";

export default function Home() {

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [users, setUsers] = useState<any[]>([]);

  // GET USERS
  const getData = async () => {
    try {
      const res = await fetch("http://127.0.0.1:8000/api/login");

      const data = await res.json();

      console.log("USERS:", data);

      setUsers(Array.isArray(data) ? data : data.data ?? []);
    } catch (error: any) {
      console.log("GET ERROR:", error.message);
    }
  };

  useEffect(() => {
    getData();
  }, []);

  // SIGN UP
  const handleSignUp = async (e: any) => {
    e.preventDefault();

    try {
      const res = await fetch("http://127.0.0.1:8000/api/register", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          name,
          email,
          password,
        }),
      });

      const data = await res.json();

      if (!res.ok) {
        throw new Error(data.message || "Signup failed");
      }

      console.log("USER CREATED:", data);

      setName("");
      setEmail("");
      setPassword("");

      getData();
    } catch (error: any) {
      console.log("SIGNUP ERROR:", error.message);
    }
  };

  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-gray-100 gap-6">

      {/* LOGOUT */}
      <button
        onClick={() => signOut({ callbackUrl: "/" })}
        className="absolute top-5 right-5 bg-red-600 text-white px-4 py-2 rounded-xl"
      >
        Log out
      </button>

      <h1 className="text-3xl font-bold">
        Welcome to Pinterest
      </h1>

    
      </div>
    
  );
}