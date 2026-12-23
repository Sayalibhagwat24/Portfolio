import { ImageResponse } from "next/og";

export const size = { width: 180, height: 180 };
export const contentType = "image/png";

/** "S." monogram for iOS home screens (Quantum Field colours). */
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
          background: "#0c1017",
          color: "#e9eef4",
          fontSize: 110,
          fontWeight: 700,
        }}
      >
        S<span style={{ color: "#c6fa4b" }}>.</span>
      </div>
    ),
    size,
  );
}
