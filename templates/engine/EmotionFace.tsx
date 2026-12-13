import React from "react";
import { EmotionType } from "./types";

export interface EmotionFaceProps {
  emotion: EmotionType;
  /** 0 = closed, 0..1 = open mouth amplitude driven by speech/lip-sync */
  talkLevel?: number;
  isBlinking?: boolean;
  frame?: number;
}

const INK = "#141414";
const BLUSH = "#F49CA8";
const SWEAT = "#7BC8F6";
const TEAR = "#64B5F6";
const RED_ANGER = "#D93838";

export const EmotionFace: React.FC<EmotionFaceProps> = ({
  emotion,
  talkLevel = 0,
  isBlinking = false,
  frame = 0,
}) => {
  const speaking = talkLevel > 0.15;
  const mouthH = Math.min(1, talkLevel) * 14;
  const shakeX = emotion === "furious" || emotion === "scared" ? Math.sin(frame * 2.2) * 1.6 : 0;

  const renderEyes = () => {
    if (isBlinking && emotion !== "shocked" && emotion !== "furious" && emotion !== "scared") {
      return (
        <g>
          <path d="M -30 -4 Q -20 2 -10 -4" fill="none" stroke={INK} strokeWidth="4.8" strokeLinecap="round" />
          <path d="M 10 -4 Q 20 2 30 -4" fill="none" stroke={INK} strokeWidth="4.8" strokeLinecap="round" />
        </g>
      );
    }

    switch (emotion) {
      case "laughing":
      case "happy":
        return (
          <g>
            {emotion === "laughing" ? (
              <>
                <path d="M -31 -4 Q -20 -17 -9 -4" fill="none" stroke={INK} strokeWidth="5.2" strokeLinecap="round" />
                <path d="M 9 -4 Q 20 -17 31 -4" fill="none" stroke={INK} strokeWidth="5.2" strokeLinecap="round" />
              </>
            ) : (
              <>
                <ellipse cx="-20" cy="-4" rx="10.5" ry="13.5" fill={INK} />
                <ellipse cx="20" cy="-4" rx="10.5" ry="13.5" fill={INK} />
                <circle cx="-16" cy="-9" r="3" fill="#FFFFFF" />
                <circle cx="24" cy="-9" r="3" fill="#FFFFFF" />
              </>
            )}
            <ellipse cx="-35" cy="11" rx="8" ry="4.5" fill={BLUSH} opacity="0.6" />
            <ellipse cx="35" cy="11" rx="8" ry="4.5" fill={BLUSH} opacity="0.6" />
          </g>
        );

      case "love":
        return (
          <g>
            <path
              d="M -20 6 C -32 -3 -34 -15 -24 -17 C -19 -18 -17 -13 -20 -10 C -23 -13 -21 -18 -16 -17 C -6 -15 -8 -3 -20 6 Z"
              fill={RED_ANGER}
              stroke={INK}
              strokeWidth="2.5"
            />
            <path
              d="M 20 6 C 8 -3 6 -15 16 -17 C 21 -18 23 -13 20 -10 C 17 -13 19 -18 24 -17 C 34 -15 32 -3 20 6 Z"
              fill={RED_ANGER}
              stroke={INK}
              strokeWidth="2.5"
            />
            <ellipse cx="-35" cy="12" rx="9" ry="5" fill={BLUSH} opacity="0.7" />
            <ellipse cx="35" cy="12" rx="9" ry="5" fill={BLUSH} opacity="0.7" />
          </g>
        );

      case "shocked":
      case "scared":
        return (
          <g>
            <ellipse cx="-20" cy="-4" rx="13" ry="16" fill="#FFFFFF" stroke={INK} strokeWidth="4.8" />
            <ellipse cx="20" cy="-4" rx="13" ry="16" fill="#FFFFFF" stroke={INK} strokeWidth="4.8" />
            <circle cx="-20" cy="-3" r={emotion === "scared" ? 3.5 : 4.5} fill={INK} />
            <circle cx="20" cy="-3" r={emotion === "scared" ? 3.5 : 4.5} fill={INK} />
          </g>
        );

      case "tired":
      case "deadpan":
      case "suspicious":
        return (
          <g>
            <ellipse cx="-20" cy="-2" rx="10" ry="11" fill={INK} />
            <ellipse cx="20" cy="-2" rx="10" ry="11" fill={INK} />
            {/* Half-lidded top cut */}
            <rect x="-34" y="-16" width="68" height="12" fill="#FFFFFF" />
            <line x1="-32" y1="-5" x2="-8" y2="-5" stroke={INK} strokeWidth="4.5" strokeLinecap="round" />
            <line x1="8" y1="-5" x2="32" y2="-5" stroke={INK} strokeWidth="4.5" strokeLinecap="round" />
            {emotion === "tired" && (
              <>
                <path d="M -28 11 Q -20 15 -12 11" fill="none" stroke="#8C959F" strokeWidth="2.8" strokeLinecap="round" />
                <path d="M 12 11 Q 20 15 28 11" fill="none" stroke="#8C959F" strokeWidth="2.8" strokeLinecap="round" />
              </>
            )}
          </g>
        );

      case "crying":
        return (
          <g>
            <path d="M -30 -4 Q -20 -12 -10 -2" fill="none" stroke={INK} strokeWidth="5" strokeLinecap="round" />
            <path d="M 10 -2 Q 20 -12 30 -4" fill="none" stroke={INK} strokeWidth="5" strokeLinecap="round" />
            {/* Animated tear streams */}
            <path
              d={`M -24 2 Q -28 ${24 + (frame % 8)} -22 40`}
              fill="none"
              stroke={TEAR}
              strokeWidth="6"
              strokeLinecap="round"
              opacity="0.85"
            />
            <path
              d={`M 24 2 Q 28 ${24 + ((frame + 4) % 8)} 22 40`}
              fill="none"
              stroke={TEAR}
              strokeWidth="6"
              strokeLinecap="round"
              opacity="0.85"
            />
          </g>
        );

      default:
        // Classic reference style: big crisp oval black eyes
        return (
          <g>
            <ellipse cx="-20" cy="-4" rx="10.5" ry="13.5" fill={INK} />
            <ellipse cx="20" cy="-4" rx="10.5" ry="13.5" fill={INK} />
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
            <path d="M -36 -25 L -7 -14" stroke={INK} strokeWidth="5.2" strokeLinecap="round" />
            <path d="M 36 -25 L 7 -14" stroke={INK} strokeWidth="5.2" strokeLinecap="round" />
            {emotion === "furious" && (
              <path
                d="M 42 -42 L 36 -35 L 43 -29 M 51 -41 L 46 -35 L 52 -30"
                fill="none"
                stroke={RED_ANGER}
                strokeWidth="3.8"
                strokeLinecap="round"
              />
            )}
          </g>
        );

      case "annoyed":
        return (
          <g>
            <path d="M -34 -22 Q -20 -26 -8 -18" fill="none" stroke={INK} strokeWidth="4.6" strokeLinecap="round" />
            <path d="M 8 -20 Q 20 -27 34 -22" fill="none" stroke={INK} strokeWidth="4.6" strokeLinecap="round" />
          </g>
        );

      case "sad":
      case "crying":
      case "nervous":
      case "scared":
        return (
          <g>
            <path d="M -34 -18 Q -20 -27 -8 -25" fill="none" stroke={INK} strokeWidth="4.6" strokeLinecap="round" />
            <path d="M 8 -25 Q 20 -27 34 -18" fill="none" stroke={INK} strokeWidth="4.6" strokeLinecap="round" />
            {(emotion === "nervous" || emotion === "scared") && (
              <path
                d="M 46 -26 C 53 -13 53 -4 46 -4 C 39 -4 39 -13 46 -26 Z"
                fill={SWEAT}
                stroke={INK}
                strokeWidth="3"
              />
            )}
          </g>
        );

      case "smug":
      case "suspicious":
      case "confused":
        return (
          <g>
            <path d="M -34 -20 L -8 -22" stroke={INK} strokeWidth="4.8" strokeLinecap="round" />
            <path d="M 8 -28 Q 22 -34 34 -24" fill="none" stroke={INK} strokeWidth="4.8" strokeLinecap="round" />
          </g>
        );

      case "shocked":
        return (
          <g>
            <path d="M -34 -28 Q -20 -36 -8 -28" fill="none" stroke={INK} strokeWidth="4.8" strokeLinecap="round" />
            <path d="M 8 -28 Q 20 -36 34 -28" fill="none" stroke={INK} strokeWidth="4.8" strokeLinecap="round" />
          </g>
        );

      case "deadpan":
      case "tired":
        return (
          <g>
            <line x1="-32" y1="-20" x2="-9" y2="-20" stroke={INK} strokeWidth="4.4" strokeLinecap="round" />
            <line x1="9" y1="-20" x2="32" y2="-20" stroke={INK} strokeWidth="4.4" strokeLinecap="round" />
          </g>
        );

      default:
        return (
          <g>
            <path d="M -32 -23 Q -20 -28 -9 -23" fill="none" stroke={INK} strokeWidth="4.4" strokeLinecap="round" />
            <path d="M 9 -23 Q 20 -28 32 -23" fill="none" stroke={INK} strokeWidth="4.4" strokeLinecap="round" />
          </g>
        );
    }
  };

  const renderMouth = () => {
    // Dynamic lip-sync when speaking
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
          <g>
            <path
              d={`M -16 25 Q 0 ${14 - mouthH * 0.35} 16 25 Q 0 ${26 + mouthH * 0.7} -16 25 Z`}
              fill="#5A2A2A"
              stroke={INK}
              strokeWidth="4.2"
              strokeLinejoin="round"
            />
            <path d="M -10 21 Q 0 18 10 21" stroke="#FFFFFF" strokeWidth="3.5" strokeLinecap="round" />
          </g>
        );
      }

      return (
        <path
          d={`M -16 20 Q 0 ${22 + mouthH * 1.1} 16 20 Q 0 ${18 + mouthH * 0.2} -16 20 Z`}
          fill="#6B2D2D"
          stroke={INK}
          strokeWidth="4.2"
          strokeLinejoin="round"
        />
      );
    }

    switch (emotion) {
      case "happy":
      case "love":
        return (
          <path d="M -17 20 Q 0 34 17 20" fill="none" stroke={INK} strokeWidth="4.6" strokeLinecap="round" />
        );

      case "laughing":
        return (
          <path
            d="M -20 17 Q 0 42 20 17 Z"
            fill="#7A2B2B"
            stroke={INK}
            strokeWidth="4.4"
            strokeLinejoin="round"
          />
        );

      case "smug":
        return (
          <path d="M -14 23 Q 6 28 20 16" fill="none" stroke={INK} strokeWidth="4.6" strokeLinecap="round" />
        );

      case "angry":
      case "furious":
        return (
          <g>
            <path
              d="M -15 28 Q 0 13 15 28 Z"
              fill="#5A2A2A"
              stroke={INK}
              strokeWidth="4.4"
              strokeLinejoin="round"
            />
            <path d="M -9 23 Q 0 19 9 23" stroke="#FFFFFF" strokeWidth="3.2" strokeLinecap="round" />
          </g>
        );

      case "annoyed":
        // Signature asymmetric grimace from the reference image!
        return (
          <g>
            <path d="M -16 26 Q 0 18 16 24" fill="none" stroke={INK} strokeWidth="4.6" strokeLinecap="round" />
            <path d="M -18 22 L -14 29" stroke={INK} strokeWidth="3.5" strokeLinecap="round" />
          </g>
        );

      case "shocked":
        return <ellipse cx="0" cy="25" rx="9" ry="12" fill="#5A2A2A" stroke={INK} strokeWidth="4.4" />;

      case "scared":
      case "nervous":
        return (
          <path
            d="M -16 25 Q -8 19 0 25 Q 8 31 16 25"
            fill="none"
            stroke={INK}
            strokeWidth="4.4"
            strokeLinecap="round"
          />
        );

      case "sad":
      case "crying":
        return (
          <path d="M -16 29 Q 0 17 16 29" fill="none" stroke={INK} strokeWidth="4.6" strokeLinecap="round" />
        );

      case "whisper":
        return <circle cx="4" cy="25" r="6" fill="#5A2A2A" stroke={INK} strokeWidth="4" />;

      case "confused":
        return (
          <path d="M -12 24 Q 0 22 14 27" fill="none" stroke={INK} strokeWidth="4.4" strokeLinecap="round" />
        );

      case "deadpan":
      case "tired":
      case "suspicious":
        return <line x1="-14" y1="24" x2="14" y2="24" stroke={INK} strokeWidth="4.4" strokeLinecap="round" />;

      default:
        return (
          <path d="M -13 22 Q 0 27 13 22" fill="none" stroke={INK} strokeWidth="4.4" strokeLinecap="round" />
        );
    }
  };

  return (
    <g transform={`translate(${shakeX}, 0)`}>
      {renderEyes()}
      {renderEyebrows()}
      {renderMouth()}
    </g>
  );
};
