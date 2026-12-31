"use client";

import { useEffect, useRef } from "react";
import { usePathname } from "next/navigation";
import { useReducedMotion } from "motion/react";

interface Spark {
  x: number;
  y: number;
  angle: number;
  color: string;
  startTime: number;
}

const PUBLIC_SPARK_ROUTES = new Set([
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

const SPARK_COUNT = 3;
const SPARK_SIZE = 12;
const SPARK_RADIUS = 24;
const SPARK_DURATION = 320;
const SPARK_LINE_WIDTH = 2.2;

function pickSparkColor(target: Element): string {
  let node: Element | null = target;
  while (node) {
    const bg = window.getComputedStyle(node).backgroundColor;
    const match = bg.match(/rgba?\((\d+),\s*(\d+),\s*(\d+)(?:,\s*([\d.]+))?\)/);
    if (match) {
      const alpha = match[4] !== undefined ? Number(match[4]) : 1;
      if (alpha > 0.25) {
        const r = Number(match[1]);
        const g = Number(match[2]);
        const b = Number(match[3]);
        const luminance = (0.299 * r + 0.587 * g + 0.114 * b) / 255;
        return luminance < 0.45 ? "#FEF3C7" : "#000000";
      }
    }
    node = node.parentElement;
  }
  return "#000000";
}

export function ClickSpark() {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const sparksRef = useRef<Spark[]>([]);
  const rafRef = useRef<number | null>(null);
  const angleOffsetRef = useRef(0);
  const pathname = usePathname();
  const prefersReduced = useReducedMotion();

  useEffect(() => {
    if (prefersReduced) return;
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.floor(window.innerWidth * dpr);
      canvas.height = Math.floor(window.innerHeight * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    resize();
    window.addEventListener("resize", resize, { passive: true });

    const draw = (now: number) => {
      ctx.clearRect(0, 0, window.innerWidth, window.innerHeight);

      const remaining: Spark[] = [];
      for (const spark of sparksRef.current) {
        const elapsed = now - spark.startTime;
        if (elapsed >= SPARK_DURATION) continue;
        remaining.push(spark);

        const progress = elapsed / SPARK_DURATION;
        const eased = progress * (2 - progress); // ease-out quad
        const distance = eased * SPARK_RADIUS;
        const lineLen = SPARK_SIZE * (1 - eased);

        if (lineLen <= 0.4) continue;

        const x1 = spark.x + distance * Math.cos(spark.angle);
        const y1 = spark.y + distance * Math.sin(spark.angle);
        const x2 = spark.x + (distance + lineLen) * Math.cos(spark.angle);
        const y2 = spark.y + (distance + lineLen) * Math.sin(spark.angle);

        ctx.strokeStyle = spark.color;
        ctx.lineWidth = SPARK_LINE_WIDTH;
        ctx.lineCap = "round";
        ctx.globalAlpha = 1 - progress * 0.65;
        ctx.beginPath();
        ctx.moveTo(x1, y1);
        ctx.lineTo(x2, y2);
        ctx.stroke();
      }
      ctx.globalAlpha = 1;
      sparksRef.current = remaining;

      if (remaining.length > 0) {
        rafRef.current = window.requestAnimationFrame(draw);
      } else {
        rafRef.current = null;
      }
    };

    const handleClick = (event: MouseEvent) => {
      if (!event.isTrusted) return;
      if (!(event.target instanceof Element)) return;
      if (event.clientX === 0 && event.clientY === 0) return; // ignore keyboard-triggered clicks

      const tag = event.target.tagName.toLowerCase();
      if (tag === "input" || tag === "textarea" || tag === "select") return;
      if (window.getSelection()?.toString()) return;

      const isPublic = PUBLIC_SPARK_ROUTES.has(pathname);
      if (!isPublic) {
        const isControl = event.target.closest(
          'button, a, [role="button"], [data-sound]',
        );
        if (!isControl) return;
      }

      const color = pickSparkColor(event.target);
      const now = performance.now();
      angleOffsetRef.current = (angleOffsetRef.current + 0.55) % (Math.PI * 2);
      const baseAngle = angleOffsetRef.current;

      for (let i = 0; i < SPARK_COUNT; i++) {
        sparksRef.current.push({
          x: event.clientX,
          y: event.clientY,
          angle: baseAngle + (2 * Math.PI * i) / SPARK_COUNT,
          color,
          startTime: now,
        });
      }

      if (rafRef.current === null) {
        rafRef.current = window.requestAnimationFrame(draw);
      }
    };

    window.addEventListener("click", handleClick, { capture: true });

    return () => {
      window.removeEventListener("resize", resize);
      window.removeEventListener("click", handleClick, { capture: true });
      if (rafRef.current !== null) {
        window.cancelAnimationFrame(rafRef.current);
      }
    };
  }, [pathname, prefersReduced]);

  if (prefersReduced) return null;

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-[60] h-full w-full"
    />
  );
}
