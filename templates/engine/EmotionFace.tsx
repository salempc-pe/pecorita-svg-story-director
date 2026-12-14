import React from "react";
import { EmotionType } from "./types";

export interface EmotionFaceProps {
  emotion: EmotionType;
  /** 0 = closed, 0..1 = open mouth amplitude driven by speech/lip-sync */
  talkLevel?: number;
  isBlinking?: boolean;
  frame?: number;
}

const INK = "#181A1F";
const BLUSH = "#F598A8";
const SWEAT = "#7BC8F6";
const TEAR = "#5EB4F5";
const RED_ANGER = "#E03838";
const MOUTH_DARK = "#5C2228";
const TONGUE = "#D96672";

/**
 * 3/4 Perspective Cartoon Pro Face:
 * Features are shifted slightly right (+7px) toward the facing direction
 * so characters genuinely look AT each other when facing left/right.
 */
export const EmotionFace: React.FC<EmotionFaceProps> = ({
  emotion,
  talkLevel = 0,
  isBlinking = false,
  frame = 0,
}) => {
  const speaking = talkLevel > 0.14;
  const mouthH = Math.min(1, talkLevel) * 16;
  const visemePhase = Math.floor(frame / 3) % 4;
  const shakeX =
    emotion === "furious" || emotion === "scared"
      ? Math.sin(frame * 2.4) * 1.8
      : 0;

  // Dramatic comic forehead gloom/shadow for intense emotions
  const renderDramaticForeheadShadow = () => {
    if (
      emotion === "furious" ||
      emotion === "angry" ||
      emotion === "scared" ||
      emotion === "suspicious"
    ) {
      const gradColor =
        emotion === "furious" || emotion === "angry" ? "#2E1A22" : "#222E44";
      return (
        <g opacity={emotion === "furious" ? 0.34 : 0.22}>
          <path
            d="M -60 -36 C -42 -66 44 -66 60 -32 C 34 -18 -26 -16 -60 -36 Z"
            fill={gradColor}
          />
          {/* Subtle vertical manga/comic tension hatch lines */}
          <line x1="-30" y1="-54" x2="-30" y2="-32" stroke={gradColor} strokeWidth="2.5" strokeLinecap="round" />
          <line x1="-14" y1="-58" x2="-14" y2="-30" stroke={gradColor} strokeWidth="2.5" strokeLinecap="round" />
          <line x1="4" y1="-58" x2="4" y2="-28" stroke={gradColor} strokeWidth="2.5" strokeLinecap="round" />
          <line x1="22" y1="-56" x2="22" y2="-30" stroke={gradColor} strokeWidth="2.5" strokeLinecap="round" />
          <line x1="38" y1="-50" x2="38" y2="-32" stroke={gradColor} strokeWidth="2.5" strokeLinecap="round" />
        </g>
      );
    }
    return null;
  };

  // Subtle 3/4 cartoon nose
  const renderNose = () => (
    <path
      d="M 10 2 Q 16 7 11 12"
      fill="none"
      stroke={INK}
      strokeWidth="3.2"
      strokeLinecap="round"
      opacity="0.72"
    />
  );

  // 3/4 eye anchors: left eye = -13, right (front) eye = 27
  const renderEyes = () => {
    if (
      isBlinking &&
      emotion !== "shocked" &&
      emotion !== "furious" &&
      emotion !== "scared"
    ) {
      return (
        <g>
          <path
            d="M -23 -3 Q -13 4 -3 -3"
            fill="none"
            stroke={INK}
            strokeWidth="4.6"
            strokeLinecap="round"
          />
          <path
            d="M 17 -3 Q 27 4 36 -3"
            fill="none"
            stroke={INK}
            strokeWidth="4.6"
            strokeLinecap="round"
          />
        </g>
      );
    }

    switch (emotion) {
      case "laughing":
        return (
          <g>
            <path
              d="M -24 -3 Q -13 -17 -2 -3"
              fill="none"
              stroke={INK}
              strokeWidth="5"
              strokeLinecap="round"
            />
            <path
              d="M 16 -3 Q 27 -17 37 -3"
              fill="none"
              stroke={INK}
              strokeWidth="5"
              strokeLinecap="round"
            />
            <ellipse cx="-26" cy="11" rx="9" ry="5" fill={BLUSH} opacity="0.62" />
            <ellipse cx="40" cy="11" rx="8.5" ry="5" fill={BLUSH} opacity="0.62" />
          </g>
        );

      case "happy":
        return (
          <g>
            <ellipse cx="-13" cy="-4" rx="9.5" ry="13.5" fill={INK} />
            <ellipse cx="27" cy="-4" rx="9" ry="13.5" fill={INK} />
            <circle cx="-9.5" cy="-9.5" r="3.4" fill="#FFFFFF" />
            <circle cx="30" cy="-9.5" r="3.4" fill="#FFFFFF" />
            <circle cx="-15" cy="1" r="1.5" fill="#FFFFFF" opacity="0.75" />
            <circle cx="24.5" cy="1" r="1.5" fill="#FFFFFF" opacity="0.75" />
            <ellipse cx="-26" cy="12" rx="8.5" ry="4.5" fill={BLUSH} opacity="0.55" />
            <ellipse cx="40" cy="12" rx="8" ry="4.5" fill={BLUSH} opacity="0.55" />
          </g>
        );

      case "love":
        return (
          <g>
            <path
              d="M -13 7 C -25 -2 -27 -15 -17 -17 C -12 -18 -10 -13 -13 -10 C -16 -13 -14 -18 -9 -17 C 1 -15 -1 -2 -13 7 Z"
              fill={RED_ANGER}
              stroke={INK}
              strokeWidth="2.5"
            />
            <path
              d="M 27 7 C 15 -2 13 -15 23 -17 C 28 -18 30 -13 27 -10 C 24 -13 26 -18 31 -17 C 41 -15 39 -2 27 7 Z"
              fill={RED_ANGER}
              stroke={INK}
              strokeWidth="2.5"
            />
            <ellipse cx="-26" cy="13" rx="9.5" ry="5" fill={BLUSH} opacity="0.7" />
            <ellipse cx="40" cy="13" rx="9" ry="5" fill={BLUSH} opacity="0.7" />
          </g>
        );

      case "shocked":
      case "scared":
        return (
          <g>
            <ellipse
              cx="-13"
              cy="-4"
              rx="12.5"
              ry="16.5"
              fill="#FFFFFF"
              stroke={INK}
              strokeWidth="4.6"
            />
            <ellipse
              cx="27"
              cy="-4"
              rx="11.8"
              ry="16.5"
              fill="#FFFFFF"
              stroke={INK}
              strokeWidth="4.6"
            />
            <circle
              cx="-11"
              cy="-3"
              r={emotion === "scared" ? 3.2 : 4.4}
              fill={INK}
            />
            <circle
              cx="29"
              cy="-3"
              r={emotion === "scared" ? 3.2 : 4.4}
              fill={INK}
            />
            {/* Tiny glint */}
            <circle cx="-12.5" cy="-5" r="1.4" fill="#FFFFFF" />
            <circle cx="27.5" cy="-5" r="1.4" fill="#FFFFFF" />
          </g>
        );

      case "tired":
      case "deadpan":
      case "suspicious":
        return (
          <g>
            <ellipse cx="-13" cy="-2" rx="9.5" ry="11" fill={INK} />
            <ellipse cx="27" cy="-2" rx="9" ry="11" fill={INK} />
            <circle cx="-10" cy="-1" r="2.2" fill="#FFFFFF" />
            <circle cx="29.5" cy="-1" r="2.2" fill="#FFFFFF" />
            {/* Heavy upper eyelid cut */}
            <path d="M -26 -15 L 40 -15 L 40 -5 L -26 -5 Z" fill="#FFFFFF" />
            <line
              x1="-25"
              y1="-5"
              x2="-1"
              y2="-5"
              stroke={INK}
              strokeWidth="4.6"
              strokeLinecap="round"
            />
            <line
              x1="15"
              y1="-5"
              x2="38"
              y2="-5"
              stroke={INK}
              strokeWidth="4.6"
              strokeLinecap="round"
            />
            {emotion === "tired" && (
              <>
                <path
                  d="M -21 11 Q -13 16 -5 11"
                  fill="none"
                  stroke="#8A94A3"
                  strokeWidth="2.8"
                  strokeLinecap="round"
                />
                <path
                  d="M 19 11 Q 27 16 35 11"
                  fill="none"
                  stroke="#8A94A3"
                  strokeWidth="2.8"
                  strokeLinecap="round"
                />
              </>
            )}
          </g>
        );

      case "crying":
        return (
          <g>
            <path
              d="M -24 -3 Q -13 -12 -2 -1"
              fill="none"
              stroke={INK}
              strokeWidth="4.8"
              strokeLinecap="round"
            />
            <path
              d="M 16 -1 Q 27 -12 37 -3"
              fill="none"
              stroke={INK}
              strokeWidth="4.8"
              strokeLinecap="round"
            />
            <path
              d={`M -18 2 Q -23 ${24 + (frame % 8)} -16 42`}
              fill="none"
              stroke={TEAR}
              strokeWidth="6.5"
              strokeLinecap="round"
              opacity="0.88"
            />
            <path
              d={`M 31 2 Q 36 ${24 + ((frame + 4) % 8)} 29 42`}
              fill="none"
              stroke={TEAR}
              strokeWidth="6.5"
              strokeLinecap="round"
              opacity="0.88"
            />
          </g>
        );

      case "angry":
      case "furious":
        return (
          <g>
            <ellipse cx="-13" cy="-3" rx="9.5" ry="12" fill={INK} />
            <ellipse cx="27" cy="-3" rx="9" ry="12" fill={INK} />
            <circle cx="-10" cy="-6" r="2.6" fill="#FFFFFF" />
            <circle cx="29.5" cy="-6" r="2.6" fill="#FFFFFF" />
            {/* Sharp angled eyelid wedge */}
            <path d="M -26 -18 L 0 -8 L -26 -8 Z" fill="#FFFFFF" />
            <path d="M 40 -18 L 14 -8 L 40 -8 Z" fill="#FFFFFF" />
          </g>
        );

      default:
        return (
          <g>
            <ellipse cx="-13" cy="-4" rx="9.5" ry="13" fill={INK} />
            <ellipse cx="27" cy="-4" rx="9" ry="13" fill={INK} />
            <circle cx="-9.5" cy="-9" r="3" fill="#FFFFFF" />
            <circle cx="30" cy="-9" r="3" fill="#FFFFFF" />
          </g>
        );
    }
  };

  const renderEyebrows = () => {
    switch (emotion) {
      case "angry":
      case "furious":
        return (
          <g>
            <path
              d="M -29 -24 L 0 -12"
              stroke={INK}
              strokeWidth="5.4"
              strokeLinecap="round"
            />
            <path
              d="M 42 -24 L 14 -12"
              stroke={INK}
              strokeWidth="5.4"
              strokeLinecap="round"
            />
            {emotion === "furious" && (
              <path
                d="M -46 -34 L -40 -27 L -47 -21 M -37 -33 L -42 -27 L -36 -22"
                fill="none"
                stroke={RED_ANGER}
                strokeWidth="3.6"
                strokeLinecap="round"
              />
            )}
          </g>
        );

      case "annoyed":
        return (
          <g>
            <path
              d="M -27 -22 Q -13 -26 -1 -17"
              fill="none"
              stroke={INK}
              strokeWidth="4.6"
              strokeLinecap="round"
            />
            <path
              d="M 15 -19 Q 27 -27 40 -22"
              fill="none"
              stroke={INK}
              strokeWidth="4.6"
              strokeLinecap="round"
            />
          </g>
        );

      case "sad":
      case "crying":
      case "nervous":
      case "scared":
        return (
          <g>
            <path
              d="M -27 -17 Q -13 -27 -1 -25"
              fill="none"
              stroke={INK}
              strokeWidth="4.6"
              strokeLinecap="round"
            />
            <path
              d="M 15 -25 Q 27 -27 40 -17"
              fill="none"
              stroke={INK}
              strokeWidth="4.6"
              strokeLinecap="round"
            />
            {(emotion === "nervous" || emotion === "scared") && (
              <g transform={`translate(0, ${(frame % 12) * 0.4})`}>
                <path
                  d="M -46 -22 C -39 -9 -39 0 -46 0 C -53 0 -53 -9 -46 -22 Z"
                  fill={SWEAT}
                  stroke={INK}
                  strokeWidth="3"
                />
                <circle cx="-48" cy="-8" r="2" fill="#FFFFFF" opacity="0.8" />
              </g>
            )}
          </g>
        );

      case "smug":
      case "suspicious":
      case "confused":
        return (
          <g>
            <path
              d="M -27 -20 L -2 -22"
              stroke={INK}
              strokeWidth="4.8"
              strokeLinecap="round"
            />
            <path
              d="M 15 -28 Q 28 -35 40 -24"
              fill="none"
              stroke={INK}
              strokeWidth="4.8"
              strokeLinecap="round"
            />
          </g>
        );

      case "shocked":
        return (
          <g>
            <path
              d="M -27 -28 Q -13 -37 -1 -28"
              fill="none"
              stroke={INK}
              strokeWidth="4.8"
              strokeLinecap="round"
            />
            <path
              d="M 15 -28 Q 27 -37 39 -28"
              fill="none"
              stroke={INK}
              strokeWidth="4.8"
              strokeLinecap="round"
            />
          </g>
        );

      case "deadpan":
      case "tired":
        return (
          <g>
            <line
              x1="-25"
              y1="-20"
              x2="-2"
              y2="-20"
              stroke={INK}
              strokeWidth="4.4"
              strokeLinecap="round"
            />
            <line
              x1="15"
              y1="-20"
              x2="38"
              y2="-20"
              stroke={INK}
              strokeWidth="4.4"
              strokeLinecap="round"
            />
          </g>
        );

      default:
        return (
          <g>
            <path
              d="M -25 -23 Q -13 -28 -2 -23"
              fill="none"
              stroke={INK}
              strokeWidth="4.4"
              strokeLinecap="round"
            />
            <path
              d="M 15 -23 Q 27 -28 38 -23"
              fill="none"
              stroke={INK}
              strokeWidth="4.4"
              strokeLinecap="round"
            />
          </g>
        );
    }
  };

  // Mouth centered at x = 8 in 3/4 space
  const renderMouth = () => {
    if (speaking && emotion !== "whisper") {
      const isNegative =
        emotion === "angry" ||
        emotion === "furious" ||
        emotion === "annoyed" ||
        emotion === "sad" ||
        emotion === "crying" ||
        emotion === "scared";

      if (isNegative) {
        return (
          <g transform="translate(8, 0)">
            <path
              d={`M -16 28 Q 0 ${16 - mouthH * 0.35} 16 28 Q 0 ${29 + mouthH * 0.72} -16 28 Z`}
              fill={MOUTH_DARK}
              stroke={INK}
              strokeWidth="4.2"
              strokeLinejoin="round"
            />
            <path
              d="M -10 23 Q 0 20 10 23"
              stroke="#FFFFFF"
              strokeWidth="3.8"
              strokeLinecap="round"
            />
            {mouthH > 6 && (
              <ellipse cx="0" cy={27 + mouthH * 0.25} rx="7" ry="3.5" fill={TONGUE} />
            )}
          </g>
        );
      }

      // Expressive viseme variation for natural cartoon talking
      if (visemePhase === 2 && mouthH > 6) {
        return (
          <g transform="translate(8, 0)">
            <ellipse
              cx="0"
              cy="27"
              rx={7.5 + mouthH * 0.2}
              ry={6 + mouthH * 0.45}
              fill={MOUTH_DARK}
              stroke={INK}
              strokeWidth="4.2"
            />
            <ellipse cx="0" cy={29 + mouthH * 0.18} rx="5" ry="3" fill={TONGUE} />
          </g>
        );
      }

      return (
        <g transform="translate(8, 0)">
          <path
            d={`M -16 22 Q 0 ${24 + mouthH * 1.15} 16 22 Q 0 ${20 + mouthH * 0.15} -16 22 Z`}
            fill={MOUTH_DARK}
            stroke={INK}
            strokeWidth="4.2"
            strokeLinejoin="round"
          />
          {mouthH > 5 && (
            <>
              <path
                d="M -11 23 Q 0 25 11 23"
                stroke="#FFFFFF"
                strokeWidth="3.4"
                strokeLinecap="round"
              />
              <ellipse cx="0" cy={27 + mouthH * 0.32} rx="7.5" ry="3.8" fill={TONGUE} />
            </>
          )}
        </g>
      );
    }

    switch (emotion) {
      case "happy":
      case "love":
        return (
          <g transform="translate(8, 0)">
            <path
              d="M -16 22 Q 0 36 17 21"
              fill="none"
              stroke={INK}
              strokeWidth="4.6"
              strokeLinecap="round"
            />
            <path
              d="M -18 20 Q -16 24 -13 24"
              fill="none"
              stroke={INK}
              strokeWidth="2.8"
              strokeLinecap="round"
            />
          </g>
        );

      case "laughing":
        return (
          <g transform="translate(8, 0)">
            <path
              d="M -19 19 Q 0 44 19 19 Z"
              fill={MOUTH_DARK}
              stroke={INK}
              strokeWidth="4.4"
              strokeLinejoin="round"
            />
            <path
              d="M -12 22 Q 0 24 12 22"
              stroke="#FFFFFF"
              strokeWidth="3.6"
              strokeLinecap="round"
            />
            <ellipse cx="0" cy="31" rx="8.5" ry="4.5" fill={TONGUE} />
          </g>
        );

      case "smug":
        return (
          <g transform="translate(8, 0)">
            <path
              d="M -13 25 Q 6 30 20 17"
              fill="none"
              stroke={INK}
              strokeWidth="4.6"
              strokeLinecap="round"
            />
            <path
              d="M 18 15 L 22 20"
              stroke={INK}
              strokeWidth="3"
              strokeLinecap="round"
            />
          </g>
        );

      case "angry":
      case "furious":
        return (
          <g transform="translate(8, 0)">
            <path
              d="M -16 30 Q 0 14 16 30 Z"
              fill={MOUTH_DARK}
              stroke={INK}
              strokeWidth="4.4"
              strokeLinejoin="round"
            />
            <path
              d="M -10 25 Q 0 21 10 25"
              stroke="#FFFFFF"
              strokeWidth="3.6"
              strokeLinecap="round"
            />
          </g>
        );

      case "annoyed":
        return (
          <g transform="translate(8, 0)">
            <path
              d="M -15 27 Q 0 19 15 25"
              fill="none"
              stroke={INK}
              strokeWidth="4.6"
              strokeLinecap="round"
            />
            <path
              d="M -17 23 L -13 30"
              stroke={INK}
              strokeWidth="3.4"
              strokeLinecap="round"
            />
          </g>
        );

      case "shocked":
        return (
          <g transform="translate(8, 0)">
            <ellipse
              cx="0"
              cy="27"
              rx="9.5"
              ry="13"
              fill={MOUTH_DARK}
              stroke={INK}
              strokeWidth="4.4"
            />
            <ellipse cx="0" cy="34" rx="5.5" ry="3.2" fill={TONGUE} />
          </g>
        );

      case "scared":
      case "nervous":
        return (
          <g transform="translate(8, 0)">
            <path
              d="M -16 27 Q -8 21 0 27 Q 8 33 16 27"
              fill="none"
              stroke={INK}
              strokeWidth="4.4"
              strokeLinecap="round"
            />
          </g>
        );

      case "sad":
      case "crying":
        return (
          <g transform="translate(8, 0)">
            <path
              d="M -15 31 Q 0 19 15 31"
              fill="none"
              stroke={INK}
              strokeWidth="4.6"
              strokeLinecap="round"
            />
          </g>
        );

      case "whisper":
        return (
          <circle
            cx="12"
            cy="27"
            r="6"
            fill={MOUTH_DARK}
            stroke={INK}
            strokeWidth="4"
          />
        );

      case "confused":
        return (
          <path
            d="M -4 26 Q 8 23 21 29"
            fill="none"
            stroke={INK}
            strokeWidth="4.4"
            strokeLinecap="round"
          />
        );

      case "deadpan":
      case "tired":
      case "suspicious":
        return (
          <line
            x1="-6"
            y1="26"
            x2="22"
            y2="26"
            stroke={INK}
            strokeWidth="4.4"
            strokeLinecap="round"
          />
        );

      default:
        return (
          <path
            d="M -5 24 Q 8 29 21 24"
            fill="none"
            stroke={INK}
            strokeWidth="4.4"
            strokeLinecap="round"
          />
        );
    }
  };

  return (
    <g transform={`translate(${shakeX}, 0)`}>
      {renderDramaticForeheadShadow()}
      {renderEyes()}
      {renderEyebrows()}
      {renderNose()}
      {renderMouth()}
    </g>
  );
};
