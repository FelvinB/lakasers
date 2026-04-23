import Image from "next/image";
import LoginModal from "./components/LoginModal";

export default function Home() {
  return (
    <main className="relative min-h-screen flex items-center justify-center">

      {/* Background */}
      <div className="absolute inset-0">
        <Image
          src="/img/webg.jpg"
          alt="background"
          fill
          className="object-cover"
        />
      </div>

      {/* Overlay */}
      <div className="absolute inset-0 bg-black/40"></div>

      {/* Modal */}
     <div className="relative z-10 w-full max-w-[480px] mx-auto px-6">
        <LoginModal />
      </div>

    </main>
  );
}