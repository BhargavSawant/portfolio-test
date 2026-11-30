/**
 * SectionEdge — SVG wave/angled divider between sections.
 *
 * Usage:
 *   <SectionEdge from="light" to="dark" />   — white → charcoal
 *   <SectionEdge from="dark"  to="light" />  — charcoal → white
 *
 * The SVG is purely decorative; always aria-hidden.
 */
export default function SectionEdge({
  from,
  to,
}: {
  from: "light" | "dark";
  to: "light" | "dark";
}) {
  const fillColor = to === "dark" ? "#11181C" : "#FFFFFF";
  const bgColor = from === "dark" ? "#11181C" : "#FFFFFF";

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none -mb-px select-none"
      style={{ background: bgColor, lineHeight: 0 }}
    >
      {/* Architectural angled cut + subtle wave */}
      <svg
        viewBox="0 0 1440 56"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="w-full"
        preserveAspectRatio="none"
        style={{ display: "block", height: 56 }}
      >
        {/* Soft wave path */}
        <path
          d="M0 56 L0 32 Q180 0 360 24 Q540 48 720 20 Q900 -8 1080 24 Q1260 52 1440 16 L1440 56 Z"
          fill={fillColor}
        />
        {/* Hairline accent in steel-blue */}
        <path
          d="M0 32 Q180 0 360 24 Q540 48 720 20 Q900 -8 1080 24 Q1260 52 1440 16"
          stroke="rgba(92,126,143,0.25)"
          strokeWidth="1"
          fill="none"
        />
      </svg>
    </div>
  );
}
