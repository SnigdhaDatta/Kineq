"use client";

import { useState } from "react";
import Link from "next/link";
import { Check, Copy, Mail } from "lucide-react";

const TOPICS = [
  { id: "ui", label: "Confusing UI", bg: "#FEF3C7" },
  { id: "feature", label: "Feature request", bg: "#FCE7F3" },
  { id: "bug", label: "Bug / browser issue", bg: "#EDE9FE" },
  { id: "love", label: "Overall review", bg: "#D1FAE5" },
] as const;

const RATINGS = ["5 / 5", "4 / 5", "3 / 5", "2 / 5", "1 / 5"] as const;

const SUPPORT_EMAIL = "support@kin-eq.snowpie.me";

export function FeedbackComposer() {
  const [selectedTopic, setSelectedTopic] = useState<string>("Feature request");
  const [selectedRating, setSelectedRating] = useState<string>("5 / 5");
  const [note, setNote] = useState("");
  const [copied, setCopied] = useState(false);

  const subject = encodeURIComponent(`Kineq Feedback — ${selectedTopic}`);
  const bodyLines = [
    `Topic: ${selectedTopic}`,
    `Rating: ${selectedRating}`,
    "",
    note.trim()
      ? note.trim()
      : "What felt confusing, what you expected, or what you'd like added:",
  ].join("\n");
  const mailtoHref = `mailto:${SUPPORT_EMAIL}?subject=${subject}&body=${encodeURIComponent(bodyLines)}`;

  async function handleCopyEmail() {
    try {
      await navigator.clipboard.writeText(SUPPORT_EMAIL);
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch {
      setCopied(false);
    }
  }

  return (
    <div className="mt-8 rounded-2xl border-2 border-black bg-[#FAF9F5] p-5 shadow-[4px_4px_0px_#000] sm:p-6">
      <div className="flex flex-col gap-5">
        <div>
          <p className="font-mono text-xs font-bold uppercase tracking-[0.18em] text-black/60">
            Pick a topic
          </p>
          <div className="mt-2.5 flex flex-wrap gap-2">
            {TOPICS.map((topic) => {
              const active = selectedTopic === topic.label;
              return (
                <button
                  key={topic.id}
                  type="button"
                  onClick={() => setSelectedTopic(topic.label)}
                  className="cursor-pointer rounded-xl border-2 border-black px-3.5 py-1.5 font-mono text-xs font-bold text-black transition-all duration-100"
                  style={{
                    backgroundColor: active ? topic.bg : "#FFFFFF",
                    boxShadow: active ? "2px 2px 0px #000" : "none",
                    transform: active ? "translate(-1px, -1px)" : "none",
                  }}
                >
                  {topic.label}
                </button>
              );
            })}
          </div>
        </div>

        <div>
          <p className="font-mono text-xs font-bold uppercase tracking-[0.18em] text-black/60">
            Quick score
          </p>
          <div className="mt-2.5 flex flex-wrap gap-2">
            {RATINGS.map((rating) => {
              const active = selectedRating === rating;
              return (
                <button
                  key={rating}
                  type="button"
                  onClick={() => setSelectedRating(rating)}
                  className={`cursor-pointer rounded-xl border-2 border-black px-3 py-1.5 font-mono text-xs font-bold transition-all duration-100 ${
                    active
                      ? "bg-black text-white shadow-[2px_2px_0px_#555]"
                      : "bg-white text-black hover:bg-[#FEF3C7]"
                  }`}
                >
                  {rating}
                </button>
              );
            })}
          </div>
        </div>

        <div>
          <label
            htmlFor="feedback-note"
            className="block font-mono text-xs font-bold uppercase tracking-[0.18em] text-black/60"
          >
            Short note (optional — pre-fills your email)
          </label>
          <textarea
            id="feedback-note"
            rows={3}
            value={note}
            onChange={(e) => setNote(e.target.value)}
            placeholder="e.g. Moving shows from Ongoing to Completed felt super fast, would love..."
            className="mt-2 w-full rounded-xl border-2 border-black bg-white px-4 py-3 font-mono text-sm text-black placeholder:text-black/35 focus:shadow-[3px_3px_0px_#000] focus:outline-none"
          />
        </div>

        <div className="flex flex-wrap items-center gap-3 pt-1">
          <a
            href={mailtoHref}
            data-sound="chime"
            className="inline-flex items-center gap-2 rounded-2xl border-2 border-black bg-black px-5 py-3.5 font-bold text-white shadow-[4px_4px_0px_#555] transition-transform hover:translate-x-[2px] hover:translate-y-[2px] hover:shadow-[2px_2px_0px_#555]"
          >
            <Mail className="h-4 w-4" />
            Email feedback
          </a>
          <button
            type="button"
            onClick={handleCopyEmail}
            data-sound="chime"
            className="inline-flex cursor-pointer items-center gap-2 rounded-2xl border-2 border-black bg-white px-4 py-3.5 font-mono text-xs font-bold text-black shadow-[4px_4px_0px_#000] transition-transform hover:translate-x-[2px] hover:translate-y-[2px] hover:bg-[#FEF3C7] hover:shadow-[2px_2px_0px_#000]"
          >
            {copied ? (
              <>
                <Check className="h-4 w-4 text-green-700" />
                Copied email
              </>
            ) : (
              <>
                <Copy className="h-4 w-4" />
                {SUPPORT_EMAIL}
              </>
            )}
          </button>
          <Link
            href="/"
            className="inline-flex items-center rounded-2xl border-2 border-black bg-white px-5 py-3.5 font-bold text-black shadow-[4px_4px_0px_#000] transition-transform hover:translate-x-[2px] hover:translate-y-[2px] hover:shadow-[2px_2px_0px_#000]"
          >
            Back home
          </Link>
        </div>
      </div>
    </div>
  );
}
