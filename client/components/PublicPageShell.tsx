import type { ReactNode } from "react";
import { KineqHeroOrbitalBg } from "@/components/KineqHeroOrbitalBg";

interface PublicPageShellProps {
  children: ReactNode;
  maxWidth?: "4xl" | "5xl";
}

export function PublicPageShell({
  children,
  maxWidth = "4xl",
}: PublicPageShellProps) {
  const widthClass = maxWidth === "5xl" ? "max-w-5xl" : "max-w-4xl";

  return (
    <div className="relative min-h-screen w-full overflow-hidden bg-[#FAF9F5] px-4 pb-16 pt-28 text-black sm:px-6 sm:pt-32 md:pb-20">
      <KineqHeroOrbitalBg showOrbits={false} />
      <div
        className={`relative z-20 mx-auto w-full ${widthClass} rounded-3xl border-2 border-black bg-white/95 p-6 shadow-[8px_8px_0px_#000] backdrop-blur-sm sm:p-10 md:p-12`}
      >
        {children}
      </div>
    </div>
  );
}
