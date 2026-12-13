import type React from "react";

export type EmotionType =
  | "neutral"
  | "happy"
  | "laughing"
  | "smug"
  | "angry"
  | "furious"
  | "annoyed"
  | "shocked"
  | "scared"
  | "sad"
  | "crying"
  | "nervous"
  | "tired"
  | "suspicious"
  | "confused"
  | "whisper"
  | "love"
  | "deadpan";

export type HairStyle =
  | "bob_cut"
  | "curly_bun"
  | "ponytail"
  | "long_wavy"
  | "short_side_part"
  | "spiky"
  | "messy_bangs"
  | "slick_back"
  | "buzz_cut"
  | "bald_clean";

export type OutfitStyle =
  | "blazer_skirt"
  | "dress_tie"
  | "suit_tie"
  | "shirt_tie"
  | "knit_vest"
  | "hoodie"
  | "tshirt_casual"
  | "lab_coat";

export type AccessoryType = "none" | "glasses" | "round_glasses" | "earrings";

export type CharacterPose =
  | "idle"
  | "hands_on_hips"
  | "arms_crossed"
  | "pointing"
  | "talking_gesture"
  | "walk"
  | "sitting"
  | "shocked_hands"
  | "facepalm"
  | "shrug";

export type BackgroundId =
  | "office_cubicles"
  | "meeting_room"
  | "office_hallway"
  | "cozy_cafe"
  | "home_living"
  | "city_street"
  | "custom";

export type CaptionPreset = "viral-pov" | "brand-clean";

export interface CharacterConfig {
  id: string;
  name: string;
  hair: HairStyle;
  hairColor: string;
  hairShadeColor?: string;
  outfit: OutfitStyle;
  primaryColor: string;
  accentColor: string;
  accessory?: AccessoryType;
  scale?: number;
  voice?: string; // e.g. Azure "es-PE-CamilaNeural"
}

export interface CharacterPlacement {
  characterId: string;
  /** Horizontal position in 0..1080 canvas coordinates */
  x: number;
  /** Floor Y position in 0..1920 canvas coordinates (default ~1540) */
  y?: number;
  facing?: "left" | "right";
  pose: CharacterPose;
  emotion: EmotionType;
  scale?: number;
}

export interface WordTiming {
  word: string;
  startFrame: number;
  endFrame: number;
}

export interface DialogueLine {
  id: string;
  speakerId?: string;
  text: string;
  startFrame: number;
  endFrame: number;
  /** Optional override emotion for speaker during this line */
  speakerEmotion?: EmotionType;
  /** Optional override pose for speaker during this line */
  speakerPose?: CharacterPose;
  /** Optional audio clip path relative to remotion/public/ */
  audioSrc?: string;
  /** Optional word-level timings for TikTok-style pop captions */
  words?: WordTiming[];
}

export interface StoryScene {
  id: string;
  startFrame: number;
  endFrame: number;
  bg: BackgroundId;
  /** Used when bg === "custom" with a Nano Banana / AI image (path relative to remotion/public/) */
  customBgSrc?: string;
  /** Optional custom inline pure-SVG background element when authoring a new SVG location */
  customBgSvg?: React.ReactNode;
  timeOfDay?: "day" | "sunset" | "night";
  cameraZoomStart?: number;
  cameraZoomEnd?: number;
  cameraPanXStart?: number;
  cameraPanXEnd?: number;
  characters: CharacterPlacement[];
}

export interface StoryProject {
  title: string;
  fps: number;
  durationInFrames: number;
  povHeader?: string;
  captionPreset: CaptionPreset;
  brandCaptionColor?: string;
  masterAudioSrc?: string;
  bgmSrc?: string;
  bgmVolume?: number;
  characters: CharacterConfig[];
  scenes: StoryScene[];
  lines: DialogueLine[];
}
