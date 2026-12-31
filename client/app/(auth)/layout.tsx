import type { Metadata } from "next";
import { KineqHeroOrbitalBg } from "@/components/KineqHeroOrbitalBg";

export const metadata: Metadata = {
  title: "Kineq",
  description:
    "Organize and track your Hollywood shows, anime, Asian dramas, and movies in your own creative way! Take full control over your watchlist with Kineq.",
};

export default function AuthLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <main className="relative min-h-screen w-full overflow-hidden bg-[#FAF9F5] px-4 pb-16 pt-14 sm:pt-16">
      <KineqHeroOrbitalBg showOrbits={false} />
      <div className="relative z-20">{children}</div>
    </main>
  );
}
