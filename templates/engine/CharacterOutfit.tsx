import React from "react";
import { OutfitStyle } from "./types";

export interface CharacterOutfitProps {
  style: OutfitStyle;
  primaryColor: string;
  accentColor: string;
}

const INK = "#181A1F";
const SHADE = "rgba(18, 24, 38, 0.18)";
const HIGHLIGHT = "rgba(255, 255, 255, 0.18)";

/**
 * Cartoon Pro 3/4 Illustrated Outfits:
 * Organic shoulder slope, neck collar integration, 2-tone cel-shading
 * on the back-left side, subtle fabric fold lines, and crisp outer/inner stroke hierarchy.
 */
export const CharacterOutfit: React.FC<CharacterOutfitProps> = ({
  style,
  primaryColor,
  accentColor,
}) => {
  switch (style) {
    case "blazer_skirt":
      return (
        <g>
          {/* Skirt with subtle flare & cel-shade */}
          <path
            d="M -42 182 L 42 182 L 56 276 Q 4 288 -54 276 Z"
            fill={accentColor}
            stroke={INK}
            strokeWidth="5.8"
            strokeLinejoin="round"
          />
          <path
            d="M -42 184 L -10 184 L -18 280 Q -40 280 -52 274 Z"
            fill={SHADE}
          />
          {/* Inner white blouse */}
          <path
            d="M -38 82 Q 0 74 38 82 L 42 186 L -42 186 Z"
            fill="#FFFFFF"
            stroke={INK}
            strokeWidth="5"
          />
          {/* Left & right blazer panels */}
          <path
            d="M -44 84 C -26 78 -14 80 -8 82 L -6 190 L -54 186 C -52 146 -50 110 -44 84 Z"
            fill={primaryColor}
            stroke={INK}
            strokeWidth="5.8"
            strokeLinejoin="round"
          />
          <path
            d="M 14 82 C 26 80 38 82 46 86 C 52 114 54 148 52 186 L 12 190 Z"
            fill={primaryColor}
            stroke={INK}
            strokeWidth="5.8"
            strokeLinejoin="round"
          />
          {/* Back-side cel shading */}
          <path
            d="M -44 86 L -24 84 L -28 186 L -52 184 Z"
            fill={SHADE}
          />
          {/* Crisp lapels */}
          <path
            d="M -26 80 L -6 128 L -18 140"
            fill="none"
            stroke={INK}
            strokeWidth="3.6"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path
            d="M 28 82 L 10 128 L 22 140"
            fill="none"
            stroke={INK}
            strokeWidth="3.6"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          {/* Subtle pocket & fold */}
          <line x1="-42" y1="158" x2="-22" y2="158" stroke={INK} strokeWidth="2.8" strokeLinecap="round" />
          <line x1="22" y1="158" x2="42" y2="158" stroke={INK} strokeWidth="2.8" strokeLinecap="round" />
        </g>
      );

    case "dress_tie":
      return (
        <g>
          <path
            d="M -42 84 Q 0 74 42 84 L 64 248 Q 2 260 -62 248 Z"
            fill={primaryColor}
            stroke={INK}
            strokeWidth="5.8"
            strokeLinejoin="round"
          />
          {/* Cel-shading left side */}
          <path
            d="M -42 86 L -14 82 L -26 254 Q -46 252 -60 246 Z"
            fill={SHADE}
          />
          {/* Subtle highlight right edge */}
          <path
            d="M 30 92 L 46 238"
            fill="none"
            stroke={HIGHLIGHT}
            strokeWidth="7"
            strokeLinecap="round"
          />
          {/* Stitched hem */}
          <path
            d="M -55 236 Q 2 246 57 236"
            fill="none"
            stroke={INK}
            strokeWidth="2.6"
            strokeDasharray="8 6"
            opacity="0.48"
          />
          {/* Crisp white collar */}
          <path
            d="M -26 80 L -2 108 L 4 94 L 10 108 L 28 80"
            fill="#FFFFFF"
            stroke={INK}
            strokeWidth="4.2"
            strokeLinejoin="round"
          />
          {/* Tie (shifted slightly right for 3/4) */}
          <path
            d="M -2 94 L 10 94 L 16 184 L 4 202 L -8 184 Z"
            fill={accentColor}
            stroke={INK}
            strokeWidth="4.4"
            strokeLinejoin="round"
          />
          <line x1="-2" y1="108" x2="10" y2="108" stroke={INK} strokeWidth="2.8" />
        </g>
      );

    case "suit_tie":
      return (
        <g>
          <path
            d="M -48 84 Q 0 74 48 84 C 54 134 54 188 50 236 Q 2 246 -50 236 C -54 188 -54 134 -48 84 Z"
            fill={primaryColor}
            stroke={INK}
            strokeWidth="5.8"
            strokeLinejoin="round"
          />
          {/* Cel-shading */}
          <path
            d="M -46 86 L -18 82 L -24 238 Q -38 238 -48 234 Z"
            fill={SHADE}
          />
          {/* Shirt V */}
          <path
            d="M -20 80 L 4 152 L 26 80 Z"
            fill="#FFFFFF"
            stroke={INK}
            strokeWidth="4.2"
            strokeLinejoin="round"
          />
          {/* Tie */}
          <path
            d="M -2 84 L 10 84 L 13 144 L 4 158 L -5 144 Z"
            fill={accentColor}
            stroke={INK}
            strokeWidth="3.8"
            strokeLinejoin="round"
          />
          {/* Suit lapels */}
          <path
            d="M -20 80 L -14 114 L -24 124 L 4 156"
            fill="none"
            stroke={INK}
            strokeWidth="3.4"
            strokeLinejoin="round"
          />
          <path
            d="M 26 80 L 22 114 L 30 124 L 4 156"
            fill="none"
            stroke={INK}
            strokeWidth="3.4"
            strokeLinejoin="round"
          />
          {/* Pocket square + buttons */}
          <path d="M 20 128 L 36 128 L 32 120 Z" fill={accentColor} stroke={INK} strokeWidth="2.4" />
          <line x1="18" y1="130" x2="38" y2="130" stroke={INK} strokeWidth="2.8" strokeLinecap="round" />
          <circle cx="4" cy="178" r="4.2" fill={INK} />
          <circle cx="4" cy="206" r="4.2" fill={INK} />
        </g>
      );

    case "shirt_tie":
      return (
        <g>
          <path
            d="M -44 84 Q 0 74 44 84 C 50 132 50 184 46 228 Q 2 238 -46 228 C -50 184 -50 132 -44 84 Z"
            fill={primaryColor}
            stroke={INK}
            strokeWidth="5.8"
            strokeLinejoin="round"
          />
          <path
            d="M -42 86 L -16 82 L -22 230 Q -36 230 -44 226 Z"
            fill={SHADE}
          />
          {/* Collar */}
          <path
            d="M -24 80 L -2 106 L 4 94 L 10 106 L 28 80"
            fill={primaryColor}
            stroke={INK}
            strokeWidth="4"
            strokeLinejoin="round"
          />
          {/* Tie */}
          <path
            d="M -2 92 L 10 92 L 14 182 L 4 198 L -6 182 Z"
            fill={accentColor}
            stroke={INK}
            strokeWidth="4.2"
            strokeLinejoin="round"
          />
          {/* Chest pocket + subtle crease */}
          <path d="M 18 124 L 36 124 L 36 142 Q 27 148 18 142 Z" fill="none" stroke={INK} strokeWidth="2.8" />
          <path d="M -30 198 Q -12 204 2 200" fill="none" stroke={INK} strokeWidth="2.4" opacity="0.4" strokeLinecap="round" />
        </g>
      );

    case "knit_vest":
      return (
        <g>
          <path
            d="M -44 84 Q 0 74 44 84 C 50 132 52 184 48 230 Q 2 240 -48 230 C -52 184 -50 132 -44 84 Z"
            fill={primaryColor}
            stroke={INK}
            strokeWidth="5.8"
            strokeLinejoin="round"
          />
          <path
            d="M -42 86 L -16 82 L -22 232 Q -36 232 -46 228 Z"
            fill={SHADE}
          />
          {/* Inner shirt collar */}
          <path
            d="M -24 80 L 4 118 L 28 80 Z"
            fill={accentColor}
            stroke={INK}
            strokeWidth="4.2"
            strokeLinejoin="round"
          />
          {/* Ribbed hem */}
          <path d="M -46 214 Q 2 222 46 214" fill="none" stroke={INK} strokeWidth="3" />
          {/* Subtle argyle/knit accents */}
          <g fill={INK} opacity="0.18">
            <circle cx="-14" cy="146" r="3" />
            <circle cx="4" cy="146" r="3" />
            <circle cx="22" cy="146" r="3" />
            <circle cx="-14" cy="176" r="3" />
            <circle cx="4" cy="176" r="3" />
            <circle cx="22" cy="176" r="3" />
          </g>
        </g>
      );

    case "hoodie":
      return (
        <g>
          <path
            d="M -48 84 Q 0 74 48 84 C 56 134 58 186 54 234 Q 2 244 -54 234 C -58 186 -56 134 -48 84 Z"
            fill={primaryColor}
            stroke={INK}
            strokeWidth="5.8"
            strokeLinejoin="round"
          />
          <path
            d="M -46 86 L -18 82 L -26 236 Q -42 236 -52 232 Z"
            fill={SHADE}
          />
          {/* Hood bunched collar + drawstrings */}
          <path
            d="M -34 80 Q 2 108 34 80"
            fill={primaryColor}
            stroke={INK}
            strokeWidth="4.6"
            strokeLinecap="round"
          />
          <path d="M -8 96 Q -12 122 -10 146" fill="none" stroke={accentColor} strokeWidth="4" strokeLinecap="round" />
          <path d="M 12 96 Q 16 122 14 146" fill="none" stroke={accentColor} strokeWidth="4" strokeLinecap="round" />
          {/* Kangaroo pocket */}
          <path
            d="M -26 176 L 30 176 L 38 220 L -32 220 Z"
            fill={SHADE}
            stroke={INK}
            strokeWidth="3.8"
            strokeLinejoin="round"
          />
          {/* Waistband */}
          <path d="M -52 222 Q 2 230 52 222" fill="none" stroke={INK} strokeWidth="3.2" />
        </g>
      );

    case "lab_coat":
      return (
        <g>
          <path
            d="M -46 84 Q 0 74 46 84 C 54 144 58 214 56 270 Q 2 280 -56 270 C -58 214 -54 144 -46 84 Z"
            fill="#FFFFFF"
            stroke={INK}
            strokeWidth="5.8"
            strokeLinejoin="round"
          />
          <path
            d="M -44 86 L -18 82 L -28 272 Q -44 272 -54 268 Z"
            fill="rgba(30, 42, 62, 0.1)"
          />
          <path
            d="M -18 80 L 4 144 L 22 80 Z"
            fill={primaryColor}
            stroke={INK}
            strokeWidth="4.2"
            strokeLinejoin="round"
          />
          <line x1="4" y1="144" x2="4" y2="274" stroke={INK} strokeWidth="3.6" />
          <rect x="16" y="162" width="24" height="28" rx="4" fill="none" stroke={INK} strokeWidth="3.2" />
          <line x1="22" y1="154" x2="22" y2="164" stroke={accentColor} strokeWidth="3.5" strokeLinecap="round" />
        </g>
      );

    default:
      // tshirt_casual
      return (
        <g>
          <path
            d="M -44 84 Q 0 74 44 84 C 50 132 50 184 46 228 Q 2 238 -46 228 C -50 184 -50 132 -44 84 Z"
            fill={primaryColor}
            stroke={INK}
            strokeWidth="5.8"
            strokeLinejoin="round"
          />
          <path
            d="M -42 86 L -16 82 L -22 230 Q -36 230 -44 226 Z"
            fill={SHADE}
          />
          {/* Crew neck rib */}
          <path
            d="M -22 80 Q 2 102 24 80"
            fill="#FFFFFF"
            stroke={INK}
            strokeWidth="4.4"
            strokeLinecap="round"
          />
          {/* Subtle fabric fold */}
          <path d="M -28 192 Q -8 198 6 194" fill="none" stroke={INK} strokeWidth="2.4" opacity="0.38" strokeLinecap="round" />
          <path d="M 16 144 Q 28 148 38 142" fill="none" stroke={INK} strokeWidth="2.4" opacity="0.32" strokeLinecap="round" />
        </g>
      );
  }
};
