import "server-only";
import { existsSync } from "node:fs";
import { join } from "node:path";
import { profile } from "@/data/portfolio";

/**
 * The resume href, or `null` when the PDF is not in /public yet.
 * Checked at build time, so Resume buttons appear automatically once you add the file.
 */
export function getResumeHref(): string | null {
  const href = profile.links.resume;
  return existsSync(join(process.cwd(), "public", href)) ? href : null;
}
