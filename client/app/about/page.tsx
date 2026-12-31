import Link from "next/link";
import { Bookmark, FolderOpen, Zap } from "lucide-react";
import RouteProtector from "@/middleware/routematcher";
import { PublicPageShell } from "@/components/PublicPageShell";
import { KineqZigzagSvg } from "@/components/KineqZigzagSvg";

const PILLARS = [
  {
    title: "Track faster",
    text: "Keep ongoing and watchlist items close with minimal clicks.",
    bg: "#FEF3C7",
    Icon: Bookmark,
  },
  {
    title: "Stay organized",
    text: "Move items into completed folders and keep your history clean.",
    bg: "#FCE7F3",
    Icon: FolderOpen,
  },
  {
    title: "Lightweight by design",
    text: "Small UI, quick actions, and a focused experience across devices.",
    bg: "#D1FAE5",
    Icon: Zap,
  },
] as const;

export default function AboutPage() {
  return (
    <PublicPageShell maxWidth="5xl">
      <RouteProtector />
      <div className="flex flex-wrap items-center justify-between gap-3">
        <span className="inline-block rounded-full border-2 border-black bg-[#FEF3C7] px-3.5 py-1 font-mono text-xs font-bold tracking-[0.22em] text-black uppercase shadow-[2px_2px_0px_#000]">
          ✦ About Kineq
        </span>
        <span className="font-mono text-xs font-medium text-black/55">
          Simple · Manual · Yours
        </span>
      </div>

      <h1 className="mt-5 text-4xl font-black tracking-tight text-black md:text-5xl">
        A calmer way to track what you are watching.
      </h1>
      <div className="mt-2">
        <KineqZigzagSvg />
      </div>

      <p className="mt-4 max-w-3xl text-base leading-7 text-gray-700 md:text-lg">
        Kineq helps you organize ongoing shows, watchlists, and completed
        folders without the clutter of a heavy streaming dashboard. It is built
        for people who want a fast, personal, and simple space to keep track of
        every K-drama, anime, Hollywood series, or movie episode.
      </p>

      <p className="mt-5 text-base font-bold text-black md:text-lg">
        Made for tracking anything you watch
      </p>

      <div className="mt-9 grid gap-4 md:grid-cols-3">
        {PILLARS.map(({ title, text, bg, Icon }) => (
          <div
            key={title}
            className="rounded-2xl border-2 border-black p-5 shadow-[4px_4px_0px_#000]"
            style={{ backgroundColor: bg }}
          >
            <div className="inline-flex h-10 w-10 items-center justify-center rounded-xl border-2 border-black bg-white shadow-[2px_2px_0px_#000]">
              <Icon className="h-5 w-5 text-black" strokeWidth={2.2} />
            </div>
            <h2 className="mt-4 text-xl font-black tracking-tight text-black">
              {title}
            </h2>
            <p className="mt-2 text-sm leading-6 text-gray-800">{text}</p>
          </div>
        ))}
      </div>

      <div className="mt-10 flex flex-wrap gap-3 border-t-2 border-dashed border-black/15 pt-8">
        <Link
          href="/watchlist"
          className="rounded-2xl border-2 border-black bg-black px-6 py-3.5 font-bold text-white shadow-[4px_4px_0px_#555] transition-transform hover:translate-x-[2px] hover:translate-y-[2px] hover:shadow-[2px_2px_0px_#555]"
        >
          Go to watchlist
        </Link>
        <Link
          href="/"
          className="rounded-2xl border-2 border-black bg-[#FAF9F5] px-6 py-3.5 font-bold text-black shadow-[4px_4px_0px_#000] transition-transform hover:translate-x-[2px] hover:translate-y-[2px] hover:bg-[#FEF3C7] hover:shadow-[2px_2px_0px_#000]"
        >
          Back home
        </Link>
      </div>
    </PublicPageShell>
  );
}
