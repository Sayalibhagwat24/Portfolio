"use client";

import { AnimatePresence, motion, useMotionValueEvent, useScroll } from "motion/react";
import { useLenis } from "lenis/react";
import { ArrowDown } from "lucide-react";
import { useCallback, useEffect, useId, useRef, useState } from "react";
import { navLinks, profile } from "@/data/portfolio";
import { useActiveSection } from "@/lib/useActiveSection";
import { useFocusTrap } from "@/lib/useFocusTrap";
import { EASE } from "@/lib/motion";
import { cn } from "@/lib/cn";

const SECTION_IDS = navLinks.map((link) => link.href.slice(1));

export function Logo({ className }: { className?: string }) {
  return (
    <span className={cn("font-display text-xl font-bold tracking-tight text-text", className)}>
      {profile.logo}
      <span className="text-apricot">.</span>
    </span>
  );
}

function ResumeButton({ href, className }: { href: string; className?: string }) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className={cn(
        "group inline-flex items-center gap-1.5 rounded-full border border-apricot px-4 py-2 text-sm font-medium text-apricot transition-colors duration-300 hover:bg-apricot hover:text-ink",
        className,
      )}
    >
      Resume
      <ArrowDown aria-hidden="true" className="size-4 transition-transform duration-300 group-hover:translate-y-0.5" />
      <span className="sr-only">(PDF, opens in a new tab)</span>
    </a>
  );
}

export function Nav({ resumeHref }: { resumeHref: string | null }) {
  const lenis = useLenis();
  const { scrollY } = useScroll();
  const active = useActiveSection(SECTION_IDS);
  const [scrolled, setScrolled] = useState(false);
  const [hidden, setHidden] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const menuId = useId();
  const trapRef = useRef<HTMLDivElement>(null);
  const firstLinkRef = useRef<HTMLAnchorElement>(null);

  useMotionValueEvent(scrollY, "change", (latest) => {
    const previous = scrollY.getPrevious() ?? 0;
    setScrolled(latest > 50);
    // Hide on scroll down, show on scroll up (never while the menu is open).
    if (latest > 160 && latest > previous + 4) setHidden(true);
    else if (latest < previous - 4 || latest <= 160) setHidden(false);
  });

  const closeMenu = useCallback(() => setMenuOpen(false), []);
  useFocusTrap(trapRef, menuOpen, closeMenu, firstLinkRef);

  // Lock page scroll while the full-screen menu is open.
  useEffect(() => {
    if (!menuOpen) return;
    lenis?.stop();
    document.documentElement.style.overflow = "hidden";
    return () => {
      lenis?.start();
      document.documentElement.style.overflow = "";
    };
  }, [menuOpen, lenis]);

  const isHidden = hidden && !menuOpen;

  return (
    // `contents` keeps layout unaffected; the wrapper only scopes the focus trap
    // so it covers both the hamburger (close) button and the menu links.
    <div ref={trapRef} className="contents">
    <motion.header
      initial={false}
      animate={{ y: isHidden ? "-110%" : 0 }}
      transition={{ duration: 0.5, ease: EASE }}
      // Keyboard users always see the nav when focus lands in it.
      onFocusCapture={() => setHidden(false)}
      className={cn(
        "fixed inset-x-0 top-0 z-50 border-b transition-[background-color,border-color,backdrop-filter] duration-500",
        scrolled || menuOpen
          ? "border-border/60 bg-bg/75 backdrop-blur-md"
          : "border-transparent bg-transparent",
      )}
    >
      <nav aria-label="Main" className="enter-nav shell flex h-[4.5rem] items-center justify-between">
        <a href="#top" className="relative z-10 rounded-md" aria-label={`${profile.name} — back to top`}>
          <Logo />
        </a>

        {/* Desktop links */}
        <div className="hidden items-center gap-8 md:flex">
          <ul className="flex items-center gap-7">
            {navLinks.map((link) => {
              const isActive = active === link.href.slice(1);
              return (
                <li key={link.href}>
                  <a
                    href={link.href}
                    aria-current={isActive ? "location" : undefined}
                    className={cn(
                      "relative py-1 text-[0.95rem] transition-colors duration-300 hover:text-text",
                      isActive ? "text-text" : "text-muted",
                    )}
                  >
                    {link.label}
                    {isActive && (
                      <motion.span
                        layoutId="nav-underline"
                        className="absolute inset-x-0 -bottom-0.5 h-0.5 rounded-full bg-apricot"
                        transition={{ type: "spring", stiffness: 380, damping: 32 }}
                      />
                    )}
                  </a>
                </li>
              );
            })}
          </ul>
          {resumeHref && <ResumeButton href={resumeHref} />}
        </div>

        {/* Mobile hamburger */}
        <button
          type="button"
          className="relative z-10 -mr-2 flex size-11 items-center justify-center rounded-full md:hidden"
          aria-expanded={menuOpen}
          aria-controls={menuId}
          aria-label={menuOpen ? "Close menu" : "Open menu"}
          onClick={() => setMenuOpen((open) => !open)}
        >
          <span className="relative block h-3.5 w-6" aria-hidden="true">
            <motion.span
              className="absolute top-0 left-0 h-0.5 w-6 rounded-full bg-text"
              animate={menuOpen ? { y: 6, rotate: 45 } : { y: 0, rotate: 0 }}
              transition={{ duration: 0.35, ease: EASE }}
            />
            <motion.span
              className="absolute bottom-0 left-0 h-0.5 rounded-full bg-text"
              animate={menuOpen ? { y: -6, rotate: -45, width: 24 } : { y: 0, rotate: 0, width: 16 }}
              transition={{ duration: 0.35, ease: EASE }}
            />
          </span>
        </button>
      </nav>
    </motion.header>

      {/* Mobile full-screen menu (outside the header so `fixed` covers the viewport) */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            id={menuId}
            role="dialog"
            aria-modal="true"
            aria-label="Site menu"
            tabIndex={-1}
            className="fixed inset-0 z-40 flex h-dvh flex-col bg-bg px-[var(--gutter)] pt-28 pb-10 md:hidden"
            initial={{ clipPath: "inset(0 0 100% 0)" }}
            animate={{ clipPath: "inset(0 0 0% 0)" }}
            exit={{ clipPath: "inset(0 0 100% 0)", transition: { duration: 0.5, ease: EASE, delay: 0.1 } }}
            transition={{ duration: 0.6, ease: EASE }}
          >
            <motion.ul
              className="flex flex-col gap-2"
              initial="hidden"
              animate="show"
              exit="hidden"
              variants={{
                hidden: { transition: { staggerChildren: 0.04, staggerDirection: -1 } },
                show: { transition: { staggerChildren: 0.07, delayChildren: 0.2 } },
              }}
            >
              {navLinks.map((link, i) => (
                <motion.li
                  key={link.href}
                  variants={{
                    hidden: { opacity: 0, y: 32 },
                    show: { opacity: 1, y: 0, transition: { duration: 0.6, ease: EASE } },
                  }}
                >
                  <a
                    ref={i === 0 ? firstLinkRef : undefined}
                    href={link.href}
                    onClick={closeMenu}
                    className="flex items-baseline gap-4 py-2 font-display text-[2.5rem] leading-tight font-semibold text-text"
                  >
                    <span className="font-mono text-sm text-apricot">0{i + 1}</span>
                    {link.label}
                  </a>
                </motion.li>
              ))}
            </motion.ul>
            {resumeHref && (
              <motion.div
                className="mt-auto"
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0, transition: { delay: 0.55, duration: 0.5, ease: EASE } }}
                exit={{ opacity: 0 }}
              >
                <ResumeButton href={resumeHref} className="px-6 py-3 text-base" />
              </motion.div>
            )}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
