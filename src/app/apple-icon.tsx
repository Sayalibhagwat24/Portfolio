import { ImageResponse } from "next/og";

export const size = { width: 180, height: 180 };
export const contentType = "image/png";

/** "S." monogram for iOS home screens (Dusk colours). */
export default function AppleIcon() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          background: "#2A2F42",
          color: "#F4F1EA",
          fontSize: 110,
          fontWeight: 700,
        }}
      >
        S<span style={{ color: "#FFB48A" }}>.</span>
      </div>
    ),
    size,
  );
}
