import React from "react";
import {
  AbsoluteFill,
  Audio,
  Sequence,
  interpolate,
  spring,
  staticFile,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";
import { StoryProject } from "./types";
import { SceneBackground } from "./Backgrounds";
import { StoryCharacter } from "./StoryCharacter";

export interface StoryVideoProps {
  project: StoryProject;
}

/* Viral TikTok/Shorts Top POV Header Box */
const PovHeaderCard: React.FC<{ text: string }> = ({ text }) => (
  <div
    style={{
      position: "absolute",
      top: 165,
      left: 56,
      right: 56,
      display: "flex",
      justifyContent: "center",
      pointerEvents: "none",
    }}
  >
    <div
      style={{
        backgroundColor: "rgba(255, 255, 255, 0.96)",
        color: "#111111",
        fontFamily: "'Montserrat', 'Inter', system-ui, sans-serif",
        fontSize: 46,
        fontWeight: 800,
        lineHeight: 1.2,
        textAlign: "center",
        padding: "18px 30px",
        borderRadius: 22,
        boxShadow: "0 8px 26px rgba(0,0,0,0.16)",
        whiteSpace: "pre-line",
      }}
    >
      {text}
    </div>
  </div>
);

/* Captions supporting both Viral POV word-pop & Brand Clean presets */
const StoryCaptions: React.FC<{ project: StoryProject }> = ({ project }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const activeLine = project.lines.find(
    (l) => frame >= l.startFrame && frame < l.endFrame
  );
  if (!activeLine) return null;

  if (project.captionPreset === "viral-pov") {
    // Word-by-word pop if words[] exist, else fallback to bold phrase
    const activeWord = activeLine.words?.find(
      (w) => frame >= w.startFrame && frame < w.endFrame
    );
    const displayText = activeWord ? activeWord.word.toUpperCase() : activeLine.text;
    const localFrame = frame - (activeWord ? activeWord.startFrame : activeLine.startFrame);

    const pop = spring({
      frame: localFrame,
      fps,
      config: { damping: 14, stiffness: 280, mass: 0.45 },
    });
    const scale = interpolate(pop, [0, 1], [0.85, 1]);

    return (
      <div
        style={{
          position: "absolute",
          bottom: 350,
          left: 50,
          right: 50,
          display: "flex",
          justifyContent: "center",
          pointerEvents: "none",
          transform: `scale(${scale})`,
        }}
      >
        <div
          style={{
            fontFamily: "'Montserrat', 'Arial Black', system-ui, sans-serif",
            fontSize: activeWord ? 82 : 56,
            fontWeight: 900,
            color: "#FFFFFF",
            textAlign: "center",
            lineHeight: 1.1,
            WebkitTextStroke: "4px #111111",
            paintOrder: "stroke fill",
            textShadow: "0 6px 18px rgba(0,0,0,0.65)",
          }}
        >
          {displayText}
        </div>
      </div>
    );
  }

  // Brand Clean preset (no boxes, soft drop shadow)
  const localFrame = frame - activeLine.startFrame;
  const opacity = interpolate(localFrame, [0, 5], [0, 1], { extrapolateRight: "clamp" });

  return (
    <div
      style={{
        position: "absolute",
        bottom: 470,
        left: 60,
        right: 60,
        display: "flex",
        justifyContent: "center",
        pointerEvents: "none",
        opacity,
      }}
    >
      <div
        style={{
          fontFamily: "'Montserrat', 'Inter', system-ui, sans-serif",
          fontSize: 56,
          fontWeight: 700,
          color: project.brandCaptionColor ?? "#FDE68A",
          textAlign: "center",
          lineHeight: 1.14,
          whiteSpace: "pre-line",
          textShadow: "0 4px 18px rgba(15,10,6,0.92), 0 2px 4px rgba(0,0,0,0.95)",
        }}
      >
        {activeLine.text}
      </div>
    </div>
  );
};

export const StoryVideo: React.FC<StoryVideoProps> = ({ project }) => {
  const frame = useCurrentFrame();

  const activeLine = project.lines.find(
    (l) => frame >= l.startFrame && frame < l.endFrame
  );

  return (
    <AbsoluteFill style={{ backgroundColor: "#141414" }}>
      {/* Master audio track (if single combined WAV/MP3) */}
      {project.masterAudioSrc && (
        <Audio src={staticFile(project.masterAudioSrc)} volume={1} />
      )}

      {/* Per-line audio tracks (when generated per character/line) */}
      {project.lines.map(
        (line) =>
          line.audioSrc && (
            <Sequence
              key={`audio-${line.id}`}
              from={line.startFrame}
              durationInFrames={Math.max(1, line.endFrame - line.startFrame)}
            >
              <Audio src={staticFile(line.audioSrc)} volume={1} />
            </Sequence>
          )
      )}

      {/* Optional background music */}
      {project.bgmSrc && (
        <Audio
          src={staticFile(project.bgmSrc)}
          volume={project.bgmVolume ?? 0.14}
          loop
        />
      )}

      {/* Scenes */}
      {project.scenes.map((scene) => {
        const dur = Math.max(1, scene.endFrame - scene.startFrame);
        return (
          <Sequence key={scene.id} from={scene.startFrame} durationInFrames={dur}>
            <SceneRenderer
              scene={scene}
              project={project}
              activeSpeakerId={activeLine?.speakerId}
              activeSpeakerEmotion={activeLine?.speakerEmotion}
              activeSpeakerPose={activeLine?.speakerPose}
            />
          </Sequence>
        );
      })}

      {/* Optional Viral POV top card */}
      {project.povHeader && <PovHeaderCard text={project.povHeader} />}

      {/* Subtitles */}
      <StoryCaptions project={project} />
    </AbsoluteFill>
  );
};

const SceneRenderer: React.FC<{
  scene: StoryProject["scenes"][number];
  project: StoryProject;
  activeSpeakerId?: string;
  activeSpeakerEmotion?: StoryProject["lines"][number]["speakerEmotion"];
  activeSpeakerPose?: StoryProject["lines"][number]["speakerPose"];
}> = ({
  scene,
  project,
  activeSpeakerId,
  activeSpeakerEmotion,
  activeSpeakerPose,
}) => {
  const localFrame = useCurrentFrame();
  const dur = Math.max(1, scene.endFrame - scene.startFrame);

  const zoom = interpolate(
    localFrame,
    [0, dur],
    [scene.cameraZoomStart ?? 1.0, scene.cameraZoomEnd ?? 1.04],
    { extrapolateLeft: "clamp", extrapolateRight: "clamp" }
  );
  const panX = interpolate(
    localFrame,
    [0, dur],
    [scene.cameraPanXStart ?? 0, scene.cameraPanXEnd ?? 0],
    { extrapolateLeft: "clamp", extrapolateRight: "clamp" }
  );

  return (
    <AbsoluteFill style={{ overflow: "hidden" }}>
      <AbsoluteFill
        style={{
          transform: `translateX(${panX}px) scale(${zoom})`,
          transformOrigin: "50% 55%",
        }}
      >
        <SceneBackground
          bg={scene.bg}
          customBgSrc={scene.customBgSrc}
          customBgSvg={scene.customBgSvg}
          timeOfDay={scene.timeOfDay}
        />

        {/* Cast */}
        {scene.characters.map((placement) => {
          const charCfg = project.characters.find(
            (c) => c.id === placement.characterId
          );
          if (!charCfg) return null;

          const isSpeaking = activeSpeakerId === placement.characterId;
          const emotion =
            isSpeaking && activeSpeakerEmotion
              ? activeSpeakerEmotion
              : placement.emotion;
          const pose =
            isSpeaking && activeSpeakerPose
              ? activeSpeakerPose
              : placement.pose;
          const scale = placement.scale ?? 1.25;
          const floorY = placement.y ?? 1550;

          return (
            <div
              key={placement.characterId}
              style={{
                position: "absolute",
                left: placement.x,
                top: floorY - 545 * scale * (charCfg.scale ?? 1),
                transform: "translateX(-50%)",
              }}
            >
              <StoryCharacter
                config={charCfg}
                emotion={emotion}
                pose={pose}
                facing={placement.facing ?? "right"}
                scale={scale}
                isSpeaking={isSpeaking}
              />
            </div>
          );
        })}
      </AbsoluteFill>
    </AbsoluteFill>
  );
};
