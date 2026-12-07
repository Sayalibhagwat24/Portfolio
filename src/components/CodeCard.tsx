"use client";

import { motion, type MotionStyle } from "motion/react";
import { useEffect, useRef, type Ref } from "react";
import { hero } from "@/data/portfolio";
import { usePrefersReducedMotion } from "@/lib/media";
import { useIntroDone } from "@/lib/intro";

type TokenKind = "keyword" | "plain" | "key" | "string" | "punct" | "success";
type Token = { text: string; kind: TokenKind };

const COLORS: Record<TokenKind, string> = {
  keyword: "text-lavender",
  plain: "text-text",
  key: "text-muted",
  string: "text-apricot",
  punct: "text-muted",
  success: "text-mint",
};

const str = (value: string, kind: TokenKind = "string"): Token => ({ text: `"${value}"`, kind });

const list = (items: readonly string[]): Token[] =>
  items.flatMap((item, i) => [
    str(item),
    ...(i < items.length - 1 ? [{ text: ", ", kind: "punct" as const }] : []),
  ]);

/** Builds the syntax-highlighted lines of `sayali.ts` from portfolio data. */
function buildLines(): Token[][] {
  const { code } = hero;
  const prop = (key: string, value: Token[], last = false): Token[] => [
    { text: "  ", kind: "plain" },
    { text: key, kind: "key" },
    { text: ": ", kind: "punct" },
    ...value,
    ...(last ? [] : [{ text: ",", kind: "punct" as const }]),
  ];
  return [
    [
      { text: "const ", kind: "keyword" },
      { text: "sayali", kind: "plain" },
      { text: " = {", kind: "punct" },
    ],
    prop("role", [str(code.role)]),
    prop("stack", [{ text: "[", kind: "punct" }, ...list(code.stack), { text: "]", kind: "punct" }]),
    prop("loves", [{ text: "[", kind: "punct" }, ...list(code.loves), { text: "]", kind: "punct" }]),
    prop("hackathon", [str(code.hackathon, "success")]),
    prop("status", [str(code.status, "success")], true),
    [{ text: "};", kind: "punct" }],
  ];
}

const LINES = buildLines();
/** Flat list of tokens in typing order. */
const TOKENS = LINES.flat();
const CHAR_MS = 14;
const LINE_PAUSE_MS = 90;

/** Time (ms from start) at which each character appears — with a short pause at each line end. */
const CHAR_TIMES: number[] = (() => {
  const times: number[] = [];
  let t = 0;
  LINES.forEach((line) => {
    line.forEach((token) => {
      for (let i = 0; i < token.text.length; i++) {
        t += CHAR_MS;
        times.push(t);
      }
    });
    t += LINE_PAUSE_MS;
  });
  return times;
})();
const TOTAL = CHAR_TIMES.length;

type CodeCardProps = {
  tiltRef?: Ref<HTMLDivElement>;
  tiltStyle?: MotionStyle;
};

/** macOS-style editor window that types `sayali.ts` line by line. */
export function CodeCard({ tiltRef, tiltStyle }: CodeCardProps) {
  const reduced = usePrefersReducedMotion();
  // Start typing once the intro has lifted (immediately on repeat visits).
  const start = useIntroDone();
  const preRef = useRef<HTMLPreElement>(null);

  /*
   * Typing writes straight to the DOM (at most once per animation frame) instead of
   * re-rendering React for every character — this keeps the main thread free on phones.
   * Each token renders as: [typed text][caret][invisible rest], so the card never changes size.
   */
  useEffect(() => {
    const pre = preRef.current;
    if (!pre || (!start && !reduced)) return;
    const parts = Array.from(pre.querySelectorAll<HTMLElement>("[data-token]")).map((el) => ({
      typed: el.querySelector<HTMLElement>("[data-typed]")!,
      caret: el.querySelector<HTMLElement>("[data-caret]")!,
      rest: el.querySelector<HTMLElement>("[data-rest]")!,
    }));

    let caretAt = 0;
    const render = (chars: number) => {
      let remaining = chars;
      let nextCaret = parts.length - 1;
      let found = false;
      TOKENS.forEach((token, i) => {
        const part = parts[i];
        if (!part) return;
        const count = Math.max(0, Math.min(token.text.length, remaining));
        remaining -= count;
        if (part.typed.textContent?.length !== count) {
          part.typed.textContent = token.text.slice(0, count);
          part.rest.textContent = token.text.slice(count);
        }
        if (!found && count < token.text.length) {
          nextCaret = i;
          found = true;
        }
      });
      if (nextCaret !== caretAt) {
        parts[caretAt]?.caret.setAttribute("hidden", "");
        parts[nextCaret]?.caret.removeAttribute("hidden");
        caretAt = nextCaret;
      }
    };

    if (reduced) {
      render(TOTAL);
      return;
    }

    let frame = 0;
    let shown = 0;
    let startTime = 0;
    const DELAY = 700; // let the card slide in first
    const step = (now: number) => {
      if (!startTime) startTime = now;
      const elapsed = now - startTime - DELAY;
      let next = shown;
      while (next < TOTAL && (CHAR_TIMES[next] ?? Infinity) <= elapsed) next++;
      if (next !== shown) {
        shown = next;
        render(shown);
      }
      if (shown < TOTAL) frame = requestAnimationFrame(step);
    };
    frame = requestAnimationFrame(step);
    return () => cancelAnimationFrame(frame);
  }, [start, reduced]);

  return (
    <motion.div ref={tiltRef} style={{ ...tiltStyle, rotate: 1.5 }} className="relative w-full">
      <figure className="overflow-hidden rounded-card-lg border border-border bg-code-bg shadow-[0_40px_80px_-40px_var(--color-code-bg)]">
        <div className="flex items-center gap-2 border-b border-border/70 px-5 py-3.5">
          <span className="size-3 rounded-full bg-dot-red" />
          <span className="size-3 rounded-full bg-dot-yellow" />
          <span className="size-3 rounded-full bg-mint" />
          <figcaption className="ml-3 font-mono text-xs text-muted">{hero.code.filename}</figcaption>
        </div>
        <p className="sr-only">
          {`Code snippet: const sayali = { role: "${hero.code.role}", stack: ${hero.code.stack.join(", ")}, loves: ${hero.code.loves.join(", ")}, hackathon: "${hero.code.hackathon}", status: "${hero.code.status}" }`}
        </p>
        <pre
          ref={preRef}
          aria-hidden="true"
          className="px-5 py-5 font-mono text-[0.78rem] leading-[1.85] whitespace-pre-wrap sm:px-6 sm:text-[0.9rem]"
        >
          <code>
            {LINES.map((line, li) => (
              <span key={li} className="block pl-[4ch] -indent-[4ch]">
                {line.map((token, ti) => {
                  return (
                    <span key={ti} data-token="" className={COLORS[token.kind]}>
                      <span data-typed="" />
                      <span
                        data-caret=""
                        hidden={li !== 0 || ti !== 0}
                        className="-mr-[2px] inline-block h-[1.15em] w-[2px] translate-y-[0.2em] animate-blink bg-apricot"
                      />
                      <span data-rest="" className="invisible">
                        {token.text}
                      </span>
                    </span>
                  );
                })}
              </span>
            ))}
          </code>
        </pre>
      </figure>
    </motion.div>
  );
}
