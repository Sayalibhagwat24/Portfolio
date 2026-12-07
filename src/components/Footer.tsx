"use client";

import { useLenis } from "lenis/react";
import { ArrowUp } from "lucide-react";
import { footer, profile } from "@/data/portfolio";

export function Footer({ year }: { year: number }) {
  const lenis = useLenis();

  const backToTop = () => {
    const top = document.getElementById("top");
    if (lenis) lenis.scrollTo(0, { duration: 1.4, force: true });
    else window.scrollTo({ top: 0, behavior: "smooth" });
    top?.focus({ preventScroll: true });
  };

  return (
    <footer className="border-t border-border/60">
      <div className="shell flex flex-col items-center justify-between gap-5 py-10 text-sm text-muted sm:flex-row">
        <p>
          © {year} {profile.name}
        </p>
        <p>{footer.tagline}</p>
        <button
          type="button"
          onClick={backToTop}
          aria-label="Back to top"
          className="group flex size-11 items-center justify-center rounded-full border border-border text-text transition-colors duration-300 hover:border-apricot hover:text-apricot"
        >
          <ArrowUp aria-hidden="true" className="size-4 transition-transform duration-300 group-hover:-translate-y-0.5" />
        </button>
      </div>
    </footer>
  );
}
