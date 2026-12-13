import React from "react";
import { useCurrentFrame } from "remotion";
import { CharacterConfig, CharacterPose, EmotionType } from "./types";
import { CharacterHair } from "./CharacterHair";
import { CharacterOutfit } from "./CharacterOutfit";
import { EmotionFace } from "./EmotionFace";

export interface StoryCharacterProps {
  config: CharacterConfig;
  emotion: EmotionType;
  pose: CharacterPose;
  facing?: "left" | "right";
  scale?: number;
  isSpeaking?: boolean;
  /** Optional 0..1 lip-sync level; if omitted while isSpeaking=true, uses procedural cadence */
  talkLevel?: number;
}

const INK = "#141414";

export const StoryCharacter: React.FC<StoryCharacterProps> = ({
  config,
  emotion,
  pose,
  facing = "right",
  scale = 1,
  isSpeaking = false,
  talkLevel,
}) => {
  const frame = useCurrentFrame();
  const finalScale = scale * (config.scale ?? 1);
  const flipX = facing === "left" ? -1 : 1;

  // Natural blinking every ~105 frames (offset per character id hash)
  const idOffset = config.id.split("").reduce((acc, c) => acc + c.charCodeAt(0), 0) % 40;
  const blinkCycle = (frame + idOffset) % 105;
  const isBlinking = blinkCycle >= 100 && blinkCycle <= 103;

  // Procedural speech amplitude when speaking
  const computedTalk =
    talkLevel !== undefined
      ? talkLevel
      : isSpeaking
        ? Math.max(0, Math.sin(frame * 0.65) * 0.55 + Math.cos(frame * 1.1) * 0.45)
        : 0;

  // Subtle idle breathing & speaking bob
  const breathY = Math.sin((frame + idOffset) * 0.12) * 2.5;
  const speakBobY = isSpeaking ? Math.abs(Math.sin(frame * 0.45)) * -4 : 0;
  const headTilt = isSpeaking
    ? Math.sin(frame * 0.25) * 3.2
    : Math.sin((frame + idOffset) * 0.08) * 1.4;

  const walkSwing = pose === "walk" ? Math.sin(frame * 0.28) : 0;
  const walkBounce = pose === "walk" ? Math.abs(Math.cos(frame * 0.28)) * -10 : 0;

  const renderLegs = () => {
    if (pose === "sitting") {
      return (
        <g>
          <path d="M -22 250 L -26 320 L -6 378" fill="none" stroke={INK} strokeWidth="8.5" strokeLinecap="round" strokeLinejoin="round" />
          <path d="M 22 250 L 28 320 L 48 378" fill="none" stroke={INK} strokeWidth="8.5" strokeLinecap="round" strokeLinejoin="round" />
          <ellipse cx="6" cy="384" rx="22" ry="10" fill={INK} />
          <ellipse cx="60" cy="384" rx="22" ry="10" fill={INK} />
        </g>
      );
    }

    const leftFootX = -24 + walkSwing * 34;
    const rightFootX = 24 - walkSwing * 34;
    return (
      <g>
        <path d={`M -22 246 L ${leftFootX} 410`} fill="none" stroke={INK} strokeWidth="8.5" strokeLinecap="round" />
        <path d={`M 22 246 L ${rightFootX} 410`} fill="none" stroke={INK} strokeWidth="8.5" strokeLinecap="round" />
        {/* Clean rounded oval shoes just like reference */}
        <ellipse cx={leftFootX + 12} cy="414" rx="22" ry="10" fill={INK} />
        <ellipse cx={rightFootX + 12} cy="414" rx="22" ry="10" fill={INK} />
      </g>
    );
  };

  const renderArms = () => {
    const g = Math.sin(frame * 0.26);

    switch (pose) {
      case "hands_on_hips":
        // Classic reference left character pose!
        return (
          <g>
            <path d="M -40 94 Q -92 145 -44 196" fill="none" stroke={INK} strokeWidth="8" strokeLinecap="round" />
            <path d="M 40 94 Q 92 145 44 196" fill="none" stroke={INK} strokeWidth="8" strokeLinecap="round" />
          </g>
        );

      case "arms_crossed":
        return (
          <g>
            <path d="M -42 96 Q -62 146 28 148" fill="none" stroke={INK} strokeWidth="8" strokeLinecap="round" />
            <path d="M 42 96 Q 62 146 -28 160" fill="none" stroke={INK} strokeWidth="8" strokeLinecap="round" />
          </g>
        );

      case "pointing":
        return (
          <g>
            <path d="M -40 96 Q -78 144 -44 194" fill="none" stroke={INK} strokeWidth="8" strokeLinecap="round" />
            <path d={`M 40 96 L 96 ${118 + g * 8} L 138 ${112 + g * 8}`} fill="none" stroke={INK} strokeWidth="8" strokeLinecap="round" strokeLinejoin="round" />
          </g>
        );

      case "talking_gesture":
        // Reference right character animated talking hand
        return (
          <g>
            <path d={`M -40 96 Q -74 142 -12 ${154 + g * 10}`} fill="none" stroke={INK} strokeWidth="8" strokeLinecap="round" />
            <path d={`M 40 96 Q 82 138 48 ${186 - g * 8}`} fill="none" stroke={INK} strokeWidth="8" strokeLinecap="round" />
          </g>
        );

      case "shocked_hands":
        return (
          <g>
            <path d="M -40 96 Q -94 64 -76 12" fill="none" stroke={INK} strokeWidth="8" strokeLinecap="round" />
            <path d="M 40 96 Q 94 64 76 12" fill="none" stroke={INK} strokeWidth="8" strokeLinecap="round" />
          </g>
        );

      case "facepalm":
        return (
          <g>
            <path d="M -40 96 Q -76 150 -46 202" fill="none" stroke={INK} strokeWidth="8" strokeLinecap="round" />
            <path d="M 40 96 Q 84 62 22 4" fill="none" stroke={INK} strokeWidth="8" strokeLinecap="round" />
          </g>
        );

      case "shrug":
        return (
          <g>
            <path d="M -40 96 L -84 128 L -108 102" fill="none" stroke={INK} strokeWidth="8" strokeLinecap="round" strokeLinejoin="round" />
            <path d="M 40 96 L 84 128 L 108 102" fill="none" stroke={INK} strokeWidth="8" strokeLinecap="round" strokeLinejoin="round" />
          </g>
        );

      case "walk":
        return (
          <g>
            <path d={`M -40 96 Q ${-62 - walkSwing * 28} 152 ${-46 - walkSwing * 36} 206`} fill="none" stroke={INK} strokeWidth="8" strokeLinecap="round" />
            <path d={`M 40 96 Q ${62 + walkSwing * 28} 152 ${46 + walkSwing * 36} 206`} fill="none" stroke={INK} strokeWidth="8" strokeLinecap="round" />
          </g>
        );

      default:
        // idle
        return (
          <g>
            <path d="M -40 96 Q -62 152 -48 212" fill="none" stroke={INK} strokeWidth="8" strokeLinecap="round" />
            <path d="M 40 96 Q 62 152 48 212" fill="none" stroke={INK} strokeWidth="8" strokeLinecap="round" />
          </g>
        );
    }
  };

  const renderAccessories = () => {
    if (config.accessory === "glasses") {
      return (
        <g stroke={INK} strokeWidth="4" fill="rgba(255,255,255,0.2)">
          <rect x="-38" y="-20" width="32" height="24" rx="5" />
          <rect x="6" y="-20" width="32" height="24" rx="5" />
          <line x1="-6" y1="-8" x2="6" y2="-8" />
        </g>
      );
    }
    if (config.accessory === "round_glasses") {
      return (
        <g stroke={INK} strokeWidth="4" fill="rgba(255,255,255,0.2)">
          <circle cx="-21" cy="-6" r="16" />
          <circle cx="21" cy="-6" r="16" />
          <line x1="-5" y1="-6" x2="5" y2="-6" />
        </g>
      );
    }
    if (config.accessory === "earrings") {
      return (
        <g fill="#E5B85C" stroke={INK} strokeWidth="2.8">
          <circle cx="-70" cy="22" r="6" />
          <circle cx="70" cy="22" r="6" />
        </g>
      );
    }
    return null;
  };

  return (
    <svg
      width={360 * finalScale}
      height={580 * finalScale}
      viewBox="-180 -130 360 580"
      style={{ overflow: "visible" }}
    >
      {/* Subtle ground shadow */}
      <ellipse cx="0" cy="422" rx="68" ry="14" fill="#1C242B" opacity="0.16" />

      <g transform={`scale(${flipX}, 1) translate(0, ${breathY + speakBobY + walkBounce})`}>
        {renderLegs()}
        <CharacterOutfit
          style={config.outfit}
          primaryColor={config.primaryColor}
          accentColor={config.accentColor}
        />
        {renderArms()}

        {/* HEAD GROUP */}
        <g transform={`translate(0, 6) rotate(${headTilt})`}>
          <CharacterHair
            style={config.hair}
            color={config.hairColor}
            shadeColor={config.hairShadeColor}
            layer="back"
          />
          <circle cx="0" cy="0" r="68" fill="#FFFFFF" stroke={INK} strokeWidth="6.5" />
          <EmotionFace
            emotion={emotion}
            talkLevel={computedTalk}
            isBlinking={isBlinking}
            frame={frame}
          />
          {renderAccessories()}
          <CharacterHair
            style={config.hair}
            color={config.hairColor}
            shadeColor={config.hairShadeColor}
            layer="front"
          />
        </g>
      </g>
    </svg>
  );
};
