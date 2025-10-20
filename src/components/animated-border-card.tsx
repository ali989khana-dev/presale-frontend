"use client";

import React from "react";

type Side = "top" | "right" | "bottom" | "left";

type Props = {
  className?: string;
  children: React.ReactNode;
  minHeight?: number | string;
  duration?: string;          // e.g. "20s"
  borderThickness?: number;   // e.g. 3
  startFrom?: Side;           // top/right/bottom/left
  color?: string;             // hex color like "#1185FE"
};

export default function AnimatedBorderCard({
  className = "",
  children,
  minHeight = 108,
  duration = "20s",           // slower + smoother by default
  borderThickness = 1.5,
  startFrom = "top",
  color = "#1185FE/80",
}: Props) {
  const startAngle = sideToAngle(startFrom);
  const strong = hexToRgba(color, 0.55);
  const faint = hexToRgba(color, 0.06);

  return (
    <div
      className={[
        "relative overflow-hidden rounded-[12px] isolation-auto",
        className,
      ].join(" ")}
      style={{
        minHeight,
        background: "#FFFFFF1F/12",
        backdropFilter: "blur(100px)",
      }}
    >
      {/* content */}
      <div className="relative z-[1] w-full h-full">{children}</div>

      {/* animated gradient border layer (no layout change) */}
      <span
        aria-hidden
        className="pointer-events-none absolute inset-0"
        style={{
          padding: borderThickness,
          borderRadius: "inherit",
          zIndex: 0,
          // conic gradient starts from (--ab-rot + --ab-start)
          background: `conic-gradient(
            from calc(var(--ab-rot) + var(--ab-start, 0deg)),
            ${strong} 0%,
            ${faint} 60%,
            ${strong} 100%
          )`,
          animation: `ab-spin ${duration} linear infinite`,
          // mask out the center so only the ring shows
          WebkitMask:
            "linear-gradient(#000 0 0) content-box, linear-gradient(#000 0 0)",
          WebkitMaskComposite: "xor",
          mask:
            "linear-gradient(#000 0 0) content-box, linear-gradient(#000 0 0)",
          maskComposite: "exclude",
          ["--ab-start"]: `${startAngle}deg`,
        } as React.CSSProperties}
      />

      {/* global CSS for animating the angle variable */}
      <style jsx global>{`
        @property --ab-rot {
          syntax: '<angle>';
          inherits: false;
          initial-value: 0deg;
        }
        @keyframes ab-spin {
          to { --ab-rot: 360deg; }
        }
      `}</style>
    </div>
  );
}

function sideToAngle(side: Side): number {
  switch (side) {
    case "top": return 0;
    case "right": return 90;
    case "bottom": return 180;
    case "left": return 270;
  }
}

/** helper: turn #RRGGBB or #RGB to rgba(r,g,b,a) */
function hexToRgba(hex: string, a = 1) {
  const h = hex.replace("#", "");
  const full = h.length === 3 ? h.split("").map(c => c + c).join("") : h;
  const bigint = parseInt(full, 16);
  const r = (bigint >> 16) & 255;
  const g = (bigint >> 8) & 255;
  const b = bigint & 255;
  return `rgba(${r}, ${g}, ${b}, ${a})`;
}
