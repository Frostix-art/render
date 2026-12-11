import React from "react";
import {
  AbsoluteFill,
  Audio,
  Img,
  OffthreadVideo,
  Sequence,
  spring,
  staticFile,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";

// PUNCH, EL MONO DEL PELUCHE — homenaje V2. Voz Vos tierna, SIN créditos.
// Clip: Associated Press YouTube RG_4Dtsumwc (720x1280, 17.6s, metraje
// @TATE_PUNCH feb 19-20 2026, pantalla dividida). Usados SOLO tramos sin
// banner ni fades: t=5.0-8.5, 9.0-12.9, 13.3-17.55 (detector de píxeles
// blancos a 10fps: banner t<4.5, fades blancos en 4.3, 8.6 y 13.0).
// Queda crédito chico arriba-derecha "@TATE_PUNCH / Feb. 19-20 | Ichikawa"
// (y~75-135 en 1080x1920): chips propios van a top 180 para no chocarlo.
// pu_loop = base 11.65s en bucle 6x (70s, sin audio, 1300k, 12MB).
// s1 0-174 | s2 174-551 | s3 551-935 | s4 935-1266 | s5 1266-1671 | s6 1671-2031
// Total 2031 frames = 67.7s. Causa de muerte NO afirmada (en investigación).
const FPS = 30;

const pop = (frame: number, fps: number, delay = 0) =>
  spring({ frame: frame - delay, fps, config: { damping: 12, stiffness: 180 } });

const Chip: React.FC<{ text: string; bg?: string; delay: number }> = ({
  text,
  bg = "#FFD400",
  delay,
}) => {
  const frame = useCurrentFrame();
  const s = pop(frame, FPS, delay);
  return (
    <div
      style={{
        background: bg,
        color: "#111",
        fontWeight: 900,
        fontSize: 44,
        padding: "14px 26px",
        borderRadius: 999,
        transform: `scale(${s})`,
        boxShadow: "0 10px 30px rgba(0,0,0,0.45)",
        fontFamily: "Arial Black, sans-serif",
        whiteSpace: "nowrap",
      }}
    >
      {text}
    </div>
  );
};

const Caption: React.FC<{ lines: string[]; delay?: number }> = ({
  lines,
  delay = 0,
}) => {
  const frame = useCurrentFrame();
  const s = pop(frame, FPS, delay);
  return (
    <div
      style={{
        position: "absolute",
        left: 40,
        right: 40,
        bottom: 150,
        transform: `scale(${s})`,
        transformOrigin: "bottom left",
      }}
    >
      {lines.map((l, i) => (
        <div
          key={i}
          style={{
            display: "inline-block",
            background: "rgba(0,0,0,0.82)",
            color: "#fff",
            fontSize: 58,
            lineHeight: 1.15,
            fontWeight: 900,
            fontFamily: "Arial Black, sans-serif",
            padding: "8px 18px",
            marginBottom: 8,
            borderRadius: 12,
          }}
        >
          {l}
        </div>
      ))}
    </div>
  );
};

const TopCaption: React.FC<{ lines: { text: string; color: string }[] }> = ({
  lines,
}) => {
  const frame = useCurrentFrame();
  const s = pop(frame, FPS, 10);
  return (
    <div
      style={{
        position: "absolute",
        left: 40,
        right: 40,
        top: 170,
        transform: `scale(${s})`,
        transformOrigin: "top left",
      }}
    >
      {lines.map((l, i) => (
        <div
          key={i}
          style={{
            display: "inline-block",
            background: "rgba(0,0,0,0.85)",
            color: l.color,
            fontSize: 58,
            lineHeight: 1.15,
            fontWeight: 900,
            fontFamily: "Arial Black, sans-serif",
            padding: "8px 18px",
            marginBottom: 8,
            borderRadius: 12,
          }}
        >
          {l.text}
        </div>
      ))}
    </div>
  );
};

const ChipsRow: React.FC<{ chips: { text: string; bg?: string }[] }> = ({
  chips,
}) => (
  <div
    style={{
      position: "absolute",
      top: 180,
      left: 40,
      display: "flex",
      gap: 14,
      flexWrap: "wrap",
      width: 1000,
    }}
  >
    {chips.map((c, i) => (
      <Chip key={i} text={c.text} bg={c.bg} delay={10 + i * 30} />
    ))}
  </div>
);

const gradient =
  "linear-gradient(to top, rgba(0,0,0,0.9) 0%, rgba(0,0,0,0.15) 55%, rgba(0,0,0,0.55) 100%)";


export const PunchMono: React.FC = () => {
  const { fps } = useVideoConfig();
  const frame = useCurrentFrame();
  void fps;
  void frame;
  return (
    <AbsoluteFill style={{ background: "#0a0a0a", fontFamily: "Arial, sans-serif" }}>
      <Sequence from={0} durationInFrames={174}>
        <OffthreadVideo src={staticFile("pu_loop.mp4")} volume={0} style={{ width: "100%", height: "100%", objectFit: "cover" }} />
        <AbsoluteFill style={{ background: gradient }} />
        <ChipsRow chips={[{ text: "🐒 PUNCH" }, { text: "11 DIC 2026", bg: "#fff" }]} />
        <Caption lines={["MÉXICO LO DESPIDE"]} />
        <Audio src={staticFile("pu_s1.mp3")} />
      </Sequence>
      <Sequence from={174} durationInFrames={377}>
        <OffthreadVideo src={staticFile("pu_loop.mp4")} volume={0} startFrom={174} style={{ width: "100%", height: "100%", objectFit: "cover" }} />
        <AbsoluteFill style={{ background: gradient }} />
        <ChipsRow chips={[{ text: "🇯🇵 ICHIKAWA" }, { text: "JUL 2025", bg: "#fff" }]} />
        <Caption lines={["LO RECHAZÓ SU MAMÁ"]} />
        <Audio src={staticFile("pu_s2.mp3")} />
      </Sequence>
      <Sequence from={551} durationInFrames={384}>
        <OffthreadVideo src={staticFile("pu_loop.mp4")} volume={0} startFrom={551} style={{ width: "100%", height: "100%", objectFit: "cover" }} />
        <AbsoluteFill style={{ background: gradient }} />
        <ChipsRow chips={[{ text: "🧡 ORANGUTÁN IKEA" }, { text: "SE AGOTÓ", bg: "#fff" }]} />
        <Caption lines={["MÁS GRANDE QUE ÉL"]} />
        <Audio src={staticFile("pu_s3.mp3")} />
      </Sequence>
      <Sequence from={935} durationInFrames={331}>
        <OffthreadVideo src={staticFile("pu_loop.mp4")} volume={0} startFrom={935} style={{ width: "100%", height: "100%", objectFit: "cover" }} />
        <AbsoluteFill style={{ background: "linear-gradient(to top, rgba(0,0,0,0.9) 0%, rgba(0,0,0,0.35) 50%, rgba(0,0,0,0.6) 100%)" }} />
        <div style={{ position: "absolute", top: 560, left: 40, right: 40 }}>
          <div style={{ background: "#fff", borderRadius: 28, padding: 36, margin: "0 20px", boxShadow: "0 18px 50px rgba(0,0,0,0.5)", textAlign: "center" }}>
            <div style={{ fontSize: 48, fontWeight: 900, color: "#555", fontFamily: "Arial Black, sans-serif", marginBottom: 16 }}>🕊️ 11 DE DICIEMBRE</div>
            <div style={{ fontSize: 54, fontWeight: 900, color: "#111", lineHeight: 1.25 }}>POCO MÁS<br />DE UN AÑO</div>
            <div style={{ fontSize: 40, fontWeight: 900, color: "#B3541E", marginTop: 16, fontFamily: "Arial Black, sans-serif" }}>LA CAUSA SE INVESTIGA</div>
          </div>
        </div>
        <Caption lines={["HOY MURIÓ PUNCH"]} />
        <Audio src={staticFile("pu_s4.mp3")} />
      </Sequence>
      <Sequence from={1266} durationInFrames={405}>
        <OffthreadVideo src={staticFile("pu_loop.mp4")} volume={0} startFrom={300} style={{ width: "100%", height: "100%", objectFit: "cover" }} />
        <AbsoluteFill style={{ background: "linear-gradient(to top, rgba(0,0,0,0.9) 0%, rgba(0,0,0,0.35) 50%, rgba(0,0,0,0.6) 100%)" }} />
        <div style={{ position: "absolute", top: 560, left: 40, right: 40 }}>
          <div style={{ background: "#fff", borderRadius: 28, padding: 36, margin: "0 20px", boxShadow: "0 18px 50px rgba(0,0,0,0.5)", textAlign: "center" }}>
            <div style={{ fontSize: 48, fontWeight: 900, color: "#B3541E", fontFamily: "Arial Black, sans-serif", marginBottom: 16 }}>¿TERNURA O ENCIERRO?</div>
            <div style={{ fontSize: 54, fontWeight: 900, color: "#111", lineHeight: 1.25 }}>PETA PIDIÓ<br />UN SANTUARIO</div>
            <div style={{ fontSize: 40, fontWeight: 900, color: "#555", marginTop: 16, fontFamily: "Arial Black, sans-serif" }}>INTERNET NO SE PUSO DE ACUERDO</div>
          </div>
        </div>
        <Caption lines={["NO TODO FUE TERNURA"]} />
        <Audio src={staticFile("pu_s5.mp3")} />
      </Sequence>
      <Sequence from={1671} durationInFrames={360}>
        <Img src={staticFile("pu_still.jpg")} style={{ width: "100%", height: "100%", objectFit: "cover" }} />
        <AbsoluteFill style={{ background: gradient }} />
        <TopCaption lines={[{ text: "DESCANSA, PUNCH 🕊️", color: "#FFD400" }]} />
        <div style={{ position: "absolute", left: 40, right: 40, bottom: 170, textAlign: "center" }}>
          <div style={{ color: "#FFD400", fontSize: 44, fontWeight: 900 }}>CON SU PELUCHE, SIEMPRE 🧡</div>
        </div>
        <Audio src={staticFile("pu_s6.mp3")} />
      </Sequence>
    </AbsoluteFill>
  );
};
