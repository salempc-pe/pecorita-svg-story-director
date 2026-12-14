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
import { ComicVfxType, DialogueLine, StoryProject, WordTiming } from "./types";
import { SceneBackground } from "./Backgrounds";
import { StoryCharacter } from "./StoryCharacter";
import { SpeedLinesOverlay } from "./PropsAndVfx";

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
        fontSize: 44,
        fontWeight: 800,
        lineHeight: 1.2,
        textAlign: "center",
        padding: "18px 30px",
        borderRadius: 22,
        border: "4px solid #181A1F",
        boxShadow: "0 8px 0 rgba(24,26,31,0.22)",
        whiteSpace: "pre-line",
      }}
    >
      {text}
    </div>
  </div>
);

/** Groups word timings into crisp 2-3 word readable chunks (max ~17 chars) */
function groupWordsIntoChunks(words: WordTiming[]): WordTiming[][] {
  const chunks: WordTiming[][] = [];
  let current: WordTiming[] = [];
  let charCount = 0;

  for (const w of words) {
    const cleanLen = w.word.length;
    const wouldOverflow =
      current.length >= 3 || (current.length >= 1 && charCount + cleanLen + 1 > 17);
    if (wouldOverflow) {
      chunks.push(current);
      current = [w];
      charCount = cleanLen;
    } else {
      current.push(w);
      charCount += (current.length > 1 ? 1 : 0) + cleanLen;
    }
  }
  if (current.length > 0) chunks.push(current);
  return chunks;
}

const normalizeWord = (s: string) =>
  s
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/[^a-z0-9]/g, "");

/* Captions supporting Viral POV v2 (chunk-highlight), single-word, and Brand Clean */
const StoryCaptions: React.FC<{ project: StoryProject }> = ({ project }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const activeLine = project.lines.find(
    (l) => frame >= l.startFrame && frame < l.endFrame
  );
  if (!activeLine) return null;

  if (project.captionPreset === "viral-pov") {
    const captionStyle = project.captionStyle ?? "chunk-highlight";
    const activeColor = project.highlightColor ?? "#FFE135";
    const impactSet = new Set(
      (activeLine.highlightWords ?? []).map(normalizeWord)
    );

    // Viral POV v2: 2-3 word chunks with active-word highlight + spring pop
    if (
      captionStyle === "chunk-highlight" &&
      activeLine.words &&
      activeLine.words.length > 0
    ) {
      const chunks = groupWordsIntoChunks(activeLine.words);
      let activeChunkIdx = chunks.findIndex((chunk) => {
        const first = chunk[0];
        const last = chunk[chunk.length - 1];
        return frame >= first.startFrame && frame < last.endFrame;
      });
      if (activeChunkIdx === -1) {
        // Bridge tiny gaps between words by picking the latest started chunk
        for (let i = chunks.length - 1; i >= 0; i--) {
          if (frame >= chunks[i][0].startFrame) {
            activeChunkIdx = i;
            break;
          }
        }
        if (activeChunkIdx === -1) activeChunkIdx = 0;
      }

      const chunk = chunks[activeChunkIdx];
      const chunkStart = chunk[0].startFrame;
      const chunkPop = spring({
        frame: Math.max(0, frame - chunkStart),
        fps,
        config: { damping: 14, stiffness: 300, mass: 0.45 },
      });
      const containerScale = interpolate(chunkPop, [0, 1], [0.88, 1]);

      return (
        <div
          style={{
            position: "absolute",
            bottom: 350,
            left: 48,
            right: 48,
            display: "flex",
            justifyContent: "center",
            pointerEvents: "none",
            transform: `scale(${containerScale})`,
          }}
        >
          <div
            style={{
              display: "flex",
              flexWrap: "wrap",
              justifyContent: "center",
              gap: "16px 32px",
              maxWidth: 960,
            }}
          >
            {chunk.map((w, idx) => {
              const isCurrent = frame >= w.startFrame && frame < w.endFrame;
              const isImpact = impactSet.has(normalizeWord(w.word));
              const wordPop = isCurrent
                ? interpolate(
                    spring({
                      frame: Math.max(0, frame - w.startFrame),
                      fps,
                      config: { damping: 12, stiffness: 320, mass: 0.4 },
                    }),
                    [0, 1],
                    [1.0, 1.12]
                  )
                : 1;

              const color = isImpact
                ? "#FF4D4D"
                : isCurrent
                  ? activeColor
                  : "#FFFFFF";

              return (
                <span
                  key={`${w.startFrame}-${idx}`}
                  style={{
                    display: "inline-block",
                    fontFamily: "'Montserrat', 'Arial Black', system-ui, sans-serif",
                    fontSize: 70,
                    fontWeight: 900,
                    color,
                    lineHeight: 1.08,
                    letterSpacing: "-0.01em",
                    WebkitTextStroke: "10px #14161B",
                    paintOrder: "stroke fill",
                    textShadow: "0 8px 20px rgba(0,0,0,0.65)",
                    transform: `scale(${wordPop})`,
                  }}
                >
                  {w.word.toUpperCase()}
                </span>
              );
            })}
          </div>
        </div>
      );
    }

    // Fallback / classic single-word pop
    const activeWord = activeLine.words?.find(
      (w) => frame >= w.startFrame && frame < w.endFrame
    );
    const displayText = activeWord
      ? activeWord.word.toUpperCase()
      : activeLine.text;
    const localFrame =
      frame - (activeWord ? activeWord.startFrame : activeLine.startFrame);

    const pop = spring({
      frame: Math.max(0, localFrame),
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
            color: activeWord ? activeColor : "#FFFFFF",
            textAlign: "center",
            lineHeight: 1.1,
            WebkitTextStroke: "10px #14161B",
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
  const opacity = interpolate(localFrame, [0, 5], [0, 1], {
    extrapolateRight: "clamp",
  });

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
          textShadow:
            "0 4px 18px rgba(15,10,6,0.92), 0 2px 4px rgba(0,0,0,0.95)",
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
          <Sequence
            key={scene.id}
            from={scene.startFrame}
            durationInFrames={dur}
          >
            <SceneRenderer
              scene={scene}
              project={project}
              activeLine={activeLine}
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

const INTENSE_EMOTIONS = new Set(["shocked", "furious", "angry", "scared"]);

const SceneRenderer: React.FC<{
  scene: StoryProject["scenes"][number];
  project: StoryProject;
  activeLine?: DialogueLine;
}> = ({ scene, project, activeLine }) => {
  const localFrame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const dur = Math.max(1, scene.endFrame - scene.startFrame);
  const globalFrame = scene.startFrame + localFrame;

  const baseZoom = interpolate(
    localFrame,
    [0, dur],
    [scene.cameraZoomStart ?? 1.0, scene.cameraZoomEnd ?? 1.04],
    { extrapolateLeft: "clamp", extrapolateRight: "clamp" }
  );
  const basePanX = interpolate(
    localFrame,
    [0, dur],
    [scene.cameraPanXStart ?? 0, scene.cameraPanXEnd ?? 0],
    { extrapolateLeft: "clamp", extrapolateRight: "clamp" }
  );

  // Dynamic Camera (auto-speaker punch-in & dramatic close-up)
  const cameraMode = scene.cameraMode ?? "auto-speaker";
  let targetZoom = baseZoom;
  let targetPanX = basePanX;
  let targetPanY = 0;

  if (cameraMode !== "static" && activeLine?.speakerId) {
    const speakerPlacement = scene.characters.find(
      (c) => c.characterId === activeLine.speakerId
    );
    if (speakerPlacement && activeLine.cameraFocus !== "wide") {
      const speakerEmotion =
        activeLine.speakerEmotion ?? speakerPlacement.emotion;
      const isIntense =
        activeLine.cameraFocus === "closeup" ||
        (cameraMode === "dramatic-punch" && INTENSE_EMOTIONS.has(speakerEmotion)) ||
        (cameraMode === "auto-speaker" &&
          (speakerEmotion === "shocked" || speakerEmotion === "furious"));

      const lineProgress = spring({
        frame: Math.max(0, globalFrame - activeLine.startFrame),
        fps,
        config: { damping: 18, stiffness: 120, mass: 0.7 },
      });

      const desiredZoom = isIntense ? 1.22 : 1.1;
      // Pan gently toward speaker X (clamped so background edges never show)
      const offsetFromCenter = 540 - speakerPlacement.x;
      const maxPan = (desiredZoom - 1) * 480;
      const desiredPanX = Math.max(
        -maxPan,
        Math.min(maxPan, offsetFromCenter * 0.42)
      );
      const desiredPanY = isIntense ? 36 : 12;

      targetZoom = interpolate(lineProgress, [0, 1], [baseZoom, desiredZoom]);
      targetPanX = interpolate(lineProgress, [0, 1], [basePanX, desiredPanX]);
      targetPanY = interpolate(lineProgress, [0, 1], [0, desiredPanY]);
    }
  }

  return (
    <AbsoluteFill style={{ overflow: "hidden" }}>
      <AbsoluteFill
        style={{
          transform: `translate(${targetPanX}px, ${targetPanY}px) scale(${targetZoom})`,
          transformOrigin: "50% 56%",
        }}
      >
        <SceneBackground
          bg={scene.bg}
          customBgSrc={scene.customBgSrc}
          customBgSvg={scene.customBgSvg}
          timeOfDay={scene.timeOfDay}
        />

        {/* Optional full-screen comic speed lines on punchline */}
        {activeLine?.speedLines && <SpeedLinesOverlay frame={globalFrame} />}

        {/* Cast */}
        {scene.characters.map((placement) => {
          const charCfg = project.characters.find(
            (c) => c.id === placement.characterId
          );
          if (!charCfg) return null;

          const isSpeaking = activeLine?.speakerId === placement.characterId;
          const emotion =
            isSpeaking && activeLine?.speakerEmotion
              ? activeLine.speakerEmotion
              : placement.emotion;
          const pose =
            isSpeaking && activeLine?.speakerPose
              ? activeLine.speakerPose
              : placement.pose;
          const prop =
            isSpeaking && activeLine?.speakerProp !== undefined
              ? activeLine.speakerProp
              : placement.prop;

          // Explicit VFX takes precedence; auto-adds comic flair for furious/shocked if unspecified
          let vfx: ComicVfxType | undefined =
            isSpeaking && activeLine?.speakerVfx !== undefined
              ? activeLine.speakerVfx
              : placement.vfx;
          if (vfx === undefined) {
            if (emotion === "furious") vfx = "anger_cloud";
            else if (emotion === "shocked") vfx = "shock_rays";
          }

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
                prop={prop}
                vfx={vfx}
                lineBoil={charCfg.lineBoil ?? project.lineBoil ?? true}
              />
            </div>
          );
        })}
      </AbsoluteFill>
    </AbsoluteFill>
  );
};
