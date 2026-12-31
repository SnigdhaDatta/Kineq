"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { UserMenu } from "./user-menu";

const HERO_HEADER_ROUTES = new Set([
  "/",
  "/about",
  "/howitworks",
  "/feedback",
  "/privacy",
  "/terms",
  "/login",
  "/signup",
  "/forget-password",
]);

export default function Header() {
  const pathname = usePathname();
  const usesHeroHeader = HERO_HEADER_ROUTES.has(pathname);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const positionClass = usesHeroHeader
    ? "fixed inset-x-0 top-0"
    : "sticky top-0";
  const visualClass = usesHeroHeader
    ? scrolled
      ? "border-black bg-[#FAF9F5]/92 backdrop-blur-lg shadow-[0_3px_0_rgba(0,0,0,0.06)]"
      : "border-transparent bg-transparent backdrop-blur-none"
    : "border-black bg-[#FAF9F5]/92 backdrop-blur-lg";

  return (
    <header
      className={`${positionClass} z-50 w-full border-b-2 transition-all duration-200 ${visualClass}`}
    >
      <div className="mx-auto grid max-w-[1280px] grid-cols-[auto_1fr_auto] items-center gap-3 px-3 py-3 sm:px-6 sm:py-3.5">
        {/* Brand */}
        <Link href="/" className="flex min-w-0 shrink items-center gap-2">
          <Image
            src="https://img.icons8.com/doodle/48/film-reel--v1.png"
            alt="Kineq logo"
            width={34}
            height={34}
            className="rounded-full border-2 border-black bg-white p-0.5 shadow-[2px_2px_0px_#000]"
            priority
          />
          <span className="font-sans text-lg font-black tracking-tight text-black sm:text-2xl">
            Kineq
          </span>
        </Link>

        {/* Center Editorial Navigation Pill Strip (Desktop) */}
        <nav
          aria-label="Primary navigation"
          className="hidden justify-self-center md:flex"
        >
          <div
            className={`inline-flex items-center gap-1 rounded-full border-2 border-black p-1 transition-all duration-200 ${
              usesHeroHeader && !scrolled
                ? "bg-white/75 backdrop-blur-md shadow-[2px_2px_0px_#000]"
                : "bg-white shadow-[3px_3px_0px_#000]"
            }`}
          >
            <Link
              href="/#road-features"
              className="rounded-full px-3.5 py-1 font-mono text-xs font-bold text-black transition-colors hover:bg-[#FEF3C7]"
            >
              Features
            </Link>
            <Link
              href="/howitworks"
              className="rounded-full px-3.5 py-1 font-mono text-xs font-bold text-black transition-colors hover:bg-[#FCE7F3]"
            >
              How It Works
            </Link>
            <Link
              href="/about"
              className="rounded-full px-3.5 py-1 font-mono text-xs font-bold text-black transition-colors hover:bg-[#D1FAE5]"
            >
              About
            </Link>
          </div>
        </nav>

        <div className="md:hidden" />

        {/* User Menu */}
        <UserMenu />
      </div>
    </header>
  );
}
