"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import Image from "next/image";
import { motion, useReducedMotion } from "motion/react";
import {
  ArrowLeft,
  BotMessageSquare,
  CheckCircle2,
  ChevronUp,
  Copy,
  Facebook,
  Folder,
  Linkedin,
  LogOut,
  MoreVertical,
  Pause,
  Play,
  Plus,
  Search,
  Send,
  Share2,
  Twitter,
  X,
  XCircle,
} from "lucide-react";

type SectionTab = "watchlist" | "ongoing" | "completed";

interface WatchItem {
  id: string;
  name: string;
}

interface OngoingShow {
  id: string;
  name: string;
  episode: number;
}

interface CompletedFolder {
  id: string;
  name: string;
  items: { id: string; name: string }[];
}

interface ChatMsg {
  from: "bot" | "user";
  text: string;
}

const INITIAL_WATCHLIST: WatchItem[] = [
  { id: "w1", name: "Dune: Part Two" },
  { id: "w2", name: "Frieren" },
  { id: "w3", name: "My Demon" },
];

const INITIAL_ONGOING: OngoingShow[] = [
  { id: "o1", name: "Severance S2", episode: 6 },
  { id: "o2", name: "Demon Slayer S4", episode: 8 },
];

const INITIAL_FOLDERS: CompletedFolder[] = [
  {
    id: "f1",
    name: "Hollywood & Drama",
    items: [
      { id: "c1", name: "Interstellar" },
      { id: "c2", name: "Goblin" },
      { id: "c3", name: "The Bear" },
    ],
  },
  {
    id: "f2",
    name: "Anime Vault",
    items: [
      { id: "c4", name: "Attack on Titan" },
      { id: "c5", name: "Haikyuu!!" },
      { id: "c6", name: "Fullmetal Alchemist" },
    ],
  },
  {
    id: "f3",
    name: "Rewatched",
    items: [
      { id: "c7", name: "The Dark Knight" },
      { id: "c8", name: "Hospital Playlist" },
    ],
  },
];

const INITIAL_CHAT: ChatMsg[] = [
  {
    from: "bot",
    text: "Hi! Ask about films, series, Asian dramas, or anime for your next favorite watch!",
  },
];

const TOUR_SCENES = [
  { id: 0, label: "Watchlist" },
  { id: 1, label: "Ongoing" },
  { id: 2, label: "Folders" },
  { id: 3, label: "Share" },
  { id: 4, label: "AI Buddy" },
] as const;

function ZigzagUnderline() {
  return (
    <svg
      width="60"
      height="8"
      viewBox="0 0 60 8"
      className="-mt-1"
      aria-hidden="true"
    >
      <polyline
        points="0,6 8,2 16,6 24,2 32,6 40,2 48,6 56,2"
        fill="none"
        stroke="black"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function TourShareModal({
  url,
  open,
  copied,
}: {
  url: string;
  open: boolean;
  copied: boolean;
}) {
  if (!open) return null;

  return (
    <div className="absolute inset-0 z-40 flex items-center justify-center bg-black/30 p-4">
      <div className="relative flex w-full max-w-xs flex-col gap-4 rounded-2xl border-2 border-black bg-white p-5 font-sans shadow-2xl">
        <span
          data-tour="share-close-btn"
          className="absolute right-3 top-3 rounded-full border-2 border-black bg-white p-1 text-black"
        >
          <X className="h-4 w-4" />
        </span>
        <div className="flex flex-col gap-2">
          <span className="font-sans text-xs text-black/60">Share Link</span>
          <div className="flex items-center gap-2 rounded-lg border-2 border-black bg-white px-3 py-2">
            <span className="flex-1 truncate font-sans text-xs text-black">
              {url}
            </span>
            <span
              data-tour="share-copy-btn"
              className={`rounded border-2 border-black p-1 transition-colors ${
                copied ? "bg-black text-white" : "text-black"
              }`}
            >
              <Copy className="h-3.5 w-3.5" />
            </span>
            {copied ? (
              <span className="ml-1 text-xs font-bold text-black">Copied!</span>
            ) : null}
          </div>
        </div>
        <div className="mt-1 flex justify-center gap-3">
          <span className="rounded-full border-2 border-black p-2 text-black">
            <Twitter className="h-4 w-4" />
          </span>
          <span className="rounded-full border-2 border-black p-2 text-black">
            <Facebook className="h-4 w-4" />
          </span>
          <span className="rounded-full border-2 border-black p-2 text-black">
            <Linkedin className="h-4 w-4" />
          </span>
        </div>
      </div>
    </div>
  );
}

export function KineqHeroInteractiveMockup() {
  const prefersReduced = useReducedMotion();
  const frameRef = useRef<HTMLDivElement>(null);

  const [isPlaying, setIsPlaying] = useState(true);
  const [sceneIdx, setSceneIdx] = useState(0);
  const [runCycle, setRunCycle] = useState(0);

  /* Authentic inside-Kineq UI states driven by the automated video tour */
  const [tab, setTab] = useState<SectionTab>("watchlist");
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const [watchlist, setWatchlist] = useState<WatchItem[]>(INITIAL_WATCHLIST);
  const [ongoing, setOngoing] = useState<OngoingShow[]>(INITIAL_ONGOING);
  const [folders, setFolders] = useState<CompletedFolder[]>(INITIAL_FOLDERS);
  const [openFolderId, setOpenFolderId] = useState<string | null>(null);

  const [addingMode, setAddingMode] = useState(false);
  const [typedAddName, setTypedAddName] = useState("");
  const [openMenuId, setOpenMenuId] = useState<string | null>(null);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [editEpValue, setEditEpValue] = useState("1");

  const [shareOpen, setShareOpen] = useState(false);
  const [shareCopied, setShareCopied] = useState(false);

  const [chatOpen, setChatOpen] = useState(false);
  const [chatMessages, setChatMessages] = useState<ChatMsg[]>(INITIAL_CHAT);
  const [typedChat, setTypedChat] = useState("");

  const [toastMsg, setToastMsg] = useState<string | null>(null);

  /* Virtual animated cursor state */
  const [cursorPos, setCursorPos] = useState({ x: 380, y: 220 });
  const [cursorVisible, setCursorVisible] = useState(false);
  const [clickRippleKey, setClickRippleKey] = useState(0);

  const resetToScene = useCallback((targetScene: number) => {
    setCursorVisible(false);
    setDropdownOpen(false);
    setAddingMode(false);
    setTypedAddName("");
    setOpenMenuId(null);
    setEditingId(null);
    setEditEpValue("1");
    setShareOpen(false);
    setShareCopied(false);
    setChatOpen(false);
    setChatMessages(INITIAL_CHAT);
    setTypedChat("");
    setToastMsg(null);

    if (targetScene === 0) {
      setTab("watchlist");
      setWatchlist(INITIAL_WATCHLIST);
      setOngoing(INITIAL_ONGOING);
      setFolders(INITIAL_FOLDERS);
      setOpenFolderId(null);
      setSceneIdx(0);
    } else if (targetScene === 1) {
      setTab("ongoing");
      setWatchlist(INITIAL_WATCHLIST);
      setOngoing([
        { id: "lovely", name: "Lovely Runner", episode: 1 },
        ...INITIAL_ONGOING,
      ]);
      setFolders(INITIAL_FOLDERS);
      setOpenFolderId(null);
      setSceneIdx(1);
    } else if (targetScene === 2) {
      setTab("completed");
      setWatchlist(INITIAL_WATCHLIST);
      setOngoing([
        { id: "lovely", name: "Lovely Runner", episode: 8 },
        ...INITIAL_ONGOING,
      ]);
      setFolders(INITIAL_FOLDERS);
      setOpenFolderId(null);
      setSceneIdx(2);
    } else if (targetScene === 3) {
      setTab("completed");
      setOpenFolderId("f1");
      setFolders([
        { id: "f-new", name: "2026 Favorites", items: [] },
        ...INITIAL_FOLDERS,
      ]);
      setShareOpen(true);
      setSceneIdx(3);
    } else {
      setTab("completed");
      setOpenFolderId("f1");
      setFolders([
        { id: "f-new", name: "2026 Favorites", items: [] },
        ...INITIAL_FOLDERS,
      ]);
      setChatOpen(true);
      setChatMessages([
        ...INITIAL_CHAT,
        { from: "user", text: "After Goblin?" },
        {
          from: "bot",
          text: "Try Alchemy of Souls or Tale of the Nine Tailed for that same magic & romance!",
        },
      ]);
      setSceneIdx(4);
    }
  }, []);

  const moveCursorTo = useCallback((tourId: string) => {
    const container = frameRef.current;
    if (!container) return;
    const el = container.querySelector<HTMLElement>(`[data-tour="${tourId}"]`);
    if (!el) return;
    const box = container.getBoundingClientRect();
    const rect = el.getBoundingClientRect();
    setCursorVisible(true);
    setCursorPos({
      x: rect.left - box.left + rect.width * 0.55,
      y: rect.top - box.top + rect.height * 0.55,
    });
  }, []);

  const triggerClick = useCallback(() => {
    setClickRippleKey((k) => k + 1);
  }, []);

  useEffect(() => {
    if (prefersReduced || !isPlaying) return;

    let cancelled = false;
    const timers: number[] = [];

    const wait = (ms: number) =>
      new Promise<void>((resolve) => {
        const id = window.setTimeout(() => resolve(), ms);
        timers.push(id);
      });

    const typeText = async (
      text: string,
      setter: (val: string) => void,
      speedMs = 58,
    ) => {
      for (let i = 1; i <= text.length; i += 1) {
        if (cancelled) return;
        setter(text.slice(0, i));
        await wait(speedMs);
      }
    };

    const runTour = async () => {
      while (!cancelled) {
        /* ── SCENE 1: Watchlist + Add Title ── */
        resetToScene(0);
        await wait(550);
        if (cancelled) return;

        moveCursorTo("add-btn");
        await wait(650);
        if (cancelled) return;
        triggerClick();
        setAddingMode(true);

        await wait(450);
        if (cancelled) return;
        moveCursorTo("add-name-input");
        await wait(450);
        if (cancelled) return;
        triggerClick();
        await typeText("Lovely Runner", setTypedAddName, 55);
        if (cancelled) return;

        await wait(250);
        moveCursorTo("add-submit-btn");
        await wait(550);
        if (cancelled) return;
        triggerClick();
        setAddingMode(false);
        setTypedAddName("");
        setWatchlist([
          { id: "lovely", name: "Lovely Runner" },
          ...INITIAL_WATCHLIST,
        ]);
        setToastMsg("Added to watchlist successfully!");

        /* ── Move Watchlist -> Ongoing & Switch via UserMenu ── */
        await wait(900);
        if (cancelled) return;
        setToastMsg(null);
        moveCursorTo("menu-lovely");
        await wait(550);
        if (cancelled) return;
        triggerClick();
        setOpenMenuId("lovely");

        await wait(450);
        if (cancelled) return;
        moveCursorTo("move-ongoing-btn");
        await wait(500);
        if (cancelled) return;
        triggerClick();
        setOpenMenuId(null);
        setWatchlist(INITIAL_WATCHLIST);
        setOngoing([
          { id: "lovely", name: "Lovely Runner", episode: 1 },
          ...INITIAL_ONGOING,
        ]);
        setToastMsg("Moved to ongoing");

        /* ── SCENE 2: Switch to Ongoing & Edit Episode ── */
        await wait(700);
        if (cancelled) return;
        setToastMsg(null);
        moveCursorTo("usermenu-tab-btn");
        await wait(550);
        if (cancelled) return;
        triggerClick();
        setDropdownOpen(true);

        await wait(420);
        if (cancelled) return;
        moveCursorTo("usermenu-opt-ongoing");
        await wait(500);
        if (cancelled) return;
        triggerClick();
        setDropdownOpen(false);
        setTab("ongoing");
        setSceneIdx(1);

        await wait(650);
        if (cancelled) return;
        moveCursorTo("menu-lovely");
        await wait(550);
        if (cancelled) return;
        triggerClick();
        setOpenMenuId("lovely");

        await wait(450);
        if (cancelled) return;
        moveCursorTo("edit-item-btn");
        await wait(500);
        if (cancelled) return;
        triggerClick();
        setOpenMenuId(null);
        setEditingId("lovely");
        setEditEpValue("1");

        await wait(450);
        if (cancelled) return;
        moveCursorTo("edit-ep-input");
        await wait(450);
        if (cancelled) return;
        triggerClick();
        setEditEpValue("8");

        await wait(420);
        if (cancelled) return;
        moveCursorTo("save-edit-btn");
        await wait(500);
        if (cancelled) return;
        triggerClick();
        setEditingId(null);
        setOngoing([
          { id: "lovely", name: "Lovely Runner", episode: 8 },
          ...INITIAL_ONGOING,
        ]);
        setToastMsg("Updated successfully");

        /* ── SCENE 3: Switch to Completed, Add Folder, Open Folder ── */
        await wait(800);
        if (cancelled) return;
        setToastMsg(null);
        moveCursorTo("usermenu-tab-btn");
        await wait(550);
        if (cancelled) return;
        triggerClick();
        setDropdownOpen(true);

        await wait(420);
        if (cancelled) return;
        moveCursorTo("usermenu-opt-completed");
        await wait(500);
        if (cancelled) return;
        triggerClick();
        setDropdownOpen(false);
        setTab("completed");
        setSceneIdx(2);

        await wait(600);
        if (cancelled) return;
        moveCursorTo("add-btn");
        await wait(550);
        if (cancelled) return;
        triggerClick();
        setAddingMode(true);

        await wait(450);
        if (cancelled) return;
        moveCursorTo("add-name-input");
        await wait(450);
        if (cancelled) return;
        triggerClick();
        await typeText("2026 Favorites", setTypedAddName, 55);
        if (cancelled) return;

        await wait(250);
        moveCursorTo("add-submit-btn");
        await wait(550);
        if (cancelled) return;
        triggerClick();
        setAddingMode(false);
        setTypedAddName("");
        setFolders([
          { id: "f-new", name: "2026 Favorites", items: [] },
          ...INITIAL_FOLDERS,
        ]);
        setToastMsg("Folder added successfully!");

        await wait(850);
        if (cancelled) return;
        setToastMsg(null);
        moveCursorTo("folder-f1");
        await wait(600);
        if (cancelled) return;
        triggerClick();
        setOpenFolderId("f1");

        /* ── SCENE 4: Share Folder Contents ── */
        await wait(850);
        if (cancelled) return;
        setSceneIdx(3);
        moveCursorTo("share-btn");
        await wait(550);
        if (cancelled) return;
        triggerClick();
        setShareOpen(true);

        await wait(650);
        if (cancelled) return;
        moveCursorTo("share-copy-btn");
        await wait(550);
        if (cancelled) return;
        triggerClick();
        setShareCopied(true);

        await wait(850);
        if (cancelled) return;
        moveCursorTo("share-close-btn");
        await wait(500);
        if (cancelled) return;
        triggerClick();
        setShareOpen(false);
        setShareCopied(false);

        /* ── SCENE 5: Ask AI Recommender ── */
        await wait(450);
        if (cancelled) return;
        setSceneIdx(4);
        moveCursorTo("chat-fab");
        await wait(600);
        if (cancelled) return;
        triggerClick();
        setChatOpen(true);

        await wait(500);
        if (cancelled) return;
        moveCursorTo("chat-input");
        await wait(450);
        if (cancelled) return;
        triggerClick();
        await typeText("After Goblin?", setTypedChat, 58);
        if (cancelled) return;

        await wait(250);
        moveCursorTo("chat-send-btn");
        await wait(500);
        if (cancelled) return;
        triggerClick();
        setTypedChat("");
        setChatMessages([
          ...INITIAL_CHAT,
          { from: "user", text: "After Goblin?" },
          {
            from: "bot",
            text: "Try Alchemy of Souls or Tale of the Nine Tailed for that same magic & romance!",
          },
        ]);

        await wait(2400);
        if (cancelled) return;
      }
    };

    runTour();

    return () => {
      cancelled = true;
      timers.forEach((id) => window.clearTimeout(id));
    };
  }, [
    isPlaying,
    prefersReduced,
    runCycle,
    moveCursorTo,
    resetToScene,
    triggerClick,
  ]);

  const activeFolder = folders.find((f) => f.id === openFolderId) ?? null;

  const routePreview =
    tab === "completed" && activeFolder
      ? `kin-eq.snowpie.me/completed/${activeFolder.name}`
      : `kin-eq.snowpie.me/${tab}`;

  const shareUrl = `https://kin-eq.snowpie.me/share/completed/${openFolderId ?? "f1"}/k9x2m`;

  return (
    <div className="relative z-20 mx-auto mt-7 w-full max-w-[1200px] px-4 min-[1200px]:px-0">
      {/* Video-like Product Tour Frame (HEAD clip-path retained on >= 1200px; clean full border below 1200px) */}
      <div className="relative z-20 mx-auto w-[calc(100%-48px)] max-w-[900px] pb-0 sm:w-[calc(100%-88px)] min-[1200px]:w-full min-[1200px]:[clip-path:polygon(0_0,102%_0,102%_calc(100%-10px),82%_calc(100%-5px),50%_calc(100%-20px),17%_calc(100%-34px),0_calc(100%-4px))]">
        <div
          ref={frameRef}
          className="relative overflow-hidden rounded-2xl border-2 border-black bg-white shadow-[6px_6px_0px_#000]"
        >
          {/* Browser Chrome + Video Tour Scrubber Bar */}
          <div className="flex flex-wrap items-center justify-between gap-2 border-b-2 border-black bg-[#FAF9F5] px-4 py-2">
            <div className="flex items-center gap-2">
              <span className="h-2.5 w-2.5 rounded-full border border-black bg-white" />
              <span className="h-2.5 w-2.5 rounded-full border border-black bg-white" />
              <span className="h-2.5 w-2.5 rounded-full border border-black bg-black" />
              <span className="ml-2 max-w-[190px] truncate rounded-md border border-black/30 bg-white px-2.5 py-0.5 font-mono text-[10px] font-bold text-gray-600 sm:max-w-none">
                {routePreview}
              </span>
            </div>

            <div className="flex items-center gap-2">
              {/* Scene progress pills */}
              <div
                className="hidden items-center gap-1 sm:flex"
                aria-label="Tour chapters"
              >
                {TOUR_SCENES.map((s) => (
                  <button
                    key={s.id}
                    type="button"
                    onClick={() => {
                      resetToScene(s.id);
                      setIsPlaying(false);
                    }}
                    className={`cursor-pointer rounded-full border px-2 py-0.5 font-mono text-[9.5px] font-bold transition-colors ${
                      sceneIdx === s.id
                        ? "border-black bg-black text-white"
                        : "border-black/25 bg-white text-black/65 hover:border-black"
                    }`}
                  >
                    {s.label}
                  </button>
                ))}
              </div>

              <button
                type="button"
                onClick={() => {
                  setIsPlaying((p) => {
                    if (!p) setRunCycle((c) => c + 1);
                    return !p;
                  });
                }}
                aria-label={
                  isPlaying ? "Pause product tour" : "Play product tour"
                }
                className="inline-flex cursor-pointer items-center gap-1 rounded-full border border-black bg-white px-2.5 py-0.5 font-mono text-[10px] font-bold text-black hover:bg-black hover:text-white"
              >
                {isPlaying ? (
                  <>
                    <Pause className="h-2.5 w-2.5" />
                    <span>Tour</span>
                  </>
                ) : (
                  <>
                    <Play className="h-2.5 w-2.5 fill-current" />
                    <span>Play</span>
                  </>
                )}
              </button>
            </div>
          </div>

          {/* Exact Internal NotificationBar Replica */}
          {toastMsg ? (
            <div className="pointer-events-none absolute left-1/2 top-12 z-50 w-[320px] max-w-[calc(100%-2rem)] -translate-x-1/2">
              <div className="rounded-xl border-2 border-green-500 bg-white text-green-600 shadow-lg">
                <div className="flex items-start gap-2.5 p-2.5">
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0" />
                  <p className="flex-1 font-mono text-xs leading-4">
                    {toastMsg}
                  </p>
                  <X className="h-3.5 w-3.5 shrink-0" />
                </div>
              </div>
            </div>
          ) : null}

          {/* Exact Internal Header Bar (matches components/header/index.tsx + user-menu.tsx) */}
          <div className="flex items-center justify-between gap-2 border-b-2 border-black bg-[#FAF9F5]/92 px-4 py-2.5 sm:px-5">
            <div className="flex items-center gap-2">
              <Image
                src="https://img.icons8.com/doodle/48/film-reel--v1.png"
                alt="Kineq logo"
                width={26}
                height={26}
                className="rounded-full border-2 border-black bg-white p-0.5 shadow-[2px_2px_0px_#000]"
              />
              <span className="font-sans text-base font-black tracking-tight text-black sm:text-lg">
                Kineq
              </span>
            </div>

            {/* Exact UserMenu: Tab Dropdown + Logout */}
            <div className="flex items-center gap-2">
              <div className="relative">
                <div
                  data-tour="usermenu-tab-btn"
                  className="flex min-w-[98px] items-center justify-center gap-1.5 rounded-xl border-2 border-black bg-white px-3 py-1 text-xs font-bold shadow-[2px_2px_0_0_rgba(0,0,0,0.9)]"
                >
                  <span className="capitalize">{tab}</span>
                  <span
                    className={`text-[10px] transition-transform ${
                      dropdownOpen ? "rotate-180" : ""
                    }`}
                  >
                    ▼
                  </span>
                </div>

                {dropdownOpen ? (
                  <div className="absolute left-1/2 z-30 mt-1.5 w-36 -translate-x-1/2 rounded-xl border-2 border-black bg-white shadow-lg">
                    {(["watchlist", "completed", "ongoing", "home"] as const)
                      .filter((t) => t !== tab)
                      .map((t) => (
                        <div
                          key={t}
                          data-tour={`usermenu-opt-${t}`}
                          className="px-3.5 py-2 text-left text-xs font-medium capitalize text-black hover:bg-gray-100"
                        >
                          {t}
                        </div>
                      ))}
                  </div>
                ) : null}
              </div>

              <div className="inline-flex items-center gap-1 rounded-xl border-2 border-black bg-white px-3 py-1 text-xs font-bold shadow-[2px_2px_0_0_rgba(0,0,0,0.9)]">
                <LogOut className="h-3 w-3" />
                <span>Logout</span>
              </div>
            </div>
          </div>

          {/* Exact Internal Page Area (bg-white, clean cards with NO images and NO hearts) */}
          <div className="pointer-events-none relative min-h-[340px] bg-white p-5 pb-14 text-left select-none lg:min-h-[410px] lg:pb-28">
            {/* Folder Name Heading inside completed/[fullname]/page.tsx */}
            {tab === "completed" && activeFolder && !addingMode ? (
              <div className="mb-4">
                <h3 className="break-all text-2xl font-bold text-gray-800">
                  {activeFolder.name}
                </h3>
              </div>
            ) : null}

            {addingMode ? (
              /* Exact /add page view */
              <div className="flex flex-col items-center py-2">
                <div className="mb-4 w-full max-w-md">
                  <span className="inline-flex items-center gap-1.5 rounded-xl border-2 border-black bg-white px-3.5 py-1.5 text-xs font-bold text-black shadow">
                    <ArrowLeft className="h-4 w-4" /> Back
                  </span>
                </div>

                <div className="flex w-full max-w-md flex-col gap-3 rounded-xl border-2 border-black bg-white p-5 shadow-2xl">
                  <h3 className="text-xl font-bold text-black">
                    {tab === "watchlist"
                      ? "Add to Watchlist"
                      : tab === "ongoing"
                        ? "Add to Ongoing"
                        : "Add Folder"}
                  </h3>
                  {tab !== "watchlist" ? <ZigzagUnderline /> : null}

                  <span className="font-mono text-xs font-bold text-black">
                    Name<span className="text-red-500">*</span>
                  </span>
                  <div
                    data-tour="add-name-input"
                    className="flex h-9 items-center rounded-xl border-2 border-black px-3.5 font-mono text-sm text-black"
                  >
                    {typedAddName ? (
                      <span>
                        {typedAddName}
                        <span className="ml-0.5 inline-block h-4 w-[1.5px] animate-pulse bg-black align-middle" />
                      </span>
                    ) : (
                      <span className="text-gray-300">
                        {tab === "completed"
                          ? "Folder Name"
                          : "Drama/Series Name"}
                      </span>
                    )}
                  </div>

                  <div
                    data-tour="add-submit-btn"
                    className="mt-1 rounded-xl border-2 border-black bg-black px-4 py-2 text-center text-sm font-bold text-white shadow-[4px_4px_0px_#555]"
                  >
                    {tab === "completed" ? "Add Folder" : "Add"}
                  </div>
                </div>
              </div>
            ) : (
              <>
                {/* Exact Add, Search, and Share Bar */}
                <div className="mb-6 flex flex-wrap items-center gap-3">
                  <div
                    data-tour="add-btn"
                    className="flex items-center gap-1.5 rounded-xl border-2 border-black bg-black px-4 py-2 text-sm font-bold text-white shadow"
                  >
                    <Plus className="h-4 w-4" />
                    <span>
                      {tab === "completed" && !activeFolder ? "Folder" : "Add"}
                    </span>
                  </div>

                  <div className="relative w-56 sm:w-64">
                    <div className="w-full truncate rounded-xl border-2 border-black bg-white px-3.5 py-2 pr-9 font-mono text-xs text-gray-300 sm:text-sm">
                      {tab === "completed" && !activeFolder
                        ? "Search folders..."
                        : tab === "completed" && activeFolder
                          ? `Search ${activeFolder.name}...`
                          : `Search ${tab}...`}
                    </div>
                    <Search className="absolute right-3 top-2.5 h-4 w-4 text-gray-400" />
                  </div>

                  {tab !== "completed" || activeFolder ? (
                    <div
                      data-tour="share-btn"
                      className="flex h-9 w-9 items-center justify-center rounded-full border-2 border-black bg-white text-black shadow"
                    >
                      <Share2 className="h-4 w-4" />
                    </div>
                  ) : null}
                </div>

                {/* WATCHLIST ITEMS (exact copy of watchlist/item.tsx: NO images, NO hearts) */}
                {tab === "watchlist" ? (
                  <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
                    {watchlist.map((item) => {
                      const menuOpen = openMenuId === item.id;
                      return (
                        <div
                          key={item.id}
                          className="relative flex flex-col gap-2 rounded-xl border-2 border-black bg-white p-4 shadow"
                        >
                          <div className="flex items-center justify-between gap-2">
                            <span className="text-base font-bold text-black">
                              {item.name}
                            </span>
                            <div className="relative shrink-0">
                              <span
                                data-tour={`menu-${item.id}`}
                                className="inline-flex text-gray-500"
                              >
                                <MoreVertical className="h-4 w-4" />
                              </span>
                              {menuOpen ? (
                                <div className="absolute right-0 z-30 mt-1 w-36 rounded-lg border-2 border-black bg-white shadow">
                                  <div className="px-3 py-1.5 text-xs text-black">
                                    Edit
                                  </div>
                                  <div
                                    data-tour="move-ongoing-btn"
                                    className="bg-gray-100 px-3 py-1.5 text-xs font-medium text-black"
                                  >
                                    Add to ongoing
                                  </div>
                                  <div className="px-3 py-1.5 text-xs text-red-600">
                                    Delete
                                  </div>
                                </div>
                              ) : null}
                            </div>
                          </div>
                        </div>
                      );
                    })}
                  </div>
                ) : null}

                {/* ONGOING ITEMS (exact copy of ongoing/item.tsx: NO images, NO hearts) */}
                {tab === "ongoing" ? (
                  <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
                    {ongoing.map((item) => {
                      const menuOpen = openMenuId === item.id;
                      const isEditing = editingId === item.id;
                      return (
                        <div
                          key={item.id}
                          className="relative flex flex-col gap-2 rounded-xl border-2 border-black bg-white p-4 shadow"
                        >
                          {isEditing ? (
                            <div className="flex w-full flex-wrap items-center gap-2">
                              <span className="flex-1 border-b-2 border-black bg-white px-1 text-base font-bold text-black">
                                {item.name}
                              </span>
                              <span
                                data-tour="edit-ep-input"
                                className="w-12 border-b-2 border-black bg-white px-1 text-sm font-bold text-black"
                              >
                                {editEpValue}
                              </span>
                              <span
                                data-tour="save-edit-btn"
                                className="inline-flex rounded-full bg-white p-0.5"
                              >
                                <CheckCircle2 className="h-5 w-5 text-green-500" />
                              </span>
                              <span className="inline-flex rounded-full bg-white p-0.5">
                                <XCircle className="h-5 w-5 text-gray-500" />
                              </span>
                            </div>
                          ) : (
                            <div className="flex items-center justify-between gap-2">
                              <div className="flex flex-col">
                                <span className="text-base font-bold text-black">
                                  {item.name}
                                </span>
                                <p className="text-xs text-gray-500">
                                  Episode: {item.episode}
                                </p>
                              </div>
                              <div className="relative shrink-0">
                                <span
                                  data-tour={`menu-${item.id}`}
                                  className="inline-flex text-gray-500"
                                >
                                  <MoreVertical className="h-4 w-4" />
                                </span>
                                {menuOpen ? (
                                  <div className="absolute right-0 z-30 mt-1 w-44 space-y-1 rounded-lg border-2 border-black bg-white p-1.5 shadow">
                                    <div
                                      data-tour="edit-item-btn"
                                      className="rounded bg-gray-100 px-2 py-1.5 text-xs font-medium text-black"
                                    >
                                      Edit
                                    </div>
                                    <div className="flex items-center justify-between rounded px-2 py-1.5 text-xs text-black">
                                      <span>Move to completed</span>
                                      <ChevronUp className="h-3.5 w-3.5" />
                                    </div>
                                    <div className="rounded px-2 py-1.5 text-xs text-red-600">
                                      Delete
                                    </div>
                                  </div>
                                ) : null}
                              </div>
                            </div>
                          )}
                        </div>
                      );
                    })}
                  </div>
                ) : null}

                {/* COMPLETED FOLDERS (exact copy of completed/item.tsx: Folder icon + name + MoreVertical) */}
                {tab === "completed" && !activeFolder ? (
                  <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
                    {folders.map((folder) => (
                      <div
                        key={folder.id}
                        data-tour={`folder-${folder.id}`}
                        className="relative flex flex-col gap-2 rounded-xl border-2 border-black bg-white p-4 shadow"
                      >
                        <div className="flex items-center justify-between gap-2">
                          <Folder className="mr-1 h-7 w-7 shrink-0 text-gray-400" />
                          <div className="min-w-0 flex-1">
                            <span className="block break-words text-base font-bold text-black">
                              {folder.name}
                            </span>
                          </div>
                          <MoreVertical className="h-4 w-4 shrink-0 text-gray-500" />
                        </div>
                      </div>
                    ))}
                  </div>
                ) : null}

                {/* COMPLETED FOLDER ITEMS (exact copy of completed/[fullname]/page.tsx: NO images, NO hearts) */}
                {tab === "completed" && activeFolder ? (
                  <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
                    {activeFolder.items.map((show) => (
                      <div
                        key={show.id}
                        className="relative flex flex-col gap-2 rounded-xl border-2 border-black bg-white p-4 shadow"
                      >
                        <div className="flex items-center justify-between gap-2">
                          <span className="text-base font-bold text-black">
                            {show.name}
                          </span>
                          <MoreVertical className="h-4 w-4 shrink-0 text-gray-500" />
                        </div>
                      </div>
                    ))}
                  </div>
                ) : null}
              </>
            )}

            {/* Floating ChatWidget & ChatWindow inside the live tour (exact match to ChatWidget.tsx + ChatWindow.tsx) */}
            {!chatOpen ? (
              <div className="absolute bottom-4 right-4 z-30 flex flex-col items-end gap-3 lg:bottom-20">
                <div className="float-soft relative w-[120px]">
                  <div className="glow-animate absolute -inset-[3px] rounded-2xl opacity-60 blur-[5px]" />
                  <div className="glow-animate relative rounded-2xl p-[1.5px]">
                    <div className="rounded-[14px] bg-white px-2.5 py-2.5">
                      <span className="block text-center font-mono text-[10px] font-bold leading-snug tracking-wide text-black">
                        Use me for recommendations
                      </span>
                    </div>
                  </div>
                  <span className="absolute -bottom-[7px] right-5 h-3.5 w-3.5 rotate-45 border-b border-r border-gray-200 bg-white" />
                </div>
                <div
                  data-tour="chat-fab"
                  className="flex items-center justify-center rounded-full bg-black p-3.5 text-white shadow-lg"
                >
                  <BotMessageSquare className="h-6 w-6" />
                </div>
              </div>
            ) : (
              <div className="absolute bottom-4 right-4 z-40 w-[310px] max-w-[calc(100%-2rem)] overflow-hidden rounded-2xl border-2 border-black bg-white shadow-2xl lg:bottom-20">
                <div className="flex items-center justify-between rounded-t-2xl border-b border-black bg-black/90 px-4 py-2.5">
                  <span className="text-base font-bold text-white">
                    Kineq Recommender
                  </span>
                  <X className="h-4 w-4 text-white" />
                </div>
                <div className="max-h-44 space-y-2 overflow-y-auto bg-white px-3.5 py-2.5">
                  {chatMessages.map((msg, idx) => (
                    <div
                      key={idx}
                      className={`flex ${
                        msg.from === "user" ? "justify-end" : "justify-start"
                      }`}
                    >
                      <div
                        className={`max-w-[82%] rounded-xl border-2 px-3 py-1.5 text-xs ${
                          msg.from === "user"
                            ? "border-black bg-black text-white"
                            : "border-yellow-400 bg-yellow-100 text-black"
                        }`}
                      >
                        {msg.text}
                      </div>
                    </div>
                  ))}
                </div>
                <div className="flex items-center gap-2 rounded-b-2xl border-t border-black bg-white px-3 py-2">
                  <div
                    data-tour="chat-input"
                    className="flex h-8 min-w-0 flex-1 items-center rounded-xl border-2 border-black bg-white px-2.5 text-xs text-black"
                  >
                    {typedChat ? (
                      <span>
                        {typedChat}
                        <span className="ml-0.5 inline-block h-3.5 w-[1.5px] animate-pulse bg-black align-middle" />
                      </span>
                    ) : (
                      <span className="text-gray-400">
                        Ask for recommendations...
                      </span>
                    )}
                  </div>
                  <div
                    data-tour="chat-send-btn"
                    className="rounded-xl border-2 border-black bg-black px-3 py-2 text-white"
                  >
                    <Send className="h-3.5 w-3.5" />
                  </div>
                </div>
              </div>
            )}
          </div>

          {/* Tour ShareModal */}
          <TourShareModal
            url={shareUrl}
            open={shareOpen}
            copied={shareCopied}
          />

          {/* Animated Product-Tour Cursor + Click Ripple */}
          {cursorVisible && !prefersReduced ? (
            <motion.div
              aria-hidden="true"
              animate={{ x: cursorPos.x, y: cursorPos.y }}
              transition={{
                type: "spring",
                stiffness: 185,
                damping: 24,
                mass: 0.7,
              }}
              className="pointer-events-none absolute left-0 top-0 z-[60]"
            >
              {clickRippleKey > 0 ? (
                <motion.span
                  key={clickRippleKey}
                  initial={{ scale: 0.3, opacity: 0.85 }}
                  animate={{ scale: 2.1, opacity: 0 }}
                  transition={{ duration: 0.45, ease: "easeOut" }}
                  className="absolute -left-3 -top-3 h-6 w-6 rounded-full border-2 border-black bg-[#FEF08A]/60"
                />
              ) : null}
              <svg
                width="22"
                height="24"
                viewBox="0 0 22 24"
                className="drop-shadow-[2px_2px_0px_rgba(0,0,0,0.35)]"
              >
                <path
                  d="M 2 2 L 2 19 L 6.8 14.8 L 10.2 22 L 13 20.6 L 9.6 13.5 L 16.5 13.5 Z"
                  fill="#000000"
                  stroke="#FFFFFF"
                  strokeWidth="1.8"
                  strokeLinejoin="round"
                />
              </svg>
            </motion.div>
          ) : null}
        </div>
      </div>

      {/* <= 1199px Snake Road Outlet: enters from right of screen, tucks beneath the z-20 preview card, then sweeps in an S-wave like the step curves into left rail (x=62) */}
      <svg
        aria-hidden="true"
        viewBox="0 0 1000 185"
        preserveAspectRatio="none"
        className="pointer-events-none relative z-10 ml-[62px] -mt-[36px] block h-[178px] w-[calc(100%-62px)] overflow-visible sm:-mt-[42px] sm:h-[195px] min-[1200px]:hidden"
      >
        <path
          d="M 1060 22 C 920 22, 840 92, 690 118 C 520 148, 360 72, 180 86 C 60 95, 0 120, 0 185 L 0 189"
          fill="none"
          stroke="#000000"
          strokeWidth="44"
          vectorEffect="non-scaling-stroke"
          strokeLinecap="butt"
        />
        <path
          d="M 1060 22 C 920 22, 840 92, 690 118 C 520 148, 360 72, 180 86 C 60 95, 0 120, 0 185 L 0 189"
          fill="none"
          stroke="#141414"
          strokeWidth="36"
          vectorEffect="non-scaling-stroke"
          strokeLinecap="butt"
        />
        <path
          d="M 1060 22 C 920 22, 840 92, 690 118 C 520 148, 360 72, 180 86 C 60 95, 0 120, 0 185 L 0 189"
          fill="none"
          stroke="rgba(255,255,255,0.28)"
          strokeWidth="2.4"
          vectorEffect="non-scaling-stroke"
          strokeDasharray="12 12"
        >
          {!prefersReduced && (
            <animate
              attributeName="stroke-dashoffset"
              from="0"
              to="-48"
              dur="1.6s"
              repeatCount="indefinite"
            />
          )}
        </path>
      </svg>

      {/* >= 1200px Round Snake Road retained from committed HEAD */}
      <svg
        aria-hidden="true"
        viewBox="0 0 1200 220"
        className="pointer-events-none relative z-30 hidden h-auto w-full overflow-visible min-[1200px]:-mt-[9.33%] min-[1200px]:block"
      >
        <defs>
          <path
            id="kineq-hero-spur"
            d="M 1056 -110 C 1168 -110, 1188 -30, 1168 38 S 990 144, 600 92 S 62 95, 62 220"
          />
        </defs>
        <use
          href="#kineq-hero-spur"
          fill="none"
          stroke="#000000"
          strokeWidth="44"
          strokeLinecap="butt"
        />
        <use
          href="#kineq-hero-spur"
          fill="none"
          stroke="#141414"
          strokeWidth="36"
          strokeLinecap="butt"
        />
        <use
          href="#kineq-hero-spur"
          fill="none"
          stroke="rgba(255,255,255,0.28)"
          strokeWidth="2.4"
          strokeDasharray="12 12"
        >
          {!prefersReduced && (
            <animate
              attributeName="stroke-dashoffset"
              from="0"
              to="-48"
              dur="1.6s"
              repeatCount="indefinite"
            />
          )}
        </use>
      </svg>
    </div>
  );
}
