import { ImageResponse } from "next/og";
import { profile, seo } from "@/data/portfolio";

/*
 * Shared renderer for the Open Graph and Twitter images (the link-preview card).
 * Image generation can't read CSS variables, so the Quantum Field token values
 * are repeated here.
 */
const C = {
  bg: "#07090d",
  panel: "#0c1017",
  border: "#1d2533",
  text: "#e9eef4",
  muted: "#7c8697",
  faint: "#4a5468",
  lime: "#c6fa4b",
  magenta: "#ff5ca0",
  cyan: "#4fe6ff",
};

export const OG_SIZE = { width: 1200, height: 630 };
export const OG_ALT = seo.title;

/** Syne Bold for the image text (TTF from Google Fonts; falls back to the default font offline). */
async function loadDisplayFont(): Promise<ArrayBuffer | null> {
  try {
    const css = await fetch("https://fonts.googleapis.com/css2?family=Syne:wght@800").then((r) => r.text());
    const url = css.match(/src: url\((.+?)\) format\('(?:truetype|opentype)'\)/)?.[1];
    return url ? await fetch(url).then((r) => r.arrayBuffer()) : null;
  } catch {
    return null;
  }
}

/** L-shaped HUD corner bracket. */
function Corner(style: Record<string, string | number>) {
  return <div style={{ position: "absolute", width: 34, height: 34, ...style }} />;
}

export async function renderOgImage() {
  const font = await loadDisplayFont();
  return new ImageResponse(
    (
      <div
        style={{
          position: "relative",
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: "68px 76px",
          background: C.bg,
          backgroundImage: `radial-gradient(circle at 96% 4%, rgba(255,92,160,0.18), transparent 42%), radial-gradient(circle at 2% 100%, rgba(198,250,75,0.16), transparent 46%)`,
          color: C.text,
          fontFamily: font ? "Syne" : "sans-serif",
        }}
      >
        {/* HUD frame */}
        <Corner top={34} left={34} borderTop={`2px solid ${C.lime}`} borderLeft={`2px solid ${C.lime}`} />
        <Corner top={34} right={34} borderTop={`2px solid ${C.lime}`} borderRight={`2px solid ${C.lime}`} />
        <Corner bottom={34} left={34} borderBottom={`2px solid ${C.lime}`} borderLeft={`2px solid ${C.lime}`} />
        <Corner bottom={34} right={34} borderBottom={`2px solid ${C.lime}`} borderRight={`2px solid ${C.lime}`} />

        <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
          <div style={{ display: "flex", fontSize: 26, letterSpacing: 6, color: C.lime, fontWeight: 800 }}>
            {`// ${profile.name.toUpperCase()}`}
          </div>
          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: 12,
              padding: "10px 20px",
              borderRadius: 4,
              border: `1px solid ${C.border}`,
              background: C.panel,
              color: C.muted,
              fontSize: 21,
            }}
          >
            <div style={{ width: 11, height: 11, borderRadius: 999, background: C.cyan }} />
            {profile.statusLine}
          </div>
        </div>

        <div style={{ display: "flex", flexDirection: "column" }}>
          <div
            style={{
              display: "flex",
              flexDirection: "column",
              fontSize: 62,
              fontWeight: 800,
              lineHeight: 1.02,
              letterSpacing: -1.5,
              textTransform: "uppercase",
            }}
          >
            <span>I build web &amp; app</span>
            <span>experiences that</span>
            <span style={{ color: C.lime }}>solve real problems</span>
          </div>
        </div>

        <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", fontSize: 24 }}>
          <div style={{ display: "flex", color: C.muted, letterSpacing: 1 }}>{profile.role}</div>
          <div style={{ display: "flex", alignItems: "center", gap: 12, color: C.cyan, letterSpacing: 4 }}>
            <div style={{ width: 12, height: 12, borderRadius: 999, background: C.cyan }} />
            ONLINE
          </div>
        </div>
      </div>
    ),
    {
      ...OG_SIZE,
      fonts: font ? [{ name: "Syne", data: font, weight: 800, style: "normal" }] : undefined,
    },
  );
}
