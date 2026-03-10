import { useEffect, useState } from "react";
import logo from "@/assets/FB_IMG_1767617453285.png";

const Preloader = ({ onComplete }: { onComplete: () => void }) => {
  const [phase, setPhase] = useState<"loading" | "fading">("loading");

  useEffect(() => {
    const timer = setTimeout(() => {
      setPhase("fading");
      setTimeout(onComplete, 600);
    }, 2800);

    return () => clearTimeout(timer);
  }, [onComplete]);

  return (
    <div
      className={`fixed inset-0 z-[100] flex items-center justify-center bg-primary transition-opacity duration-600 ${
        phase === "fading" ? "opacity-0 pointer-events-none" : "opacity-100"
      }`}
    >
      <div className="flex flex-col items-center space-y-8">
        {/* Spinning ring + logo */}
        <div className="relative w-36 h-36 flex items-center justify-center">
          {/* Outer spinning ring */}
          <div className="absolute inset-0 rounded-full border-4 animate-ring-spin" />
          {/* Inner glow ring */}
          <div className="absolute inset-2 rounded-full border-2 border-white/10" />
          {/* Logo */}
          <img
            src={logo}
            alt="BCSI Logo"
            className="h-20 w-20 object-contain animate-logo-in animate-logo-pulse drop-shadow-lg"
          />
        </div>

        {/* School name */}
        <div className="text-center text-primary-foreground space-y-1 animate-fade-in">
          <h2 className="font-serif font-bold text-xl tracking-wider">
            Binmaley Catholic School Inc.
          </h2>
          <p className="text-xs uppercase tracking-[0.3em] opacity-70">
            Senior High School Department
          </p>
        </div>

        {/* Loading bar */}
        <div className="h-1 w-52 bg-white/15 rounded-full overflow-hidden">
          <div
            className="h-full rounded-full"
            style={{
              background: "linear-gradient(90deg, hsl(var(--accent)), hsl(var(--primary-foreground)))",
              animation: "loadingBar 2.5s ease-in-out forwards",
            }}
          />
        </div>
      </div>
    </div>
  );
};

export default Preloader;
