"use client";
import { useEffect } from "react";
import { motion, stagger, useAnimate } from "motion/react";
import { cn } from "@/lib/utils";
import { usePrefersReducedMotion } from "@/lib/use-prefers-reduced-motion";

/**
 * Aceternity TextGenerateEffect, vendored from ui.aceternity.com —
 * with W3 edits so it can be the hero headline reveal:
 * - Renders inline `span`s (not a block `div` with hardcoded
 *   `text-black text-2xl font-bold`), so it inherits the hero H1's
 *   Fraunces styling and can sit inside the `<h1>`.
 * - `start` gates the animation on the loader handoff; `delay` /
 *   `staggerDelay` sequence the two headline fragments.
 * - Under `prefers-reduced-motion` words render fully visible, no
 *   blur, no animation.
 */
export const TextGenerateEffect = ({
  words,
  className,
  filter = true,
  duration = 0.5,
  delay = 0,
  staggerDelay = 0.12,
  start = true,
}: {
  words: string;
  className?: string;
  filter?: boolean;
  duration?: number;
  delay?: number;
  staggerDelay?: number;
  start?: boolean;
}) => {
  const [scope, animate] = useAnimate();
  const reduced = usePrefersReducedMotion();
  const wordsArray = words.split(" ");

  useEffect(() => {
    if (!start) return;
    if (reduced) {
      animate("span", { opacity: 1, filter: "none" }, { duration: 0 });
      return;
    }
    animate(
      "span",
      {
        opacity: 1,
        filter: filter ? "blur(0px)" : "none",
      },
      {
        duration: duration ? duration : 1,
        delay: stagger(staggerDelay, { startDelay: delay }),
      }
    );
    // Re-run when the loader handoff flips `start` to true.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [start, reduced]);

  return (
    <span className={cn("inline", className)}>
      <motion.span ref={scope} className="inline">
        {wordsArray.map((word, idx) => {
          return (
            <motion.span
              key={word + idx}
              className={reduced || !start ? "opacity-100" : "opacity-0"}
              style={{
                filter: filter && !reduced ? "blur(10px)" : "none",
              }}
            >
              {word}{" "}
            </motion.span>
          );
        })}
      </motion.span>
    </span>
  );
};
