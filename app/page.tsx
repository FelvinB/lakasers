"use client";

import { useState } from "react";
import LoginModal from "./components/LoginModal";

export default function Page() {
  const [showLogin, setShowLogin] = useState(true);

  return (
    <main className="relative min-h-screen">

      {/* Overlay */}
      <div className="absolute inset-0 bg-black/40"></div>

      {/* Modal */}
      {showLogin && (
        <div className="relative z-10 w-full max-w-[480px] mx-auto px-6">
          <LoginModal onClose={() => setShowLogin(false)} />
        </div>
      )}

    </main>
  );
}