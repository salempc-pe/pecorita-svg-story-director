import React from "react";
import { HairStyle } from "./types";

export interface CharacterHairProps {
  style: HairStyle;
  color: string;
  shadeColor?: string;
  layer: "back" | "front";
}

const INK = "#181A1F";
const HIGHLIGHT = "rgba(255, 255, 255, 0.24)";

/**
 * Cartoon Pro 2-Tone Cel-Shaded Hair with Specular Gloss & Fine Strand Detail.
 * Tailored for organic 3/4 head silhouette (facing right by default).
 */
export const CharacterHair: React.FC<CharacterHairProps> = ({
  style,
  color,
  shadeColor = "rgba(18, 22, 34, 0.24)",
  layer,
}) => {
  if (style === "bald_clean") return null;

  if (layer === "back") {
    switch (style) {
      case "bob_cut":
        return (
          <g>
            <path
              d="M -76 -16 C -90 22 -86 64 -64 80 L -28 70 L 34 70 L 64 76 C 80 58 82 16 70 -18 C 58 -80 -64 -80 -76 -16 Z"
              fill={color}
              stroke={INK}
              strokeWidth="5.8"
              strokeLinejoin="round"
            />
            {/* Interior back shadow for depth */}
            <path
              d="M -72 16 C -76 48 -68 68 -54 76 L 52 72 C 62 56 64 32 60 14 Z"
              fill={shadeColor}
            />
          </g>
        );

      case "curly_bun":
        return (
          <g>
            {/* Voluminous top-back bun */}
            <path
              d="M -46 -64 C -58 -92 -28 -112 -6 -94 C 14 -112 40 -90 24 -64 Z"
              fill={color}
              stroke={INK}
              strokeWidth="5.8"
              strokeLinejoin="round"
            />
            <path
              d="M -38 -82 Q -14 -96 6 -82"
              fill="none"
              stroke={HIGHLIGHT}
              strokeWidth="5"
              strokeLinecap="round"
            />
            {/* Side curls behind head */}
            <circle cx="-70" cy="14" r="22" fill={color} stroke={INK} strokeWidth="5.5" />
            <circle cx="-76" cy="-14" r="20" fill={color} stroke={INK} strokeWidth="5.5" />
            <circle cx="64" cy="10" r="18" fill={color} stroke={INK} strokeWidth="5.5" />
            <circle cx="-68" cy="18" r="14" fill={shadeColor} />
          </g>
        );

      case "ponytail":
        return (
          <g>
            {/* Ponytail sweeps to back-left (-X) in 3/4 facing right */}
            <path
              d="M -46 -38 C -98 -48 -118 4 -94 56 C -80 78 -56 72 -54 48 C -64 18 -60 -6 -42 -14 Z"
              fill={color}
              stroke={INK}
              strokeWidth="5.8"
              strokeLinejoin="round"
            />
            <path
              d="M -86 12 C -94 34 -88 56 -72 66 C -64 56 -64 34 -72 12 Z"
              fill={shadeColor}
            />
            {/* Hair tie band */}
            <ellipse
              cx="-52"
              cy="-28"
              rx="8"
              ry="13"
              transform="rotate(-18 -52 -28)"
              fill="#D9534F"
              stroke={INK}
              strokeWidth="3.5"
            />
          </g>
        );

      case "long_wavy":
        return (
          <g>
            <path
              d="M -76 -18 C -98 28 -98 90 -78 134 C -54 142 36 140 66 126 C 84 84 84 26 70 -18 C 58 -84 -64 -84 -76 -18 Z"
              fill={color}
              stroke={INK}
              strokeWidth="5.8"
              strokeLinejoin="round"
            />
            <path
              d="M -78 30 C -88 76 -84 114 -72 132 L 58 124 C 66 94 68 58 62 28 Z"
              fill={shadeColor}
            />
          </g>
        );

      default:
        return null;
    }
  }

  // FRONT HAIR LAYER (over head outline)
  switch (style) {
    case "bob_cut":
      return (
        <g>
          <path
            d="M -74 -10 C -76 -64 -38 -88 2 -88 C 42 -88 74 -62 70 -14 C 58 -36 32 -40 8 -58 C -10 -34 -42 -30 -74 -10 Z"
            fill={color}
            stroke={INK}
            strokeWidth="5.8"
            strokeLinejoin="round"
          />
          {/* Cel-shade back crescent */}
          <path
            d="M -70 -16 C -70 -56 -42 -80 -10 -84 C -36 -66 -46 -40 -54 -22 Z"
            fill={shadeColor}
          />
          {/* Glossy highlight arc */}
          <path
            d="M -22 -70 Q 10 -78 38 -62"
            fill="none"
            stroke={HIGHLIGHT}
            strokeWidth="6.5"
            strokeLinecap="round"
          />
          {/* Fine strand line */}
          <path
            d="M 8 -58 Q -2 -74 -14 -82"
            fill="none"
            stroke={INK}
            strokeWidth="3"
            strokeLinecap="round"
          />
        </g>
      );

    case "curly_bun":
      return (
        <g>
          <path
            d="M -72 -14 C -76 -60 -40 -86 2 -86 C 44 -86 72 -58 68 -16 C 52 -36 30 -34 12 -46 C -8 -30 -44 -34 -72 -14 Z"
            fill={color}
            stroke={INK}
            strokeWidth="5.8"
            strokeLinejoin="round"
          />
          <path
            d="M -68 -18 C -68 -54 -40 -78 -12 -82 C -36 -64 -44 -40 -52 -24 Z"
            fill={shadeColor}
          />
          <path
            d="M -24 -68 Q 8 -78 36 -62"
            fill="none"
            stroke={HIGHLIGHT}
            strokeWidth="6"
            strokeLinecap="round"
          />
          <path
            d="M -38 -60 Q -12 -72 14 -60"
            fill="none"
            stroke={INK}
            strokeWidth="3.2"
            strokeLinecap="round"
          />
        </g>
      );

    case "ponytail":
    case "long_wavy":
      return (
        <g>
          <path
            d="M -72 -12 C -74 -64 -38 -88 2 -88 C 42 -88 72 -64 68 -14 C 48 -36 20 -38 -4 -54 C -24 -36 -50 -32 -72 -12 Z"
            fill={color}
            stroke={INK}
            strokeWidth="5.8"
            strokeLinejoin="round"
          />
          <path
            d="M -68 -18 C -68 -56 -40 -80 -10 -84 C -36 -64 -44 -42 -52 -24 Z"
            fill={shadeColor}
          />
          <path
            d="M -18 -70 Q 12 -78 38 -62"
            fill="none"
            stroke={HIGHLIGHT}
            strokeWidth="6"
            strokeLinecap="round"
          />
          <path
            d="M -4 -54 Q -10 -72 -22 -80"
            fill="none"
            stroke={INK}
            strokeWidth="3"
            strokeLinecap="round"
          />
        </g>
      );

    case "short_side_part":
      return (
        <g>
          <path
            d="M -70 -10 C -74 -64 -34 -90 10 -88 C 52 -86 74 -58 66 -18 C 50 -42 22 -44 -14 -52 C -34 -38 -52 -30 -70 -10 Z"
            fill={color}
            stroke={INK}
            strokeWidth="5.8"
            strokeLinejoin="round"
          />
          {/* Sideburn */}
          <path
            d="M -68 -16 L -60 8 L -52 -10 Z"
            fill={color}
            stroke={INK}
            strokeWidth="4.2"
            strokeLinejoin="round"
          />
          <path
            d="M -66 -20 C -66 -56 -38 -80 -10 -84 C -36 -64 -44 -44 -54 -24 Z"
            fill={shadeColor}
          />
          <path
            d="M -10 -72 Q 18 -78 44 -60"
            fill="none"
            stroke={HIGHLIGHT}
            strokeWidth="6"
            strokeLinecap="round"
          />
          <path
            d="M -14 -52 Q -4 -74 14 -84"
            fill="none"
            stroke={INK}
            strokeWidth="3.2"
            strokeLinecap="round"
          />
        </g>
      );

    case "spiky":
      return (
        <g>
          <path
            d="M -70 -14 L -80 -50 L -50 -46 L -38 -90 L -10 -64 L 18 -94 L 36 -62 L 68 -74 L 66 -18 C 44 -42 -42 -42 -70 -14 Z"
            fill={color}
            stroke={INK}
            strokeWidth="5.8"
            strokeLinejoin="round"
          />
          <path
            d="M -66 -20 L -74 -48 L -48 -44 L -36 -82 L -20 -52 L -46 -34 Z"
            fill={shadeColor}
          />
          <path
            d="M 8 -74 L 22 -58 M 36 -62 L 50 -52"
            fill="none"
            stroke={HIGHLIGHT}
            strokeWidth="4.5"
            strokeLinecap="round"
          />
        </g>
      );

    case "messy_bangs":
      return (
        <g>
          <path
            d="M -72 -12 C -76 -66 -38 -90 2 -90 C 42 -90 74 -64 68 -14 L 52 -38 L 36 -20 L 16 -42 L -4 -20 L -26 -40 L -48 -22 Z"
            fill={color}
            stroke={INK}
            strokeWidth="5.8"
            strokeLinejoin="round"
          />
          <path
            d="M -68 -18 C -68 -56 -40 -82 -10 -86 C -36 -66 -46 -44 -54 -24 Z"
            fill={shadeColor}
          />
          <path
            d="M -18 -72 Q 12 -80 38 -64"
            fill="none"
            stroke={HIGHLIGHT}
            strokeWidth="6"
            strokeLinecap="round"
          />
        </g>
      );

    case "slick_back":
      return (
        <g>
          <path
            d="M -70 -16 C -70 -68 -32 -92 8 -90 C 48 -88 70 -60 66 -20 C 46 -46 -46 -46 -70 -16 Z"
            fill={color}
            stroke={INK}
            strokeWidth="5.8"
            strokeLinejoin="round"
          />
          <path
            d="M -66 -22 C -64 -58 -36 -82 -8 -86 C -34 -68 -44 -46 -54 -26 Z"
            fill={shadeColor}
          />
          {/* Slick combed lines + sheen */}
          <path
            d="M -32 -66 Q 4 -78 38 -64"
            fill="none"
            stroke={HIGHLIGHT}
            strokeWidth="6"
            strokeLinecap="round"
          />
          <path
            d="M -26 -54 Q 6 -64 34 -54"
            fill="none"
            stroke={INK}
            strokeWidth="2.8"
            strokeLinecap="round"
            opacity="0.55"
          />
        </g>
      );

    case "buzz_cut":
      return (
        <g>
          <path
            d="M -68 -20 C -64 -64 -30 -80 2 -80 C 34 -80 62 -64 64 -24 C 42 -44 -42 -44 -68 -20 Z"
            fill={color}
            stroke={INK}
            strokeWidth="5.5"
            strokeLinejoin="round"
          />
          <path
            d="M -64 -24 C -60 -56 -34 -74 -8 -76 C -32 -62 -44 -44 -54 -28 Z"
            fill={shadeColor}
          />
          <path
            d="M -12 -66 Q 12 -72 34 -60"
            fill="none"
            stroke={HIGHLIGHT}
            strokeWidth="4.5"
            strokeLinecap="round"
          />
        </g>
      );

    default:
      return null;
  }
};
