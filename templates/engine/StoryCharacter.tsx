import React from "react";
import { useCurrentFrame } from "remotion";
import {
  CharacterConfig,
  CharacterPose,
  ComicVfxType,
  EmotionType,
  PropType,
} from "./types";
import { CharacterHair } from "./CharacterHair";
import { CharacterOutfit } from "./CharacterOutfit";
import { EmotionFace } from "./EmotionFace";
import { CharacterProp, ComicVfx } from "./PropsAndVfx";

export interface StoryCharacterProps {
  config: CharacterConfig;
  emotion: EmotionType;
  pose: CharacterPose;
  facing?: "left" | "right";
  scale?: number;
  isSpeaking?: boolean;
  /** Optional 0..1 lip-sync level; if omitted while isSpeaking=true, uses procedural cadence */
  talkLevel?: number;
  /** Optional handheld vector prop */
  prop?: PropType;
  /** Optional comic reaction VFX around head */
  vfx?: ComicVfxType;
  /** Artisanal 8fps hand-drawn line boil toggle (defaults to config.lineBoil ?? true) */
  lineBoil?: boolean;
}

const INK = "#181A1F";
const SKIN_WHITE = "#FFFFFF";
const HEAD_RIM_SHADE = "#E7EDF3";

type HandGesture = "open" | "point" | "fist" | "palm_up" | "relaxed";

/** Expressive Cartoon Hand (white stylized 4-finger cartoon hand with thumb & wrist cuff) */
const CartoonHand: React.FC<{
  x: number;
  y: number;
  angle?: number;
  gesture?: HandGesture;
  fill?: string;
}> = ({ x, y, angle = 0, gesture = "relaxed", fill = SKIN_WHITE }) => {
  return (
    <g transform={`translate(${x}, ${y}) rotate(${angle})`}>
      {gesture === "point" ? (
        <g>
          {/* Palm + curled fingers + extended index finger */}
          <path
            d="M -10 -8 C -10 -14 2 -16 8 -10 L 28 -10 C 34 -10 34 -1 28 -1 L 12 -1 C 14 6 10 14 -2 14 C -10 14 -14 6 -10 -8 Z"
            fill={fill}
            stroke={INK}
            strokeWidth="4.4"
            strokeLinejoin="round"
          />
          {/* Thumb */}
          <path
            d="M -6 -10 C -4 -19 6 -19 8 -10"
            fill={fill}
            stroke={INK}
            strokeWidth="4"
            strokeLinecap="round"
          />
        </g>
      ) : gesture === "open" || gesture === "palm_up" ? (
        <g>
          <path
            d="M -10 -8 C -12 -18 -2 -22 2 -14 L 14 -22 C 20 -24 23 -17 17 -12 L 24 -12 C 29 -12 29 -4 23 -4 L 22 4 C 25 10 18 15 10 12 C 4 16 -10 14 -10 -8 Z"
            fill={fill}
            stroke={INK}
            strokeWidth="4.4"
            strokeLinejoin="round"
          />
        </g>
      ) : gesture === "fist" ? (
        <g>
          <rect
            x="-12"
            y="-12"
            width="24"
            height="24"
            rx="10"
            fill={fill}
            stroke={INK}
            strokeWidth="4.6"
          />
          <path d="M -4 -4 L 8 -4 M -4 3 L 8 3" stroke={INK} strokeWidth="2.8" strokeLinecap="round" />
        </g>
      ) : (
        /* relaxed */
        <g>
          <path
            d="M -10 -10 C 4 -14 16 -8 14 4 C 12 15 -4 17 -10 8 C -14 2 -14 -6 -10 -10 Z"
            fill={fill}
            stroke={INK}
            strokeWidth="4.4"
            strokeLinejoin="round"
          />
          <path
            d="M 4 -8 C 12 -12 16 -6 12 0"
            fill={fill}
            stroke={INK}
            strokeWidth="3.6"
            strokeLinecap="round"
          />
        </g>
      )}
    </g>
  );
};

/**
 * Sleeved Cartoon Arm using smooth double-stroked Bézier tube:
 * Guarantees organic elbow bends with zero sharp polygon kinks!
 */
const SleevedArm: React.FC<{
  d: string;
  sleeveColor: string;
  isBack?: boolean;
}> = ({ d, sleeveColor, isBack = false }) => (
  <g>
    {/* Outer ink silhouette */}
    <path
      d={d}
      fill="none"
      stroke={INK}
      strokeWidth="26"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
    {/* Inner sleeve color */}
    <path
      d={d}
      fill="none"
      stroke={sleeveColor}
      strokeWidth="15"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
    {/* Subtle back-arm shade for 3/4 depth */}
    {isBack && (
      <path
        d={d}
        fill="none"
        stroke="rgba(16, 22, 36, 0.22)"
        strokeWidth="15"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    )}
  </g>
);

export const StoryCharacter: React.FC<StoryCharacterProps> = ({
  config,
  emotion,
  pose,
  facing = "right",
  scale = 1,
  isSpeaking = false,
  talkLevel,
  prop = "none",
  vfx = "none",
  lineBoil,
}) => {
  const frame = useCurrentFrame();
  const finalScale = scale * (config.scale ?? 1);
  const flipX = facing === "left" ? -1 : 1;

  const enableBoil = lineBoil ?? config.lineBoil ?? true;
  const boilSeed = Math.floor(frame / 4) % 12; // ~7.5-8 fps hand-drawn boil at 30fps
  const filterId = `boil-${config.id.replace(/[^a-zA-Z0-9]/g, "")}`;

  const headFill = config.headColor ?? SKIN_WHITE;
  const pantsColor = config.pantsColor ?? "#2B3442";
  const shoeColor = config.shoeColor ?? "#20242C";
  const sleeveColor =
    config.outfit === "lab_coat" ? "#FFFFFF" : config.primaryColor;

  // Natural blinking every ~105 frames (offset per character id hash)
  const idOffset =
    config.id.split("").reduce((acc, c) => acc + c.charCodeAt(0), 0) % 40;
  const blinkCycle = (frame + idOffset) % 105;
  const isBlinking = blinkCycle >= 100 && blinkCycle <= 103;

  // Procedural speech amplitude when speaking
  const computedTalk =
    talkLevel !== undefined
      ? talkLevel
      : isSpeaking
        ? Math.max(
            0,
            Math.sin(frame * 0.65) * 0.55 + Math.cos(frame * 1.1) * 0.45
          )
        : 0;

  // Squash & Stretch + expressive idle/speaking dynamics
  const breathY = Math.sin((frame + idOffset) * 0.11) * 2.4;
  const speakPulse = isSpeaking ? Math.sin(frame * 0.45) : 0;
  const speakBobY = isSpeaking ? Math.abs(speakPulse) * -5.5 : 0;
  const squashY = isSpeaking
    ? 1 + speakPulse * 0.024
    : 1 + Math.sin((frame + idOffset) * 0.11) * 0.008;
  const squashX = 1 / squashY; // volume-preserving cartoon squash & stretch!

  const headTilt = isSpeaking
    ? Math.sin(frame * 0.24) * 3.8
    : Math.sin((frame + idOffset) * 0.08) * 1.5;

  const walkSwing = pose === "walk" ? Math.sin(frame * 0.28) : 0;
  const walkBounce = pose === "walk" ? Math.abs(Math.cos(frame * 0.28)) * -11 : 0;

  // Stylized cartoon shoe
  const renderShoe = (x: number, y: number, isBack = false) => (
    <g transform={`translate(${x}, ${y})`}>
      <path
        d="M -14 -8 C -14 -14 4 -14 14 -8 C 28 -4 34 4 32 10 L -14 10 C -18 10 -18 -2 -14 -8 Z"
        fill={shoeColor}
        stroke={INK}
        strokeWidth="5"
        strokeLinejoin="round"
      />
      {isBack && (
        <path
          d="M -14 -8 C -14 -14 4 -14 14 -8 C 28 -4 34 4 32 10 L -14 10 Z"
          fill="rgba(0,0,0,0.22)"
        />
      )}
      {/* Crisp white sneaker/dress sole strip */}
      <path
        d="M -14 5 L 31 5 L 31 10 L -14 10 Z"
        fill="#E2E8F0"
        stroke={INK}
        strokeWidth="3.2"
        strokeLinejoin="round"
      />
    </g>
  );

  // Illustrated Cartoon Legs & Trousers
  const renderLegs = () => {
    if (pose === "sitting") {
      return (
        <g>
          {/* Back leg (right/further in 3/4) */}
          <path
            d="M 18 238 L 36 312 L 54 378"
            fill="none"
            stroke={INK}
            strokeWidth="30"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path
            d="M 18 238 L 36 312 L 54 378"
            fill="none"
            stroke={pantsColor}
            strokeWidth="19"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path
            d="M 18 238 L 36 312 L 54 378"
            fill="none"
            stroke="rgba(0,0,0,0.22)"
            strokeWidth="19"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          {renderShoe(58, 382, true)}

          {/* Front leg */}
          <path
            d="M -18 238 L -10 314 L 8 380"
            fill="none"
            stroke={INK}
            strokeWidth="30"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path
            d="M -18 238 L -10 314 L 8 380"
            fill="none"
            stroke={pantsColor}
            strokeWidth="19"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          {renderShoe(12, 384, false)}
        </g>
      );
    }

    const leftFootX = -22 + walkSwing * 36;
    const rightFootX = 24 - walkSwing * 36;
    const leftKneeX = -20 + walkSwing * 18;
    const rightKneeX = 26 - walkSwing * 18;

    return (
      <g>
        {/* Back leg (slightly darker for 3/4 depth) */}
        <path
          d={`M 20 226 Q ${rightKneeX} 316 ${rightFootX} 404`}
          fill="none"
          stroke={INK}
          strokeWidth="30"
          strokeLinecap="round"
        />
        <path
          d={`M 20 226 Q ${rightKneeX} 316 ${rightFootX} 404`}
          fill="none"
          stroke={pantsColor}
          strokeWidth="19"
          strokeLinecap="round"
        />
        <path
          d={`M 20 226 Q ${rightKneeX} 316 ${rightFootX} 404`}
          fill="none"
          stroke="rgba(0,0,0,0.22)"
          strokeWidth="19"
          strokeLinecap="round"
        />
        {renderShoe(rightFootX + 4, 408, true)}

        {/* Front leg */}
        <path
          d={`M -20 226 Q ${leftKneeX} 316 ${leftFootX} 404`}
          fill="none"
          stroke={INK}
          strokeWidth="30"
          strokeLinecap="round"
        />
        <path
          d={`M -20 226 Q ${leftKneeX} 316 ${leftFootX} 404`}
          fill="none"
          stroke={pantsColor}
          strokeWidth="19"
          strokeLinecap="round"
        />
        {renderShoe(leftFootX + 4, 410, false)}
      </g>
    );
  };

  // Arm geometry split into BACK ARM (behind torso, right side +X in 3/4 facing right)
  // and FRONT ARM (in front of torso, left side -X in 3/4 facing right)
  const g = Math.sin(frame * 0.28);

  const renderBackArm = () => {
    switch (pose) {
      case "hands_on_hips":
        return (
          <g>
            <SleevedArm d="M 38 100 Q 86 146 44 192" sleeveColor={sleeveColor} isBack />
            <CartoonHand x={44} y={192} angle={160} gesture="fist" fill={headFill} />
          </g>
        );

      case "pointing":
        return (
          <g>
            <SleevedArm
              d={`M 38 100 L 94 ${114 + g * 7} L 136 ${108 + g * 7}`}
              sleeveColor={sleeveColor}
              isBack
            />
            <CartoonHand
              x={140}
              y={108 + g * 7}
              angle={-4}
              gesture="point"
              fill={headFill}
            />
          </g>
        );

      case "talking_gesture":
        return (
          <g>
            <SleevedArm
              d={`M 38 100 Q 84 134 92 ${108 - g * 12}`}
              sleeveColor={sleeveColor}
              isBack
            />
            <CartoonHand
              x={96}
              y={104 - g * 12}
              angle={-26}
              gesture="open"
              fill={headFill}
            />
          </g>
        );

      case "shocked_hands":
        return (
          <g>
            <SleevedArm d="M 38 100 Q 94 64 76 14" sleeveColor={sleeveColor} isBack />
            <CartoonHand x={74} y={10} angle={-110} gesture="open" fill={headFill} />
          </g>
        );

      case "facepalm":
        return (
          <g>
            <SleevedArm d="M 38 100 Q 82 62 24 6" sleeveColor={sleeveColor} isBack />
            <CartoonHand x={20} y={4} angle={-135} gesture="open" fill={headFill} />
          </g>
        );

      case "shrug":
        return (
          <g>
            <SleevedArm d="M 38 100 L 82 132 L 106 104" sleeveColor={sleeveColor} isBack />
            <CartoonHand x={110} y={98} angle={-32} gesture="palm_up" fill={headFill} />
          </g>
        );

      case "arms_crossed":
        return (
          <g>
            <SleevedArm d="M 40 100 Q 64 144 12 152" sleeveColor={sleeveColor} isBack />
          </g>
        );

      case "walk":
        return (
          <g>
            <SleevedArm
              d={`M 38 100 Q ${58 + walkSwing * 26} 152 ${46 + walkSwing * 36} 204`}
              sleeveColor={sleeveColor}
              isBack
            />
            <CartoonHand
              x={46 + walkSwing * 36}
              y={208}
              angle={80 - walkSwing * 20}
              gesture="relaxed"
              fill={headFill}
            />
          </g>
        );

      default:
        return (
          <g>
            <SleevedArm d="M 38 100 Q 62 152 48 206" sleeveColor={sleeveColor} isBack />
            <CartoonHand x={48} y={210} angle={84} gesture="relaxed" fill={headFill} />
          </g>
        );
    }
  };

  const renderFrontArm = () => {
    // If holding a prop, raise the front arm naturally to present the prop!
    if (prop && prop !== "none") {
      const handX = 36;
      const handY = 150 + g * 4;
      return (
        <g>
          <SleevedArm
            d={`M -40 100 Q -62 156 ${handX} ${handY}`}
            sleeveColor={sleeveColor}
          />
          <g transform={`translate(${handX}, ${handY})`}>
            <CharacterProp prop={prop} frame={frame} />
          </g>
          <CartoonHand x={handX} y={handY} angle={-10} gesture="fist" fill={headFill} />
        </g>
      );
    }

    switch (pose) {
      case "hands_on_hips":
        return (
          <g>
            <SleevedArm d="M -40 100 Q -92 146 -44 192" sleeveColor={sleeveColor} />
            <CartoonHand x={-42} y={192} angle={18} gesture="fist" fill={headFill} />
          </g>
        );

      case "arms_crossed":
        return (
          <g>
            <SleevedArm d="M -40 100 Q -62 148 34 150" sleeveColor={sleeveColor} />
            <CartoonHand x={38} y={150} angle={0} gesture="relaxed" fill={headFill} />
          </g>
        );

      case "pointing":
        return (
          <g>
            <SleevedArm d="M -40 100 Q -76 148 -42 192" sleeveColor={sleeveColor} />
            <CartoonHand x={-40} y={192} angle={20} gesture="fist" fill={headFill} />
          </g>
        );

      case "talking_gesture":
        return (
          <g>
            <SleevedArm
              d={`M -40 100 Q -66 154 14 ${152 + g * 10}`}
              sleeveColor={sleeveColor}
            />
            <CartoonHand
              x={18}
              y={150 + g * 10}
              angle={-15 + g * 8}
              gesture="open"
              fill={headFill}
            />
          </g>
        );

      case "shocked_hands":
        return (
          <g>
            <SleevedArm d="M -40 100 Q -94 64 -76 14" sleeveColor={sleeveColor} />
            <CartoonHand x={-74} y={10} angle={-70} gesture="open" fill={headFill} />
          </g>
        );

      case "facepalm":
        return (
          <g>
            <SleevedArm d="M -40 100 Q -74 150 -44 198" sleeveColor={sleeveColor} />
            <CartoonHand x={-44} y={202} angle={78} gesture="relaxed" fill={headFill} />
          </g>
        );

      case "shrug":
        return (
          <g>
            <SleevedArm d="M -40 100 L -82 132 L -106 104" sleeveColor={sleeveColor} />
            <CartoonHand x={-110} y={98} angle={-148} gesture="palm_up" fill={headFill} />
          </g>
        );

      case "walk":
        return (
          <g>
            <SleevedArm
              d={`M -40 100 Q ${-58 - walkSwing * 26} 152 ${-46 - walkSwing * 36} 204`}
              sleeveColor={sleeveColor}
            />
            <CartoonHand
              x={-46 - walkSwing * 36}
              y={208}
              angle={95 + walkSwing * 20}
              gesture="relaxed"
              fill={headFill}
            />
          </g>
        );

      default:
        return (
          <g>
            <SleevedArm d="M -40 100 Q -62 152 -46 206" sleeveColor={sleeveColor} />
            <CartoonHand x={-46} y={210} angle={96} gesture="relaxed" fill={headFill} />
          </g>
        );
    }
  };

  // Accessories aligned to 3/4 eye space (left eye -13, right eye 27)
  const renderFaceAccessories = () => {
    if (config.accessory === "glasses") {
      return (
        <g stroke={INK} strokeWidth="3.8" fill="rgba(255,255,255,0.2)">
          <line x1="-60" y1="-5" x2="-30" y2="-5" strokeWidth="3.2" />
          <rect x="-30" y="-17" width="32" height="23" rx="6" />
          <rect x="11" y="-17" width="32" height="23" rx="6" />
          <line x1="2" y1="-5" x2="11" y2="-5" />
        </g>
      );
    }
    if (config.accessory === "round_glasses") {
      return (
        <g stroke={INK} strokeWidth="3.8" fill="rgba(255,255,255,0.2)">
          <line x1="-60" y1="-4" x2="-29" y2="-4" strokeWidth="3.2" />
          <circle cx="-13" cy="-4" r="15.5" />
          <circle cx="27" cy="-4" r="15.5" />
          <line x1="2.5" y1="-4" x2="11.5" y2="-4" />
        </g>
      );
    }
    if (config.accessory === "sunglasses") {
      return (
        <g stroke={INK} strokeWidth="3.8">
          <line x1="-60" y1="-6" x2="-30" y2="-6" strokeWidth="3.5" />
          <rect x="-30" y="-17" width="32" height="22" rx="6" fill="#1E293B" />
          <rect x="11" y="-17" width="32" height="22" rx="6" fill="#1E293B" />
          <line x1="2" y1="-7" x2="11" y2="-7" />
          {/* Cool diagonal lens shine */}
          <line x1="-22" y1="-13" x2="-12" y2="-1" stroke="#FFFFFF" strokeWidth="2.8" opacity="0.55" />
          <line x1="19" y1="-13" x2="29" y2="-1" stroke="#FFFFFF" strokeWidth="2.8" opacity="0.55" />
        </g>
      );
    }
    if (config.accessory === "earrings") {
      return (
        <g fill="#F4C451" stroke={INK} strokeWidth="3">
          <circle cx="-66" cy="24" r="6.5" />
        </g>
      );
    }
    return null;
  };

  // Headwear rendered ABOVE front hair layer
  const renderHeadwear = () => {
    if (config.accessory === "hardhat") {
      return (
        <g transform="translate(2, -52)">
          <path
            d="M -72 16 C -72 -44 68 -44 70 16 Z"
            fill="#FACC15"
            stroke={INK}
            strokeWidth="5.6"
            strokeLinejoin="round"
          />
          {/* Cel shade on back of helmet */}
          <path
            d="M -70 14 C -68 -26 -38 -40 -14 -40 C -36 -26 -46 -4 -48 14 Z"
            fill="rgba(161, 98, 7, 0.28)"
          />
          {/* Top ridge */}
          <path
            d="M -16 -36 L 14 -36 L 10 14 L -12 14 Z"
            fill="#FEF08A"
            stroke={INK}
            strokeWidth="3.6"
          />
          {/* Front brim */}
          <path
            d="M -76 14 L 84 14 C 86 24 72 26 56 26 L -74 24 Z"
            fill="#EAB308"
            stroke={INK}
            strokeWidth="5.2"
            strokeLinejoin="round"
          />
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
      {/* Artisanal 8fps Hand-Drawn Line Boil Filter */}
      {enableBoil && (
        <defs>
          <filter id={filterId} x="-15%" y="-15%" width="130%" height="130%">
            <feTurbulence
              type="fractalNoise"
              baseFrequency="0.022"
              numOctaves="2"
              seed={boilSeed}
              result="noise"
            />
            <feDisplacementMap
              in="SourceGraphic"
              in2="noise"
              scale="1.8"
              xChannelSelector="R"
              yChannelSelector="G"
            />
          </filter>
        </defs>
      )}

      {/* Grounded contact shadow */}
      <ellipse cx="4" cy="422" rx="74" ry="15" fill="#18202A" opacity="0.2" />
      <ellipse cx="4" cy="422" rx="46" ry="8" fill="#18202A" opacity="0.14" />

      <g
        filter={enableBoil ? `url(#${filterId})` : undefined}
        transform={`scale(${flipX}, 1) translate(0, ${breathY + speakBobY + walkBounce})`}
      >
        {/* Volume-preserving Squash & Stretch pivoted at feet */}
        <g transform={`translate(0, 420) scale(${squashX}, ${squashY}) translate(0, -420)`}>
          {renderLegs()}
          {renderBackArm()}

          {/* Neck with chin cast shadow */}
          <g>
            <path
              d="M -16 54 L 16 54 L 18 90 L -18 90 Z"
              fill={headFill}
              stroke={INK}
              strokeWidth="5.4"
              strokeLinejoin="round"
            />
            {/* Cast shadow under chin */}
            <path d="M -14 58 Q 2 74 16 62 L 16 74 Q 0 84 -14 72 Z" fill={HEAD_RIM_SHADE} />
          </g>

          <CharacterOutfit
            style={config.outfit}
            primaryColor={config.primaryColor}
            accentColor={config.accentColor}
          />

          {renderFrontArm()}

          {/* ORGANIC 3/4 HEAD GROUP */}
          <g transform={`translate(0, 4) rotate(${headTilt})`}>
            <CharacterHair
              style={config.hair}
              color={config.hairColor}
              shadeColor={config.hairShadeColor}
              layer="back"
            />

            {/* Back-left cartoon ear */}
            <ellipse
              cx="-66"
              cy="10"
              rx="11"
              ry="15"
              fill={headFill}
              stroke={INK}
              strokeWidth="5.2"
            />
            <path
              d="M -68 4 Q -62 10 -67 16"
              fill="none"
              stroke={INK}
              strokeWidth="2.8"
              strokeLinecap="round"
            />

            {/* Organic 3/4 Head Silhouette (slightly fuller front cheek, tapered soft jaw) */}
            <path
              d="M -66 -4 C -68 -48 -36 -74 4 -74 C 44 -74 70 -44 68 -2 C 66 36 44 66 4 66 C -34 66 -64 40 -66 -4 Z"
              fill={headFill}
              stroke={INK}
              strokeWidth="5.8"
              strokeLinejoin="round"
            />

            {/* Subtle 3D rim shading on back-left edge of white head */}
            <path
              d="M -62 -2 C -62 34 -36 58 -2 62 C -26 50 -44 26 -46 -4 C -48 -34 -34 -56 -12 -68 C -42 -62 -62 -38 -62 -2 Z"
              fill={HEAD_RIM_SHADE}
            />

            <EmotionFace
              emotion={emotion}
              talkLevel={computedTalk}
              isBlinking={isBlinking}
              frame={frame}
            />
            {renderFaceAccessories()}
            <CharacterHair
              style={config.hair}
              color={config.hairColor}
              shadeColor={config.hairShadeColor}
              layer="front"
            />
            {renderHeadwear()}

            {/* Comic Reaction VFX around head */}
            <ComicVfx vfx={vfx} frame={frame} />
          </g>
        </g>
      </g>
    </svg>
  );
};
