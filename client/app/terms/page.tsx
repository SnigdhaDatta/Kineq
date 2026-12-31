import Link from "next/link";
import RouteProtector from "@/middleware/routematcher";
import { PublicPageShell } from "@/components/PublicPageShell";
import { KineqZigzagSvg } from "@/components/KineqZigzagSvg";

const TERMS_RULES = [
  {
    number: "01",
    title: "Accurate entries",
    text: "You are responsible for the accuracy of the data you add.",
    bg: "#FEF3C7",
  },
  {
    number: "02",
    title: "Respectful use",
    text: "Do not attempt to misuse, overload, or attack the application.",
    bg: "#FCE7F3",
  },
  {
    number: "03",
    title: "Personal access",
    text: "Account access is personal and should not be shared in a harmful way.",
    bg: "#EDE9FE",
  },
  {
    number: "04",
    title: "Evolving service",
    text: "We may update features, limits, or policies as the product evolves.",
    bg: "#D1FAE5",
  },
] as const;

export default function TermsPage() {
  return (
    <PublicPageShell maxWidth="4xl">
      <RouteProtector />
      <span className="inline-block rounded-full border-2 border-black bg-[#D1FAE5] px-3.5 py-1 font-mono text-xs font-bold tracking-[0.22em] text-black uppercase shadow-[2px_2px_0px_#000]">
        ✦ Terms of Use
      </span>
      <h1 className="mt-5 text-4xl font-black tracking-tight text-black md:text-5xl">
        A few simple rules for using Kineq.
      </h1>
      <div className="mt-2">
        <KineqZigzagSvg />
      </div>

      <p className="mt-4 max-w-3xl text-base leading-7 text-gray-700 md:text-lg">
        By using Kineq, you agree to use the app responsibly, keep your login
        details secure, and respect the intended use of the service.
      </p>

      <div className="mt-9 grid gap-4 md:grid-cols-2">
        {TERMS_RULES.map((rule) => (
          <div
            key={rule.number}
            className="rounded-2xl border-2 border-black bg-[#FAF9F5] p-5 shadow-[4px_4px_0px_#000]"
          >
            <div className="flex items-center gap-3">
              <span
                className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-xl border-2 border-black font-mono text-xs font-bold text-black shadow-[2px_2px_0px_#000]"
                style={{ backgroundColor: rule.bg }}
              >
                {rule.number}
              </span>
              <h2 className="text-lg font-black tracking-tight text-black">
                {rule.title}
              </h2>
            </div>
            <p className="mt-3 text-sm leading-6 text-gray-800">{rule.text}</p>
          </div>
        ))}
      </div>

      <div className="mt-10 flex flex-wrap gap-3 border-t-2 border-dashed border-black/15 pt-8">
        <Link
          href="/"
          className="rounded-2xl border-2 border-black bg-black px-6 py-3.5 font-bold text-white shadow-[4px_4px_0px_#555] transition-transform hover:translate-x-[2px] hover:translate-y-[2px] hover:shadow-[2px_2px_0px_#555]"
        >
          Back home
        </Link>
        <Link
          href="/about"
          className="rounded-2xl border-2 border-black bg-[#FAF9F5] px-6 py-3.5 font-bold text-black shadow-[4px_4px_0px_#000] transition-transform hover:translate-x-[2px] hover:translate-y-[2px] hover:bg-[#FEF3C7] hover:shadow-[2px_2px_0px_#000]"
        >
          About Kineq
        </Link>
      </div>
    </PublicPageShell>
  );
}
