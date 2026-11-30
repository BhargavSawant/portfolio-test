import { ImageResponse } from "next/og";

export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OGImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: 1200,
          height: 630,
          background: "#11181C",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: "60px 72px",
          fontFamily: "sans-serif",
          position: "relative",
        }}
      >
        {/* Top bar */}
        <div style={{ display: "flex", alignItems: "center", gap: 16 }}>
          <div
            style={{
              width: 48,
              height: 48,
              background: "#1E2930",
              border: "1px solid rgba(162,162,162,0.25)",
              borderRadius: 10,
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
            }}
          >
            <span
              style={{
                fontFamily: "serif",
                fontSize: 26,
                fontWeight: 700,
                color: "#FFFFFF",
                letterSpacing: "-0.04em",
                lineHeight: 1,
              }}
            >
              B
            </span>
          </div>

          <span
            style={{
              fontFamily: "monospace",
              fontSize: 15,
              color: "rgba(212,221,226,0.5)",
              letterSpacing: "0.08em",
            }}
          >
            bhargav.dev
          </span>

          <div style={{ flex: 1, display: "flex" }} />

          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: 8,
              background: "rgba(92,126,143,0.12)",
              border: "1px solid rgba(92,126,143,0.3)",
              borderRadius: 100,
              padding: "6px 14px",
            }}
          >
            <div
              style={{
                width: 7,
                height: 7,
                borderRadius: "50%",
                background: "#5C7E8F",
              }}
            />
            <span style={{ fontSize: 13, color: "#D4DDE2", letterSpacing: "0.02em" }}>
              Bengaluru, India
            </span>
          </div>
        </div>

        {/* Main content */}
        <div style={{ display: "flex", flexDirection: "column", gap: 20 }}>
          <div
            style={{
              fontSize: 13,
              color: "#5C7E8F",
              letterSpacing: "0.14em",
              fontFamily: "monospace",
              textTransform: "uppercase",
              display: "flex",
            }}
          >
            Full-Stack Software Engineer · Web &amp; Applied AI
          </div>
          <div
            style={{
              fontSize: 68,
              fontWeight: 700,
              color: "#FFFFFF",
              lineHeight: 1.04,
              letterSpacing: "-0.03em",
              display: "flex",
              flexDirection: "column",
            }}
          >
            <span>Bhargav</span>
            <span>Sawant B</span>
          </div>
          <div
            style={{
              fontSize: 20,
              color: "rgba(212,221,226,0.65)",
              lineHeight: 1.5,
              maxWidth: 680,
              display: "flex",
            }}
          >
            Building production React &amp; Next.js interfaces backed by scalable APIs,
            databases, and applied ML pipelines.
          </div>
        </div>

        {/* Bottom metrics row */}
        <div style={{ display: "flex", gap: 12 }}>
          {[
            "178K Samples · 0.91 F1-Score",
            "468 Landmarks · MediaPipe",
            "<300ms Inference · FastAPI",
          ].map((metric) => (
            <div
              key={metric}
              style={{
                background: "rgba(255,255,255,0.04)",
                border: "1px solid rgba(162,162,162,0.18)",
                borderRadius: 8,
                padding: "8px 14px",
                fontSize: 13,
                color: "rgba(212,221,226,0.55)",
                fontFamily: "monospace",
                letterSpacing: "0.01em",
                display: "flex",
              }}
            >
              {metric}
            </div>
          ))}
        </div>
      </div>
    ),
    { ...size }
  );
}
