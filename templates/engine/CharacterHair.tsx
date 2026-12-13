import React from "react";
import { HairStyle } from "./types";

export interface CharacterHairProps {
  style: HairStyle;
  color: string;
  shadeColor?: string;
  layer: "back" | "front";
}

const INK = "#141414";

export const CharacterHair: React.FC<CharacterHairProps> = ({
  style,
  color,
  shadeColor = "rgba(0,0,0,0.22)",
  layer,
}) => {
  if (style === "bald_clean") return null;

  if (layer === "back") {
    switch (style) {
      case "bob_cut":
        return (
          <g>
            <path
              d="M -72 -18 C -86 15 -84 56 -66 72 L -36 62 L 36 62 L 66 72 C 84 56 86 15 72 -18 C 62 -76 -62 -76 -72 -18 Z"
              fill={color}
              stroke={INK}
              strokeWidth="6.5"
              strokeLinejoin="round"
            />
          </g>
        );
      case "curly_bun":
        return (
          <g>
            {/* Top curly bun */}
            <path
              d="M -34 -72 C -42 -96 -12 -112 6 -94 C 24 -110 46 -88 32 -68 Z"
              fill={color}
              stroke={INK}
              strokeWidth="6.5"
              strokeLinejoin="round"
            />
            {/* Side curls behind head */}
            <circle cx="-68" cy="14" r="22" fill={color} stroke={INK} strokeWidth="6" />
            <circle cx="68" cy="14" r="22" fill={color} stroke={INK} strokeWidth="6" />
            <circle cx="-74" cy="-14" r="20" fill={color} stroke={INK} strokeWidth="6" />
            <circle cx="74" cy="-14" r="20" fill={color} stroke={INK} strokeWidth="6" />
          </g>
        );
      case "ponytail":
        return (
          <path
            d="M 42 -42 C 92 -52 114 -2 92 48 C 78 68 58 64 56 44 C 66 16 62 -10 42 -16 Z"
            fill={color}
            stroke={INK}
            strokeWidth="6.5"
            strokeLinejoin="round"
          />
        );
      case "long_wavy":
        return (
          <path
            d="M -74 -20 C -92 24 -94 82 -76 122 L 76 122 C 94 82 92 24 74 -20 C 62 -82 -62 -82 -74 -20 Z"
            fill={color}
            stroke={INK}
            strokeWidth="6.5"
            strokeLinejoin="round"
          />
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
            d="M -72 -12 C -74 -62 -36 -84 0 -84 C 38 -84 74 -60 72 -12 C 62 -36 32 -40 4 -58 C -14 -34 -44 -34 -72 -12 Z"
            fill={color}
            stroke={INK}
            strokeWidth="6.5"
            strokeLinejoin="round"
          />
          <path
            d="M -52 -56 C -22 -74 22 -74 52 -54 C 24 -60 -20 -60 -52 -56 Z"
            fill={shadeColor}
          />
        </g>
      );

    case "curly_bun":
      return (
        <g>
          <path
            d="M -70 -16 C -74 -58 -40 -82 0 -82 C 42 -82 74 -56 70 -16 C 54 -36 30 -34 10 -46 C -8 -30 -44 -36 -70 -16 Z"
            fill={color}
            stroke={INK}
            strokeWidth="6.5"
            strokeLinejoin="round"
          />
          <path d="M -38 -62 Q -12 -74 14 -62" fill="none" stroke={INK} strokeWidth="4.2" strokeLinecap="round" />
        </g>
      );

    case "ponytail":
    case "long_wavy":
      return (
        <path
          d="M -70 -14 C -72 -62 -36 -84 0 -84 C 38 -84 72 -62 70 -14 C 48 -36 18 -38 -6 -54 C -24 -36 -50 -34 -70 -14 Z"
          fill={color}
          stroke={INK}
          strokeWidth="6.5"
          strokeLinejoin="round"
        />
      );

    case "short_side_part":
      return (
        <g>
          <path
            d="M -68 -18 C -72 -64 -34 -88 8 -86 C 48 -84 72 -58 68 -18 C 52 -42 22 -44 -14 -52 C -32 -40 -52 -36 -68 -18 Z"
            fill={color}
            stroke={INK}
            strokeWidth="6.5"
            strokeLinejoin="round"
          />
          <path d="M -14 -52 Q -4 -74 12 -82" fill="none" stroke={INK} strokeWidth="4" strokeLinecap="round" />
        </g>
      );

    case "spiky":
      return (
        <path
          d="M -68 -18 L -76 -52 L -46 -46 L -34 -88 L -8 -62 L 16 -92 L 34 -60 L 66 -74 L 68 -18 C 44 -42 -44 -42 -68 -18 Z"
          fill={color}
          stroke={INK}
          strokeWidth="6.5"
          strokeLinejoin="round"
        />
      );

    case "messy_bangs":
      return (
        <path
          d="M -70 -14 C -74 -64 -36 -86 0 -86 C 38 -86 74 -64 70 -14 L 52 -38 L 34 -22 L 14 -42 L -6 -20 L -28 -40 L -50 -24 Z"
          fill={color}
          stroke={INK}
          strokeWidth="6.5"
          strokeLinejoin="round"
        />
      );

    case "slick_back":
      return (
        <path
          d="M -68 -20 C -68 -66 -32 -88 6 -86 C 46 -84 70 -60 68 -20 C 48 -46 -48 -46 -68 -20 Z"
          fill={color}
          stroke={INK}
          strokeWidth="6.5"
          strokeLinejoin="round"
        />
      );

    case "buzz_cut":
      return (
        <path
          d="M -66 -24 C -62 -64 -30 -78 0 -78 C 30 -78 62 -64 66 -24 C 42 -44 -42 -44 -66 -24 Z"
          fill={color}
          stroke={INK}
          strokeWidth="6"
          strokeLinejoin="round"
        />
      );

    default:
      return null;
  }
};
