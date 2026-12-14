import React from "react";
import { ComicVfxType, PropType } from "./types";

const INK = "#181A1F";

/* ============================================================================
 * 1. HANDHELD VECTOR PROPS (positioned relative to the character's front hand)
 * ============================================================================ */
export const CharacterProp: React.FC<{
  prop: PropType;
  frame: number;
}> = ({ prop, frame }) => {
  if (!prop || prop === "none") return null;

  switch (prop) {
    case "phone":
      return (
        <g transform="translate(8, -24) rotate(12)">
          <rect
            x="-16"
            y="-28"
            width="32"
            height="54"
            rx="6"
            fill="#2B313C"
            stroke={INK}
            strokeWidth="4"
          />
          <rect x="-12" y="-22" width="24" height="40" rx="2.5" fill="#7DD3FC" />
          {/* Screen glare */}
          <path d="M -9 -14 L 8 -20 L 10 -12 L -9 -6 Z" fill="#FFFFFF" opacity="0.45" />
          <circle cx="0" cy="22" r="2.2" fill="#94A3B8" />
        </g>
      );

    case "coffee":
      return (
        <g transform="translate(10, -10)">
          {/* Animated steam curls */}
          <path
            d={`M -6 -32 Q ${-10 + Math.sin(frame * 0.2) * 3} -44 -4 -54`}
            fill="none"
            stroke="#FFFFFF"
            strokeWidth="3.2"
            strokeLinecap="round"
            opacity="0.78"
          />
          <path
            d={`M 6 -32 Q ${10 - Math.sin(frame * 0.2) * 3} -46 4 -56`}
            fill="none"
            stroke="#FFFFFF"
            strokeWidth="3.2"
            strokeLinecap="round"
            opacity="0.72"
          />
          {/* Paper cup */}
          <path
            d="M -16 -22 L 16 -22 L 12 18 L -12 18 Z"
            fill="#F8FAFC"
            stroke={INK}
            strokeWidth="4"
            strokeLinejoin="round"
          />
          {/* Kraft sleeve */}
          <path
            d="M -15 -8 L 15 -8 L 13 8 L -13 8 Z"
            fill="#C89B6E"
            stroke={INK}
            strokeWidth="3"
          />
          {/* Lid */}
          <rect
            x="-19"
            y="-29"
            width="38"
            height="8"
            rx="3"
            fill="#FFFFFF"
            stroke={INK}
            strokeWidth="3.6"
          />
        </g>
      );

    case "blueprints":
      return (
        <g transform="translate(8, -14) rotate(-28)">
          {/* Rolled architectural blueprint tube */}
          <rect
            x="-12"
            y="-44"
            width="24"
            height="84"
            rx="4"
            fill="#2563EB"
            stroke={INK}
            strokeWidth="4"
          />
          <rect x="-12" y="-44" width="9" height="84" fill="rgba(15,23,42,0.22)" />
          {/* Rolled top spiral */}
          <ellipse cx="0" cy="-44" rx="12" ry="5.5" fill="#DBEAFE" stroke={INK} strokeWidth="3.4" />
          <ellipse cx="0" cy="-44" rx="5" ry="2.2" fill="none" stroke={INK} strokeWidth="2.2" />
          {/* Rubber band */}
          <rect x="-13" y="-6" width="26" height="8" rx="2" fill="#F59E0B" stroke={INK} strokeWidth="2.8" />
        </g>
      );

    case "clipboard":
      return (
        <g transform="translate(10, -18) rotate(8)">
          <rect
            x="-22"
            y="-32"
            width="44"
            height="60"
            rx="5"
            fill="#B47B48"
            stroke={INK}
            strokeWidth="4"
          />
          <rect x="-17" y="-24" width="34" height="46" rx="2" fill="#FFFFFF" stroke={INK} strokeWidth="2.6" />
          {/* Clip */}
          <rect x="-10" y="-36" width="20" height="10" rx="3" fill="#94A3B8" stroke={INK} strokeWidth="3" />
          {/* Checklist lines */}
          <line x1="-11" y1="-12" x2="11" y2="-12" stroke="#64748B" strokeWidth="3" strokeLinecap="round" />
          <line x1="-11" y1="-2" x2="11" y2="-2" stroke="#64748B" strokeWidth="3" strokeLinecap="round" />
          <line x1="-11" y1="8" x2="6" y2="8" stroke="#64748B" strokeWidth="3" strokeLinecap="round" />
        </g>
      );

    case "cash":
      return (
        <g transform="translate(12, -16) rotate(-14)">
          <rect x="-26" y="-14" width="52" height="28" rx="4" fill="#4ADE80" stroke={INK} strokeWidth="3.8" />
          <rect x="-22" y="-18" width="52" height="28" rx="4" fill="#22C55E" stroke={INK} strokeWidth="3.8" />
          <rect x="-4" y="-18" width="16" height="28" fill="#FDE047" stroke={INK} strokeWidth="2.8" />
          <circle cx="4" cy="-4" r="5" fill="#15803D" />
        </g>
      );

    case "laptop":
      return (
        <g transform="translate(16, -12) rotate(-6)">
          <path
            d="M -28 -26 L 24 -26 L 20 8 L -24 8 Z"
            fill="#CBD5E1"
            stroke={INK}
            strokeWidth="4"
            strokeLinejoin="round"
          />
          <circle cx="-2" cy="-9" r="5" fill="#FFFFFF" opacity="0.7" />
          <path
            d="M -34 8 L 30 8 L 24 16 L -28 16 Z"
            fill="#94A3B8"
            stroke={INK}
            strokeWidth="3.8"
            strokeLinejoin="round"
          />
        </g>
      );

    case "hardhat_hold":
      return (
        <g transform="translate(12, -8) rotate(16)">
          <path
            d="M -26 6 C -26 -20 26 -20 26 6 Z"
            fill="#FACC15"
            stroke={INK}
            strokeWidth="4"
            strokeLinejoin="round"
          />
          <path d="M -32 6 L 32 6 L 28 13 L -28 13 Z" fill="#EAB308" stroke={INK} strokeWidth="3.8" />
          <path d="M -8 -14 L 8 -14 L 6 6 L -6 6 Z" fill="#FEF08A" stroke={INK} strokeWidth="2.6" />
        </g>
      );

    case "pointing_pen":
      return (
        <g transform="translate(14, -18) rotate(36)">
          <rect x="-4" y="-32" width="8" height="46" rx="2" fill="#EF4444" stroke={INK} strokeWidth="3.2" />
          <path d="M -4 -32 L 0 -42 L 4 -32 Z" fill="#FDE68A" stroke={INK} strokeWidth="2.8" strokeLinejoin="round" />
        </g>
      );

    default:
      return null;
  }
};

/* ============================================================================
 * 2. COMIC HEAD VFX (rendered around the character's head)
 * ============================================================================ */
export const ComicVfx: React.FC<{
  vfx: ComicVfxType;
  frame: number;
}> = ({ vfx, frame }) => {
  if (!vfx || vfx === "none") return null;

  const pulse = 1 + Math.sin(frame * 0.42) * 0.08;
  const bob = Math.sin(frame * 0.25) * 4;

  switch (vfx) {
    case "shock_rays":
      return (
        <g transform={`scale(${pulse})`} stroke={INK} strokeWidth="4" strokeLinecap="round">
          <path d="M -88 -58 L -116 -78" stroke="#FACC15" strokeWidth="8" />
          <path d="M -88 -58 L -116 -78" />
          <path d="M -94 -22 L -126 -28" stroke="#FACC15" strokeWidth="7" />
          <path d="M -94 -22 L -126 -28" />
          <path d="M 88 -58 L 116 -78" stroke="#FACC15" strokeWidth="8" />
          <path d="M 88 -58 L 116 -78" />
          <path d="M 94 -22 L 126 -28" stroke="#FACC15" strokeWidth="7" />
          <path d="M 94 -22 L 126 -28" />
          <path d="M 0 -98 L 0 -128" stroke="#FACC15" strokeWidth="8" />
          <path d="M 0 -98 L 0 -128" />
        </g>
      );

    case "anger_cloud":
      return (
        <g transform={`translate(-74, ${-86 + bob * 0.5}) scale(${pulse})`}>
          <path
            d="M -26 6 C -36 -8 -20 -24 -4 -18 C 4 -32 28 -26 26 -8 C 40 -2 36 18 18 18 C 8 28 -14 26 -20 16 C -32 18 -34 10 -26 6 Z"
            fill="#374151"
            stroke={INK}
            strokeWidth="4.2"
            strokeLinejoin="round"
          />
          {/* Angry scribble inside cloud */}
          <path
            d="M -14 0 C -6 -12 8 -10 4 2 C 0 12 16 10 14 -2"
            fill="none"
            stroke="#EF4444"
            strokeWidth="4"
            strokeLinecap="round"
          />
        </g>
      );

    case "question_bang":
      return (
        <g transform={`translate(76, ${-74 + bob}) scale(${pulse})`}>
          <text
            x="0"
            y="0"
            fontFamily="'Montserrat', 'Arial Black', sans-serif"
            fontSize="58"
            fontWeight="900"
            fill="#FFE135"
            stroke={INK}
            strokeWidth="5"
            paintOrder="stroke fill"
          >
            ?!
          </text>
        </g>
      );

    case "lightbulb":
      return (
        <g transform={`translate(0, ${-124 + bob}) scale(${pulse})`}>
          {/* Rays */}
          <g stroke="#F59E0B" strokeWidth="4.5" strokeLinecap="round">
            <line x1="0" y1="-34" x2="0" y2="-46" />
            <line x1="-26" y1="-22" x2="-36" y2="-30" />
            <line x1="26" y1="-22" x2="36" y2="-30" />
            <line x1="-32" y1="2" x2="-44" y2="2" />
            <line x1="32" y1="2" x2="44" y2="2" />
          </g>
          <path
            d="M -18 -4 C -20 -20 -10 -28 0 -28 C 10 -28 20 -20 18 -4 C 16 6 10 10 10 18 L -10 18 C -10 10 -16 6 -18 -4 Z"
            fill="#FEF08A"
            stroke={INK}
            strokeWidth="4"
            strokeLinejoin="round"
          />
          <rect x="-8" y="18" width="16" height="9" rx="3" fill="#94A3B8" stroke={INK} strokeWidth="3.5" />
          <path d="M -5 4 L 0 -6 L 5 4" fill="none" stroke="#F59E0B" strokeWidth="3" strokeLinecap="round" />
        </g>
      );

    case "sweat_burst":
      return (
        <g transform={`translate(-84, ${-46 + bob})`}>
          <path
            d="M 0 -22 C 10 -6 10 6 0 6 C -10 6 -10 -6 0 -22 Z"
            fill="#7DD3FC"
            stroke={INK}
            strokeWidth="3.6"
          />
          <path
            d="M -22 -4 C -15 8 -15 16 -22 16 C -29 16 -29 8 -22 -4 Z"
            fill="#7DD3FC"
            stroke={INK}
            strokeWidth="3.2"
          />
        </g>
      );

    case "heart_pop":
      return (
        <g transform={`translate(78, ${-78 + bob}) scale(${pulse})`}>
          <path
            d="M 0 18 C -22 2 -26 -16 -10 -20 C -2 -22 0 -14 0 -10 C 0 -14 2 -22 10 -20 C 26 -16 22 2 0 18 Z"
            fill="#F43F5E"
            stroke={INK}
            strokeWidth="4"
            strokeLinejoin="round"
          />
        </g>
      );

    case "sparkle":
      return (
        <g transform={`scale(${pulse})`}>
          <path
            d="M 86 -76 L 92 -60 L 108 -54 L 92 -48 L 86 -32 L 80 -48 L 64 -54 L 80 -60 Z"
            fill="#FFE135"
            stroke={INK}
            strokeWidth="3.5"
            strokeLinejoin="round"
          />
          <path
            d="M -88 -62 L -84 -52 L -74 -48 L -84 -44 L -88 -34 L -92 -44 L -102 -48 L -92 -52 Z"
            fill="#FFE135"
            stroke={INK}
            strokeWidth="3"
            strokeLinejoin="round"
          />
        </g>
      );

    case "gloom_lines":
      return (
        <g opacity="0.65" transform={`translate(0, ${bob * 0.4})`}>
          <line x1="-88" y1="-84" x2="-88" y2="-28" stroke="#475569" strokeWidth="5" strokeLinecap="round" />
          <line x1="-74" y1="-98" x2="-74" y2="-46" stroke="#475569" strokeWidth="4.5" strokeLinecap="round" />
          <line x1="76" y1="-92" x2="76" y2="-42" stroke="#475569" strokeWidth="4.5" strokeLinecap="round" />
          <line x1="90" y1="-78" x2="90" y2="-24" stroke="#475569" strokeWidth="5" strokeLinecap="round" />
        </g>
      );

    default:
      return null;
  }
};

/* ============================================================================
 * 3. FULL-SCREEN COMIC SPEED LINES (punchlines & dramatic twists)
 * ============================================================================ */
export const SpeedLinesOverlay: React.FC<{ frame: number }> = ({ frame }) => {
  const step = Math.floor(frame / 2);
  const rays = 28;
  return (
    <svg
      width="1080"
      height="1920"
      viewBox="0 0 1080 1920"
      style={{
        position: "absolute",
        inset: 0,
        pointerEvents: "none",
      }}
    >
      <g transform="translate(540, 960)">
        {Array.from({ length: rays }).map((_, i) => {
          const angle = (i / rays) * Math.PI * 2 + (step % 3) * 0.04;
          const innerR = 390 + ((i * 37 + step * 19) % 120);
          const outerR = 1280;
          const spread = 0.022 + ((i % 3) * 0.008);
          const x1 = Math.cos(angle) * innerR;
          const y1 = Math.sin(angle) * innerR;
          const x2 = Math.cos(angle - spread) * outerR;
          const y2 = Math.sin(angle - spread) * outerR;
          const x3 = Math.cos(angle + spread) * outerR;
          const y3 = Math.sin(angle + spread) * outerR;
          return (
            <polygon
              key={i}
              points={`${x1},${y1} ${x2},${y2} ${x3},${y3}`}
              fill={i % 2 === 0 ? "#181A1F" : "#FFFFFF"}
              opacity={i % 2 === 0 ? 0.22 : 0.28}
            />
          );
        })}
      </g>
    </svg>
  );
};
