import React from "react";
import { OutfitStyle } from "./types";

export interface CharacterOutfitProps {
  style: OutfitStyle;
  primaryColor: string;
  accentColor: string;
}

const INK = "#141414";

export const CharacterOutfit: React.FC<CharacterOutfitProps> = ({
  style,
  primaryColor,
  accentColor,
}) => {
  switch (style) {
    case "blazer_skirt":
      // Exact reference left character: grey blazer + white shirt + dark skirt
      return (
        <g>
          {/* Skirt */}
          <path
            d="M -42 175 L 42 175 L 54 275 Q 0 284 -54 275 Z"
            fill={accentColor}
            stroke={INK}
            strokeWidth="6.5"
            strokeLinejoin="round"
          />
          {/* Inner white shirt */}
          <path
            d="M -38 78 L 38 78 L 42 178 L -42 178 Z"
            fill="#FFFFFF"
            stroke={INK}
            strokeWidth="6"
          />
          {/* Left & right blazer panels */}
          <path
            d="M -42 78 L -12 78 L -10 178 L -52 178 Z"
            fill={primaryColor}
            stroke={INK}
            strokeWidth="6.5"
            strokeLinejoin="round"
          />
          <path
            d="M 12 78 L 42 78 L 52 178 L 10 178 Z"
            fill={primaryColor}
            stroke={INK}
            strokeWidth="6.5"
            strokeLinejoin="round"
          />
          {/* Lapels */}
          <path d="M -26 78 L -8 122 L -18 136" fill="none" stroke={INK} strokeWidth="5" strokeLinejoin="round" />
          <path d="M 26 78 L 8 122 L 18 136" fill="none" stroke={INK} strokeWidth="5" strokeLinejoin="round" />
        </g>
      );

    case "dress_tie":
      // Exact reference right character: soft pastel A-line dress + bold tie
      return (
        <g>
          <path
            d="M -38 78 L 38 78 L 62 246 Q 0 256 -62 246 Z"
            fill={primaryColor}
            stroke={INK}
            strokeWidth="6.5"
            strokeLinejoin="round"
          />
          {/* Subtle stitched hem */}
          <path
            d="M -56 234 Q 0 242 56 234"
            fill="none"
            stroke={INK}
            strokeWidth="3"
            strokeDasharray="8 6"
            opacity="0.55"
          />
          {/* Collar */}
          <path d="M -26 78 L -4 106 L 0 94 L 4 106 L 26 78" fill="#FFFFFF" stroke={INK} strokeWidth="5" strokeLinejoin="round" />
          {/* Tie */}
          <path
            d="M -6 94 L 6 94 L 12 184 L 0 202 L -12 184 Z"
            fill={accentColor}
            stroke={INK}
            strokeWidth="5.5"
            strokeLinejoin="round"
          />
        </g>
      );

    case "suit_tie":
      return (
        <g>
          <path
            d="M -46 78 L 46 78 L 50 236 Q 0 244 -50 236 Z"
            fill={primaryColor}
            stroke={INK}
            strokeWidth="6.5"
            strokeLinejoin="round"
          />
          {/* Shirt V */}
          <path d="M -22 78 L 0 148 L 22 78 Z" fill="#FFFFFF" stroke={INK} strokeWidth="5" strokeLinejoin="round" />
          {/* Tie */}
          <path d="M -6 84 L 6 84 L 9 144 L 0 158 L -9 144 Z" fill={accentColor} stroke={INK} strokeWidth="4.5" strokeLinejoin="round" />
          {/* Buttons */}
          <circle cx="0" cy="176" r="4" fill={INK} />
          <circle cx="0" cy="204" r="4" fill={INK} />
        </g>
      );

    case "shirt_tie":
      return (
        <g>
          <path
            d="M -42 78 L 42 78 L 46 226 Q 0 234 -46 226 Z"
            fill={primaryColor}
            stroke={INK}
            strokeWidth="6.5"
            strokeLinejoin="round"
          />
          <path d="M -24 78 L -4 104 L 0 92 L 4 104 L 24 78" fill={primaryColor} stroke={INK} strokeWidth="4.8" strokeLinejoin="round" />
          <path d="M -6 92 L 6 92 L 10 182 L 0 198 L -10 182 Z" fill={accentColor} stroke={INK} strokeWidth="5" strokeLinejoin="round" />
        </g>
      );

    case "knit_vest":
      return (
        <g>
          <path
            d="M -42 78 L 42 78 L 48 228 Q 0 236 -48 228 Z"
            fill={primaryColor}
            stroke={INK}
            strokeWidth="6.5"
            strokeLinejoin="round"
          />
          {/* Inner shirt collar */}
          <path d="M -26 78 L 0 116 L 26 78 Z" fill={accentColor} stroke={INK} strokeWidth="5" strokeLinejoin="round" />
          {/* Open-knit texture dots */}
          <g fill={INK} opacity="0.22">
            <circle cx="-18" cy="142" r="3" />
            <circle cx="0" cy="142" r="3" />
            <circle cx="18" cy="142" r="3" />
            <circle cx="-18" cy="174" r="3" />
            <circle cx="0" cy="174" r="3" />
            <circle cx="18" cy="174" r="3" />
            <circle cx="-18" cy="206" r="3" />
            <circle cx="0" cy="206" r="3" />
            <circle cx="18" cy="206" r="3" />
          </g>
        </g>
      );

    case "hoodie":
      return (
        <g>
          <path
            d="M -46 78 L 46 78 L 54 232 Q 0 240 -54 232 Z"
            fill={primaryColor}
            stroke={INK}
            strokeWidth="6.5"
            strokeLinejoin="round"
          />
          {/* Hood collar + drawstrings */}
          <path d="M -30 78 Q 0 104 30 78" fill="none" stroke={INK} strokeWidth="5.5" strokeLinecap="round" />
          <line x1="-10" y1="92" x2="-12" y2="142" stroke={accentColor} strokeWidth="4.5" strokeLinecap="round" />
          <line x1="10" y1="92" x2="12" y2="142" stroke={accentColor} strokeWidth="4.5" strokeLinecap="round" />
          {/* Kangaroo pocket */}
          <path d="M -28 176 L 28 176 L 34 218 L -34 218 Z" fill={accentColor} opacity="0.3" stroke={INK} strokeWidth="4.5" strokeLinejoin="round" />
        </g>
      );

    case "lab_coat":
      return (
        <g>
          <path
            d="M -44 78 L 44 78 L 56 268 Q 0 276 -56 268 Z"
            fill="#FFFFFF"
            stroke={INK}
            strokeWidth="6.5"
            strokeLinejoin="round"
          />
          <path d="M -18 78 L 0 140 L 18 78 Z" fill={primaryColor} stroke={INK} strokeWidth="4.8" strokeLinejoin="round" />
          <line x1="0" y1="140" x2="0" y2="270" stroke={INK} strokeWidth="4.5" />
          <rect x="14" y="160" width="24" height="28" rx="4" fill="none" stroke={INK} strokeWidth="4" />
        </g>
      );

    default:
      // tshirt_casual
      return (
        <g>
          <path
            d="M -42 78 L 42 78 L 46 226 Q 0 234 -46 226 Z"
            fill={primaryColor}
            stroke={INK}
            strokeWidth="6.5"
            strokeLinejoin="round"
          />
          <path d="M -20 78 Q 0 98 20 78" fill="#FFFFFF" stroke={INK} strokeWidth="5" />
        </g>
      );
  }
};
