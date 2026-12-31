"use client";

import { useEffect } from "react";
import {
  playKineqSound,
  unlockKineqAudio,
  type KineqSoundKind,
} from "@/lib/kineq-sounds";

const INTERACTIVE_SELECTOR =
  'button, a, [role="button"], summary, input, select, textarea, label, [data-sound], .cursor-pointer';

export function KineqSoundProvider() {
  useEffect(() => {
    const handleUnlock = () => {
      unlockKineqAudio();
    };

    const handleGlobalClick = (event: MouseEvent) => {
      if (!event.isTrusted) return;
      if (!(event.target instanceof Element)) return;

      const explicitSoundNode = event.target.closest("[data-sound]");
      if (explicitSoundNode) {
        const soundName = explicitSoundNode.getAttribute(
          "data-sound",
        ) as KineqSoundKind | null;
        if (soundName) {
          playKineqSound(soundName);
          return;
        }
      }

      const interactive = event.target.closest(INTERACTIVE_SELECTOR);
      if (!interactive) {
        // Skip silent text selection drags, play gentle pebble tap on general page clicks
        const selected = window.getSelection()?.toString();
        if (!selected) {
          playKineqSound("tap");
        }
        return;
      }

      if (
        interactive instanceof HTMLButtonElement &&
        interactive.disabled
      ) {
        return;
      }
      if (interactive.getAttribute("aria-disabled") === "true") {
        return;
      }

      const tag = interactive.tagName.toLowerCase();

      if (tag === "input") {
        const inputType = (interactive as HTMLInputElement).type;
        if (inputType === "checkbox" || inputType === "radio") {
          playKineqSound("toggle");
          return;
        }
        if (inputType === "submit" || inputType === "button") {
          playKineqSound("chime");
          return;
        }
        playKineqSound("tap");
        return;
      }

      if (tag === "textarea" || tag === "select") {
        playKineqSound("tap");
        return;
      }

      if (tag === "button") {
        const typeAttr = interactive.getAttribute("type");
        if (typeAttr === "submit") {
          playKineqSound("chime");
          return;
        }
        playKineqSound("pop");
        return;
      }

      if (tag === "a") {
        playKineqSound("bubble");
        return;
      }

      playKineqSound("pop");
    };

    window.addEventListener("pointerdown", handleUnlock, {
      capture: true,
      passive: true,
    });
    window.addEventListener("touchstart", handleUnlock, {
      capture: true,
      passive: true,
    });
    window.addEventListener("keydown", handleUnlock, {
      capture: true,
      passive: true,
    });
    window.addEventListener("click", handleGlobalClick, { capture: true });

    return () => {
      window.removeEventListener("pointerdown", handleUnlock, {
        capture: true,
      });
      window.removeEventListener("touchstart", handleUnlock, {
        capture: true,
      });
      window.removeEventListener("keydown", handleUnlock, {
        capture: true,
      });
      window.removeEventListener("click", handleGlobalClick, { capture: true });
    };
  }, []);

  return null;
}
