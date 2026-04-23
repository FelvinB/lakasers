

"use client";

import { useState } from "react";
import { Eye, EyeOff } from "lucide-react";

export default function LoginModal() {
  const [showPassword, setShowPassword] = useState(false);

  return (
    <div className="bg-white w-full rounded-3xl p-6 sm:p-8 shadow-xl transition-all duration-300 scale-100 hover:scale-[1.01]">
      <div className="mx-auto w-[268px] px-[10px] space-y-2"> </div>
      
      {/* Logo */}
      <div className="flex justify-center mb-4">
        <div className="flex justify-center mb-4">
  <img
    src="/img/pinlogo.jpg"
    alt="logo"
    className="w-10 h-10 object-contain"
  />
</div>
</div>
      {/* Title */} 
     <h1 className="font-sans text-[32px] font-semibold tracking-[-1.2px] text-center">
  Log in to see more
</h1>

      {/* Email */}
      <div className="mb-4">
        <label className="text-sm">Email</label>
        <input
  type="email"
  placeholder="Email"
  className="w-full border rounded-2xl px-4 py-3 pr-4"
/>
      </div>

      {/* Password */}
      <div className="mb-2">
  <label className="text-xs mb-1 block">Password</label>

  <div className="relative">
    <input
      type={showPassword ? "text" : "password"}
      placeholder="Password"
     className="w-full border border-black-300 rounded-[16px] px-[16px] py-[12px] min-h-[48px]"
    />

    <button
      type="button"
      onClick={() => setShowPassword(!showPassword)}
      className="absolute right-3 top-1/2 -translate-y-1/2 text-black-500"
    >
      {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
    </button>
  </div>
</div>

      <p className="text-sm text-blue-600 mb-4 cursor-pointer">
        Forgot your password?
      </p>

      {/* Login */}
       <button className="w-full bg-[#e60023] text-white py-3 rounded-[16px] font-semibold  transition-all duration-100 ease-out hover:scale-[1.02] active:scale-[0.97] shadow-md hover:shadow-lg">
  Log in
</button>
      <p className="text-center my-4 text-black-500 font-semibold">OR</p>

      {/* Google */}
      <button className="w-full border black-gray-300 py-3 rounded-xl flex items-center justify-center gap-2 hover:bg-gray-100">
  <img src="/img/ggl.jpg" alt="google" className="w-5 h-5" />
  Continue with Google
</button>   
      {/* QR */}
    <button className="w-full border border-black-300 py-3 rounded-xl flex items-center justify-center gap-2 mt-2 hover:bg-gray-100">
  <img src="/img/qr.png" alt="facebook" className="w-5 h-5" />
  Continue with QR
</button>


      <p className="text-[11px] text-center text-gray-500 mt-4 leading-relaxed">
  By continuing, you agree to Pinterest's{" "}
  <span className="underline cursor-pointer">Terms of Service</span>{" "}
  and acknowledge you've read our{" "}
  <span className="underline cursor-pointer">Privacy Policy</span>.{" "}
  <span className="underline cursor-pointer">Notice at collection</span>.
</p>
     
    </div>
  );
}