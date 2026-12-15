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

// PAPRIKA DESENLACE — secuela mueble de $500. Voz Vos tierna. SIN créditos en pantalla.
// Original: TikTok @paprikalilith 7718527811572501768 (12 dic 2026, 133s, 720p).
// Intro: tramo exterior 2-15s CON audio (rompe el citatorio). Subtítulos propios del
// clip en y~1500-1610 (1920): mis elementos van arriba o con caption abajo (bottom 120).
// Fondo (bucle exterior) a brillo completo, sin overlay oscuro.
// intro: 0-390 | s1: 390-632 | s2: 632-936 | s3: 936-1260 | s4: 1260-1421
// Total: 1421 frames = 47.4 s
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
        bottom: 120,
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

export const PaprikaDesenlace: React.FC = () => {
  const { fps } = useVideoConfig();
  const frame = useCurrentFrame();
  void fps;
  void frame;
  return (
    <AbsoluteFill style={{ background: "#0a0a0a", fontFamily: "Arial, sans-serif" }}>
      {/* ===== INTRO: clip original CON audio (rompe el citatorio) ===== */}
      <Sequence from={0} durationInFrames={390}>
        <OffthreadVideo
          src={staticFile("pap_intro.mp4")}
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
          <Chip text="🔊 ESCÚCHALA" delay={10} />
        </div>
        <Caption lines={["WAR IS OVER…", "LA GUERRA SE TERMINÓ"]} />
      </Sequence>

      {/* ===== S1 HOOK: bucle exterior muteado ===== */}
      <Sequence from={390} durationInFrames={242}>
        <OffthreadVideo
          src={staticFile("pap_loop.mp4")}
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
          <Chip text="🐱 ¿SE ACUERDAN DEL MUEBLE DE $500?" delay={10} />
        </div>
        <Caption lines={["LA GUERRA…", "SE TERMINÓ"]} />
        <Audio src={staticFile("pap_s1.mp3")} />
      </Sequence>

      {/* ===== S2 LA CITA ADELANTADA: tarjeta sobre bucle ===== */}
      <Sequence from={632} durationInFrames={304}>
        <OffthreadVideo
          src={staticFile("pap_loop.mp4")}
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
            LA CITA ERA LEJOS…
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
              28 ENE 2027
              <br />
              → ADELANTADA
            </div>
            <div style={{ fontSize: 36, fontWeight: 900, color: "#111", marginTop: 12, lineHeight: 1.35 }}>
              LA EMPRESA LA CONTACTÓ
              <br />Y MOVIÓ TODO EL TRÁMITE
            </div>
          </div>
        </div>
        <Caption lines={["CITA ADELANTADA", "SIN ESPERAR A ENERO"]} />
        <Audio src={staticFile("pap_s2.mp3")} />
      </Sequence>

      {/* ===== S3 LOS HECHOS: tarjeta sobre bucle ===== */}
      <Sequence from={936} durationInFrames={324}>
        <OffthreadVideo
          src={staticFile("pap_loop.mp4")}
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
            ASÍ QUEDÓ…
          </div>
          <div
            style={{
              background: "#fff",
              borderRadius: 28,
              padding: 34,
              margin: "0 30px 28px",
              boxShadow: "0 18px 50px rgba(0,0,0,0.5)",
              textAlign: "center",
            }}
          >
            <div style={{ fontSize: 50, fontWeight: 900, color: "#8b0000", lineHeight: 1.3 }}>
              &lt;15 MIN → CONCILIACIÓN
              <br />
              ~3 HORAS TOTAL
            </div>
            <div style={{ fontSize: 34, fontWeight: 900, color: "#111", marginTop: 12, lineHeight: 1.4 }}>
              DEPÓSITO AL FIRMAR
              <br />
              CARTA DE RECOMENDACIÓN
              <br />
              MONTO: NO REVELADO
            </div>
          </div>
        </div>
        <Caption lines={["DEPÓSITO AL FIRMAR", "MONTO SIN REVELAR"]} />
        <Audio src={staticFile("pap_s3.mp3")} />
      </Sequence>

      {/* ===== S4 CIERRE: foto fija — SIN créditos ===== */}
      <Sequence from={1260} durationInFrames={161}>
        <Img
          src={staticFile("pap_torn.jpg")}
          style={{ width: "100%", height: "100%", objectFit: "cover" }}
        />
        <div
          style={{
            position: "absolute",
            top: 120,
            left: 40,
            right: 40,
            color: "#FFD400",
            fontSize: 64,
            fontWeight: 900,
            lineHeight: 1.1,
            fontFamily: "Arial Black, sans-serif",
            textShadow: "0 4px 18px rgba(0,0,0,0.85)",
          }}
        >
          ¿PERDONA INTERNET
          <br />A LA FARMACIA?
        </div>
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
            ¿GUERRA TERMINADA…?
          </div>
          <div style={{ color: "#FFD400", fontSize: 40, fontWeight: 900, marginTop: 12, textShadow: "0 4px 18px rgba(0,0,0,0.85)" }}>
            DÉJALO EN LOS COMENTARIOS 👇
          </div>
        </div>
        <Audio src={staticFile("pap_s4.mp3")} />
      </Sequence>
    </AbsoluteFill>
  );
};
