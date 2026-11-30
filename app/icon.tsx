import { ImageResponse } from "next/og";

export const size = { width: 32, height: 32 };
export const contentType = "image/png";

export default function Icon() {
  return new ImageResponse(
    (
      <div
        style={{
          width: 32,
          height: 32,
          background: "#11181C",
          borderRadius: 8,
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          position: "relative",
        }}
      >
        {/* Steel-blue top-left accent bar */}
        <div
          style={{
            position: "absolute",
            top: 4,
            left: 4,
            width: 6,
            height: 2,
            background: "#5C7E8F",
            borderRadius: 1,
          }}
        />
        {/* Monogram B */}
        <span
          style={{
            fontFamily: "serif",
            fontSize: 16,
            fontWeight: 700,
            color: "#FFFFFF",
            lineHeight: 1,
            letterSpacing: "-0.04em",
          }}
        >
          B
        </span>
        {/* Bottom-right corner dot */}
        <div
          style={{
            position: "absolute",
            bottom: 4,
            right: 4,
            width: 3,
            height: 3,
            background: "#5C7E8F",
            borderRadius: "50%",
          }}
        />
      </div>
    ),
    { ...size }
  );
}
