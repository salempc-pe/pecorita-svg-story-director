import React from "react";
import { AbsoluteFill, Img, staticFile } from "remotion";
import { BackgroundId } from "./types";

export interface SceneBackgroundProps {
  bg: BackgroundId;
  customBgSrc?: string;
  customBgSvg?: React.ReactNode;
  timeOfDay?: "day" | "sunset" | "night";
}

const LINE = "#3D444C";

/* 1. OFFICE CUBICLES — Faithful to viral office POV flat-vector reference */
const OfficeCubiclesBg: React.FC = () => (
  <svg width="1080" height="1920" viewBox="0 0 1080 1920">
    {/* Ceiling & fluorescent panels */}
    <rect width="1080" height="440" fill="#CFD8DC" />
    <g stroke="#9AA7AE" strokeWidth="2.5">
      <line x1="0" y1="140" x2="1080" y2="140" />
      <line x1="0" y1="280" x2="1080" y2="280" />
      <line x1="270" y1="0" x2="270" y2="440" />
      <line x1="540" y1="0" x2="540" y2="440" />
      <line x1="810" y1="0" x2="810" y2="440" />
    </g>
    <polygon points="480,145 890,145 940,210 510,210" fill="#F2F7F9" stroke={LINE} strokeWidth="3" />

    {/* Back office wall */}
    <rect x="0" y="440" width="1080" height="620" fill="#DDE5E8" stroke={LINE} strokeWidth="3" />

    {/* Left storage cabinets */}
    <g stroke={LINE} strokeWidth="3">
      <rect x="120" y="545" width="380" height="270" fill="#ECEFF1" />
      <line x1="310" y1="545" x2="310" y2="815" />
      <line x1="295" y1="665" x2="295" y2="710" strokeWidth="4" />
      <line x1="325" y1="665" x2="325" y2="710" strokeWidth="4" />
      {/* Cardboard boxes on top */}
      <rect x="210" y="495" width="125" height="50" fill="#D9C3A3" />
      <rect x="345" y="505" width="95" height="40" fill="#C9B292" />
    </g>

    {/* Right office window with horizontal blinds */}
    <g stroke={LINE} strokeWidth="3">
      <rect x="750" y="495" width="290" height="320" fill="#EAF2F5" />
      {Array.from({ length: 14 }).map((_, i) => (
        <line key={i} x1="750" y1={515 + i * 22} x2="1040" y2={515 + i * 22} stroke="#8D99A3" strokeWidth="2" />
      ))}
    </g>

    {/* Potted office plant */}
    <g stroke={LINE} strokeWidth="3">
      <rect x="595" y="750" width="66" height="55" rx="6" fill="#C98A68" />
      <path d="M 628 750 Q 590 700 572 680 M 628 750 Q 618 680 612 652 M 628 750 Q 664 694 686 676 M 628 750 Q 642 685 656 655" fill="none" stroke="#5D8760" strokeWidth="8" strokeLinecap="round" />
    </g>

    {/* Midground cubicle divider wall */}
    <rect x="0" y="810" width="1080" height="260" fill="#B8C5CA" stroke={LINE} strokeWidth="3.5" />
    <rect x="0" y="795" width="1080" height="22" fill="#8C99A0" stroke={LINE} strokeWidth="3" />

    {/* Office floor (soft blue-gray carpet) */}
    <rect x="0" y="1070" width="1080" height="850" fill="#B5C4C9" />
    <rect x="0" y="1070" width="1080" height="850" fill="url(#office-floor-grad)" />
    <defs>
      <linearGradient id="office-floor-grad" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stopColor="#A6B7BD" stopOpacity="0.4" />
        <stop offset="100%" stopColor="#93A6AD" stopOpacity="0.65" />
      </linearGradient>
    </defs>

    {/* Foreground wooden desk + binders + filing cabinet */}
    <g stroke={LINE} strokeWidth="3.5" strokeLinejoin="round">
      {/* Desk surface */}
      <polygon points="340,1010 1080,1010 1080,1150 470,1150" fill="#E3CCA8" />
      {/* Desk side panel */}
      <polygon points="470,1150 560,1150 560,1410 470,1360" fill="#CBB28E" />
      {/* Drawer unit */}
      <rect x="560" y="1150" width="230" height="265" fill="#D9C19E" />
      <line x1="560" y1="1235" x2="790" y2="1235" />
      <line x1="560" y1="1325" x2="790" y2="1325" />
      <line x1="650" y1="1192" x2="700" y2="1192" strokeWidth="4.5" strokeLinecap="round" />
      <line x1="650" y1="1280" x2="700" y2="1280" strokeWidth="4.5" strokeLinecap="round" />
      <line x1="650" y1="1370" x2="700" y2="1370" strokeWidth="4.5" strokeLinecap="round" />

      {/* Green magazine/file holders with folders */}
      <rect x="445" y="875" width="75" height="165" fill="#9BB59C" />
      <rect x="520" y="875" width="75" height="165" fill="#A9C0A8" />
      <rect x="595" y="875" width="75" height="165" fill="#8FA891" />
      <rect x="462" y="885" width="16" height="115" fill="#FFFFFF" />
      <rect x="485" y="892" width="18" height="108" fill="#E2A499" />
      <rect x="538" y="885" width="18" height="115" fill="#FFFFFF" />
      <rect x="615" y="890" width="20" height="110" fill="#F2E2B8" />

      {/* Computer monitor on right */}
      <rect x="815" y="810" width="240" height="175" rx="8" fill="#5D666E" />
      <rect x="830" y="825" width="210" height="145" fill="#7D8994" />
      <rect x="915" y="985" width="40" height="35" fill="#4D555C" />
    </g>

    {/* Power strip & cord on left floor */}
    <g stroke={LINE} strokeWidth="3" fill="none">
      <path d="M 0 1245 Q 100 1280 180 1235" />
      <rect x="140" y="1210" width="130" height="28" rx="6" fill="#ECEFF1" />
    </g>
  </svg>
);

/* 2. MEETING ROOM */
const MeetingRoomBg: React.FC = () => (
  <svg width="1080" height="1920" viewBox="0 0 1080 1920">
    <rect width="1080" height="1100" fill="#E2E7EA" />
    <rect y="1100" width="1080" height="820" fill="#C5CDD1" />
    {/* Whiteboard */}
    <g stroke={LINE} strokeWidth="4">
      <rect x="120" y="340" width="840" height="440" rx="8" fill="#FAFCFD" />
      <path d="M 210 640 L 360 560 L 510 590 L 690 450 L 840 420" fill="none" stroke="#C84B4B" strokeWidth="6" strokeLinecap="round" />
      <rect x="340" y="780" width="400" height="18" fill="#B0BAC0" />
    </g>
    {/* Conference table */}
    <g stroke={LINE} strokeWidth="4">
      <polygon points="80,1150 1000,1150 1080,1360 0,1360" fill="#D5BC98" />
      <rect x="160" y="1360" width="50" height="240" fill="#8C7A64" />
      <rect x="870" y="1360" width="50" height="240" fill="#8C7A64" />
    </g>
  </svg>
);

/* 3. OFFICE HALLWAY */
const OfficeHallwayBg: React.FC = () => (
  <svg width="1080" height="1920" viewBox="0 0 1080 1920">
    <rect width="1080" height="1140" fill="#DCE3E6" />
    <rect y="1140" width="1080" height="780" fill="#B8C3C8" />
    {/* Doors */}
    <g stroke={LINE} strokeWidth="4">
      <rect x="90" y="480" width="270" height="660" fill="#C9B393" />
      <circle cx="320" cy="830" r="12" fill="#5C646B" />
      <rect x="700" y="480" width="290" height="660" fill="#BFC9CE" />
      <line x1="845" y1="480" x2="845" y2="1140" />
    </g>
    {/* Wall clock */}
    <g transform="translate(530, 560)" stroke={LINE} strokeWidth="4">
      <circle r="70" fill="#FFFFFF" />
      <line x1="0" y1="0" x2="0" y2="-40" strokeLinecap="round" />
      <line x1="0" y1="0" x2="32" y2="18" strokeLinecap="round" />
    </g>
    {/* Water cooler */}
    <g stroke={LINE} strokeWidth="3.5">
      <rect x="475" y="880" width="110" height="260" rx="8" fill="#F0F4F6" />
      <rect x="492" y="750" width="76" height="130" rx="22" fill="#B8DFF2" />
    </g>
  </svg>
);

/* 4. COZY CAFE */
const CozyCafeBg: React.FC = () => (
  <svg width="1080" height="1920" viewBox="0 0 1080 1920">
    <rect width="1080" height="1150" fill="#D8E0D5" />
    <rect y="1150" width="1080" height="770" fill="#C9A882" />
    {/* Large sunlit window */}
    <g stroke="#5B4A3C" strokeWidth="6">
      <rect x="520" y="340" width="490" height="640" fill="#FBF2DC" />
      <line x1="765" y1="340" x2="765" y2="980" />
      <line x1="520" y1="660" x2="1010" y2="660" />
    </g>
    {/* Framed wall art */}
    <g stroke="#5B4A3C" strokeWidth="4">
      <rect x="110" y="430" width="240" height="290" fill="#F5EFE4" />
      <circle cx="230" cy="575" r="56" fill="#D98A6C" stroke="none" />
    </g>
    {/* Cafe round table */}
    <g stroke="#5B4A3C" strokeWidth="4.5">
      <ellipse cx="760" cy="1340" rx="210" ry="52" fill="#B98A5E" />
      <rect x="742" y="1392" width="36" height="220" fill="#73553C" />
    </g>
  </svg>
);

/* 5. HOME LIVING ROOM */
const HomeLivingBg: React.FC<{ timeOfDay?: "day" | "sunset" | "night" }> = ({
  timeOfDay = "day",
}) => {
  const isNight = timeOfDay === "night";
  return (
    <svg width="1080" height="1920" viewBox="0 0 1080 1920">
      <rect width="1080" height="1160" fill={isNight ? "#2B3240" : "#EAE2D5"} />
      <rect y="1160" width="1080" height="760" fill={isNight ? "#3D352E" : "#C9B193"} />
      {/* Window */}
      <g stroke={LINE} strokeWidth="5">
        <rect x="610" y="360" width="360" height="440" fill={isNight ? "#1B2436" : "#DCEEF5"} />
        <line x1="790" y1="360" x2="790" y2="800" />
        <line x1="610" y1="580" x2="970" y2="580" />
      </g>
      {/* Sofa */}
      <g stroke={LINE} strokeWidth="4.5">
        <rect x="90" y="920" width="640" height="290" rx="28" fill={isNight ? "#5B6A75" : "#8FA6A8"} />
        <rect x="60" y="1020" width="80" height="190" rx="18" fill={isNight ? "#4B5963" : "#7D9597"} />
        <rect x="680" y="1020" width="80" height="190" rx="18" fill={isNight ? "#4B5963" : "#7D9597"} />
      </g>
    </svg>
  );
};

/* 6. CITY STREET */
const CityStreetBg: React.FC<{ timeOfDay?: "day" | "sunset" | "night" }> = ({
  timeOfDay = "sunset",
}) => {
  const sky = timeOfDay === "night" ? "#232B3E" : timeOfDay === "sunset" ? "#F0D1B5" : "#CFE4F0";
  return (
    <svg width="1080" height="1920" viewBox="0 0 1080 1920">
      <rect width="1080" height="1220" fill={sky} />
      {/* Buildings */}
      <g stroke={LINE} strokeWidth="4">
        <rect x="40" y="480" width="380" height="740" fill="#E3D7C5" />
        <rect x="420" y="560" width="440" height="660" fill="#D9B29A" />
        <rect x="860" y="420" width="220" height="800" fill="#C9D4D8" />
        {/* Storefront windows */}
        <rect x="470" y="920" width="330" height="290" fill="#8EA2AC" />
      </g>
      {/* Sidewalk */}
      <rect y="1220" width="1080" height="700" fill="#C2C6C9" stroke={LINE} strokeWidth="4" />
      <line x1="0" y1="1680" x2="1080" y2="1680" stroke={LINE} strokeWidth="4" />
    </svg>
  );
};

export const SceneBackground: React.FC<SceneBackgroundProps> = ({
  bg,
  customBgSrc,
  customBgSvg,
  timeOfDay = "day",
}) => {
  if (bg === "custom" && customBgSvg) {
    return <AbsoluteFill>{customBgSvg}</AbsoluteFill>;
  }

  if (bg === "custom" && customBgSrc) {
    return (
      <AbsoluteFill>
        <Img
          src={staticFile(customBgSrc)}
          style={{ width: "100%", height: "100%", objectFit: "cover" }}
        />
      </AbsoluteFill>
    );
  }

  return (
    <AbsoluteFill>
      {bg === "office_cubicles" && <OfficeCubiclesBg />}
      {bg === "meeting_room" && <MeetingRoomBg />}
      {bg === "office_hallway" && <OfficeHallwayBg />}
      {bg === "cozy_cafe" && <CozyCafeBg />}
      {bg === "home_living" && <HomeLivingBg timeOfDay={timeOfDay} />}
      {bg === "city_street" && <CityStreetBg timeOfDay={timeOfDay} />}
    </AbsoluteFill>
  );
};
