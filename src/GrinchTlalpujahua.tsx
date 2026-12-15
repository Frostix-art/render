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

// GRINCH DE TLALPUJAHUA — cantando despecho. Voz Vos tierna. SIN créditos en pantalla.
// Original: TikTok @elgrinchdetlalpujahua 7422735180412046597 (oct 2024, 66.8s, 480p),
// retomado y viralizado de nuevo en dic 2026. Sin texto quemado en los tramos usados.
// Intro: 48-60s CON audio (su canto). Fondo: bucle 44-60s a brillo completo, sin overlay.
// intro: 0-360 | s1: 360-638 | s2: 638-887 | s3: 887-1195 | s4: 1195-1381
// Total: 1381 frames = 46.0 s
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

export const GrinchTlalpujahua: React.FC = () => {
  const { fps } = useVideoConfig();
  const frame = useCurrentFrame();
  void fps;
  void frame;
  return (
    <AbsoluteFill style={{ background: "#0a0a0a", fontFamily: "Arial, sans-serif" }}>
      {/* ===== INTRO: clip original CON audio (el canto de despecho) ===== */}
      <Sequence from={0} durationInFrames={360}>
        <OffthreadVideo
          src={staticFile("gri_intro.mp4")}
          style={{ width: "100%", height: "100%", objectFit: "cover" }}
        />
        <div
          style={{
            position: "absolute",
            top: 70,
            left: 40,
            display: "flex",
            gap: 14,
            flexWrap: "wrap",
            width: 1000,
          }}
        >
          <Chip text="🔊 ESCUCHA AL GRINCH" delay={10} />
        </div>
        <Caption lines={["DESPECHO", "A TODO PULMÓN"]} />
      </Sequence>

      {/* ===== S1 HOOK: bucle muteado ===== */}
      <Sequence from={360} durationInFrames={278}>
        <OffthreadVideo
          src={staticFile("gri_loop.mp4")}
          volume={0}
          startFrom={0}
          style={{ width: "100%", height: "100%", objectFit: "cover" }}
        />
        <div
          style={{
            position: "absolute",
            top: 70,
            left: 40,
            display: "flex",
            gap: 14,
            flexWrap: "wrap",
            width: 1000,
          }}
        >
          <Chip text="🎄 GRINCH CON GORRO DE SANTA" delay={10} />
        </div>
        <Caption lines={["TLALPUJAHUA,", "MICHOACÁN"]} />
        <Audio src={staticFile("gri_s1.mp3")} />
      </Sequence>

      {/* ===== S2 LO QUE CANTA: tarjeta sobre bucle ===== */}
      <Sequence from={638} durationInFrames={249}>
        <OffthreadVideo
          src={staticFile("gri_loop.mp4")}
          volume={0}
          startFrom={120}
          style={{ width: "100%", height: "100%", objectFit: "cover" }}
        />
        <div style={{ position: "absolute", top: 210, left: 40, right: 40 }}>
          <div
            style={{
              color: "#fff",
              fontSize: 62,
              fontWeight: 900,
              textAlign: "center",
              fontFamily: "Arial Black, sans-serif",
              textShadow: "0 4px 18px rgba(0,0,0,0.85)",
              marginBottom: 24,
            }}
          >
            ¿VILLANCICOS?
          </div>
          <div
            style={{
              background: "#fff",
              borderRadius: 28,
              padding: 36,
              margin: "0 20px 28px",
              boxShadow: "0 18px 50px rgba(0,0,0,0.5)",
              textAlign: "center",
            }}
          >
            <div style={{ fontSize: 54, fontWeight: 900, color: "#8b0000", lineHeight: 1.25 }}>
              NADA DE ESO:
              <br />
              PURO DESPECHO
            </div>
            <div style={{ fontSize: 34, fontWeight: 900, color: "#111", marginTop: 12, lineHeight: 1.35 }}>
              MICRÓFONO EN MANO…
              <br />
              Y TODA LA CUADRA GRABANDO
            </div>
          </div>
        </div>
        <Caption lines={["CANTA DESPECHO,", "NO VILLANCICOS"]} />
        <Audio src={staticFile("gri_s2.mp3")} />
      </Sequence>

      {/* ===== S3 EL GIRO: tarjeta sobre bucle ===== */}
      <Sequence from={887} durationInFrames={308}>
        <OffthreadVideo
          src={staticFile("gri_loop.mp4")}
          volume={0}
          startFrom={240}
          style={{ width: "100%", height: "100%", objectFit: "cover" }}
        />
        <div style={{ position: "absolute", top: 200, left: 40, right: 40 }}>
          <div
            style={{
              color: "#fff",
              fontSize: 56,
              fontWeight: 900,
              textAlign: "center",
              fontFamily: "Arial Black, sans-serif",
              textShadow: "0 4px 18px rgba(0,0,0,0.85)",
              marginBottom: 24,
            }}
          >
            EL PLOT TWIST…
          </div>
          <div
            style={{
              background: "#fff",
              borderRadius: 28,
              padding: 36,
              margin: "0 30px 28px",
              boxShadow: "0 18px 50px rgba(0,0,0,0.5)",
              textAlign: "center",
            }}
          >
            <div style={{ fontSize: 54, fontWeight: 900, color: "#8b0000", lineHeight: 1.25 }}>
              VIDEO DE OCT 2024
            </div>
            <div style={{ fontSize: 36, fontWeight: 900, color: "#111", marginTop: 12, lineHeight: 1.4 }}>
              VOLVIÓ A EXPLOTAR
              <br />
              EN DIC 2026
            </div>
          </div>
        </div>
        <Caption lines={["DOS AÑOS DESPUÉS…", "Y SIGUE PEGANDO"]} />
        <Audio src={staticFile("gri_s3.mp3")} />
      </Sequence>

      {/* ===== S4 CIERRE: foto fija — SIN créditos ===== */}
      <Sequence from={1195} durationInFrames={186}>
        <Img
          src={staticFile("gri_close.jpg")}
          style={{ width: "100%", height: "100%", objectFit: "cover" }}
        />
        <div
          style={{
            position: "absolute",
            left: 40,
            right: 40,
            bottom: 170,
            textAlign: "center",
          }}
        >
          <div style={{ color: "#fff", fontSize: 52, fontWeight: 900, textShadow: "0 4px 18px rgba(0,0,0,0.85)" }}>
            ¿VILLANCICO DE DESPECHO OFICIAL…
          </div>
          <div style={{ color: "#FFD400", fontSize: 40, fontWeight: 900, marginTop: 12, textShadow: "0 4px 18px rgba(0,0,0,0.85)" }}>
            DÉJALO EN LOS COMENTARIOS 👇
          </div>
        </div>
        <Audio src={staticFile("gri_s4.mp3")} />
      </Sequence>
    </AbsoluteFill>
  );
};
