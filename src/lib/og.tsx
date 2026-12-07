import { ImageResponse } from "next/og";
import { profile, seo } from "@/data/portfolio";

/*
 * Shared renderer for the Open Graph and Twitter images.
 * Image generation can't read CSS variables, so the Dusk token values are repeated here.
 */
const DUSK = {
  bg: "#2A2F42",
  surface: "#343A50",
  border: "#4A5170",
  text: "#F4F1EA",
  muted: "#BCC0D3",
  apricot: "#FFB48A",
  lavender: "#B9C0FF",
  mint: "#9BE3B4",
};

export const OG_SIZE = { width: 1200, height: 630 };
export const OG_ALT = seo.title;

/** Space Grotesk Bold for the image text (TTF from Google Fonts; falls back to the default font offline). */
async function loadDisplayFont(): Promise<ArrayBuffer | null> {
  try {
    const css = await fetch("https://fonts.googleapis.com/css2?family=Space+Grotesk:wght@700").then((r) => r.text());
    const url = css.match(/src: url\((.+?)\) format\('(?:truetype|opentype)'\)/)?.[1];
    return url ? await fetch(url).then((r) => r.arrayBuffer()) : null;
  } catch {
    return null;
  }
}

export async function renderOgImage() {
  const font = await loadDisplayFont();
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: "72px 80px",
          background: DUSK.bg,
          backgroundImage: `radial-gradient(circle at 92% 8%, rgba(185,192,255,0.22), transparent 45%), radial-gradient(circle at 0% 100%, rgba(255,180,138,0.18), transparent 45%)`,
          color: DUSK.text,
          fontFamily: font ? "Space Grotesk" : "sans-serif",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
          <div style={{ display: "flex", fontSize: 40, fontWeight: 700 }}>
            {profile.logo}
            <span style={{ color: DUSK.apricot }}>.</span>
          </div>
          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: 12,
              padding: "10px 22px",
              borderRadius: 999,
              border: `1px solid ${DUSK.border}`,
              background: DUSK.surface,
              color: DUSK.muted,
              fontSize: 22,
            }}
          >
            <div style={{ width: 12, height: 12, borderRadius: 999, background: DUSK.mint }} />
            {profile.statusLine}
          </div>
        </div>

        <div style={{ display: "flex", flexDirection: "column" }}>
          <div style={{ fontSize: 30, color: DUSK.lavender, marginBottom: 18 }}>{profile.name}</div>
          <div style={{ display: "flex", flexDirection: "column", fontSize: 80, fontWeight: 700, lineHeight: 1.05, letterSpacing: -2 }}>
            <span>I build web & app</span>
            <span>experiences that</span>
            <span style={{ color: DUSK.apricot }}>solve real problems.</span>
          </div>
        </div>

        <div style={{ display: "flex", fontSize: 26, color: DUSK.muted }}>{profile.role}</div>
      </div>
    ),
    {
      ...OG_SIZE,
      fonts: font ? [{ name: "Space Grotesk", data: font, weight: 700, style: "normal" }] : undefined,
    },
  );
}
