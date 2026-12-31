import Link from "next/link";
import { Clock, Database, KeyRound, ShieldCheck } from "lucide-react";
import RouteProtector from "@/middleware/routematcher";
import { PublicPageShell } from "@/components/PublicPageShell";
import { KineqZigzagSvg } from "@/components/KineqZigzagSvg";

const PRIVACY_ITEMS = [
  {
    title: "What we store",
    text: "Account details, session tokens, and the data you add inside the app.",
    bg: "#FEF3C7",
    Icon: Database,
  },
  {
    title: "Why we store it",
    text: "To make login, sync, Redis cache, and your personal watch tracking work.",
    bg: "#EDE9FE",
    Icon: KeyRound,
  },
  {
    title: "What we do not do",
    text: "We do not sell your data or use it for unrelated advertising purposes.",
    bg: "#D1FAE5",
    Icon: ShieldCheck,
  },
  {
    title: "Cache note",
    text: "Short-lived Redis cache entries may expire automatically to improve performance.",
    bg: "#FCE7F3",
    Icon: Clock,
  },
] as const;

export default function PrivacyPage() {
  return (
    <PublicPageShell maxWidth="4xl">
      <RouteProtector />
      <span className="inline-block rounded-full border-2 border-black bg-[#EDE9FE] px-3.5 py-1 font-mono text-xs font-bold tracking-[0.22em] text-black uppercase shadow-[2px_2px_0px_#000]">
        ✦ Privacy Policy
      </span>
      <h1 className="mt-5 text-4xl font-black tracking-tight text-black md:text-5xl">
        Your data stays under your control.
      </h1>
      <div className="mt-2">
        <KineqZigzagSvg />
      </div>

      <p className="mt-4 max-w-3xl text-base leading-7 text-gray-700 md:text-lg">
        Kineq stores account and app data only to keep your watchlists, ongoing
        items, completed folders, and authentication working. We do not sell
        personal data.
      </p>

      <div className="mt-9 grid gap-4 md:grid-cols-2">
        {PRIVACY_ITEMS.map(({ title, text, bg, Icon }) => (
          <div
            key={title}
            className="rounded-2xl border-2 border-black p-5 shadow-[4px_4px_0px_#000]"
            style={{ backgroundColor: bg }}
          >
            <div className="flex items-center gap-3">
              <span className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border-2 border-black bg-white shadow-[2px_2px_0px_#000]">
                <Icon className="h-4 w-4 text-black" strokeWidth={2.2} />
              </span>
              <h2 className="text-xl font-black tracking-tight text-black">
                {title}
              </h2>
            </div>
            <p className="mt-3 text-sm leading-6 text-gray-800">{text}</p>
          </div>
        ))}
      </div>

      <div className="mt-8 flex flex-wrap items-center justify-between gap-4 border-t-2 border-dashed border-black/15 pt-8">
        <div className="flex flex-wrap gap-3">
          <Link
            href="/"
            className="rounded-2xl border-2 border-black bg-black px-6 py-3.5 font-bold text-white shadow-[4px_4px_0px_#555] transition-transform hover:translate-x-[2px] hover:translate-y-[2px] hover:shadow-[2px_2px_0px_#555]"
          >
            Back home
          </Link>
          <Link
            href="/feedback"
            className="rounded-2xl border-2 border-black bg-[#FAF9F5] px-6 py-3.5 font-bold text-black shadow-[4px_4px_0px_#000] transition-transform hover:translate-x-[2px] hover:translate-y-[2px] hover:bg-[#FCE7F3] hover:shadow-[2px_2px_0px_#000]"
          >
            Give feedback
          </Link>
        </div>
        <span className="font-mono text-xs text-black/55">
          Zero ad selling · Personal watch tracking only
        </span>
      </div>
    </PublicPageShell>
  );
}
