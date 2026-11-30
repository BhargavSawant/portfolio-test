import { ImageResponse } from "next/og";

export const size = { width: 180, height: 180 };
export const contentType = "image/png";

export default function AppleIcon() {
  return new ImageResponse(
    (
      <div
        style={{
          width: 180,
          height: 180,
          background: "#11181C",
          borderRadius: 36,
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          position: "relative",
        }}
      >
        {/* Steel-blue accent bar */}
        <div
          style={{
            position: "absolute",
            top: 20,
            left: 20,
            width: 36,
            height: 6,
            background: "#5C7E8F",
            borderRadius: 3,
          }}
        />
        {/* Monogram */}
        <span
          style={{
            fontFamily: "serif",
            fontSize: 90,
            fontWeight: 700,
            color: "#FFFFFF",
            lineHeight: 1,
            letterSpacing: "-0.04em",
          }}
        >
          B
        </span>
        {/* Bottom-right steel dot */}
        <div
          style={{
            position: "absolute",
            bottom: 20,
            right: 20,
            width: 16,
            height: 16,
            background: "#5C7E8F",
            borderRadius: "50%",
          }}
        />
      </div>
    ),
    { ...size }
  );
}
