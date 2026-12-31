import RouteProtector from "@/middleware/routematcher";
import { PublicPageShell } from "@/components/PublicPageShell";
import { KineqZigzagSvg } from "@/components/KineqZigzagSvg";
import { FeedbackComposer } from "@/components/FeedbackComposer";

const PROMPTS = [
  { text: "What page or action felt confusing", bg: "#FEF3C7" },
  { text: "What you wanted to do instead", bg: "#FCE7F3" },
  { text: "Any browser or device issue you noticed", bg: "#EDE9FE" },
  { text: "Any more features you want to see in the app", bg: "#D1FAE5" },
  { text: "Your overall experience using the app", bg: "#FEF3C7" },
  {
    text: "A rating for the app and why you gave it that score",
    bg: "#FCE7F3",
  },
] as const;

export default function FeedbackPage() {
  return (
    <PublicPageShell maxWidth="4xl">
      <RouteProtector />
      <span className="inline-block rounded-full border-2 border-black bg-[#FCE7F3] px-3.5 py-1 font-mono text-xs font-bold tracking-[0.22em] text-black uppercase shadow-[2px_2px_0px_#000]">
        ✦ Feedback
      </span>
      <h1 className="mt-5 text-4xl font-black tracking-tight text-black md:text-5xl">
        Tell us what should feel better.
      </h1>
      <div className="mt-2">
        <KineqZigzagSvg />
      </div>

      <p className="mt-4 max-w-2xl text-base leading-7 text-gray-700 md:text-lg">
        If something feels slow, confusing, or missing, send your thoughts. This
        page is a simple entry point for feedback while the product stays
        lightweight.
      </p>

      <FeedbackComposer />

      <div className="mt-10 border-t-2 border-dashed border-black/15 pt-8">
        <h2 className="text-xl font-black tracking-tight text-black">
          What to share
        </h2>
        <div className="mt-4 grid gap-3 sm:grid-cols-2">
          {PROMPTS.map((item, idx) => (
            <div
              key={item.text}
              className="flex items-start gap-3 rounded-2xl border-2 border-black bg-white p-4 shadow-[3px_3px_0px_#000]"
            >
              <span
                className="mt-0.5 inline-flex h-6 w-6 shrink-0 items-center justify-center rounded-lg border-2 border-black font-mono text-[11px] font-bold text-black"
                style={{ backgroundColor: item.bg }}
              >
                {idx + 1}
              </span>
              <p className="text-sm leading-6 text-gray-800">{item.text}</p>
            </div>
          ))}
        </div>
      </div>
    </PublicPageShell>
  );
}
