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

// BURRITO SABANERO DE CANCUN — se cayo otra vez (15 dic 2026). Voz Vos tierna. SIN creditos.
// Fuentes: de pie IG @podercancun Dg042d_PwZA (limpio); caida FB Cancun 1226721869679111
// (nocturno/borroso, subtitulo superior recortado con crop top 100px en bur_fall.mp4).
// intro: 0-150 | s1: 150-377 | s2: 377-751 | s3: 751-1085 | s4: 1085-1285
// Total: 1285 frames = 42.8 s. Fondo a brillo completo, sin overlay.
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

export const BurritoSabanero: React.FC = () => {
  const { fps } = useVideoConfig();
  const frame = useCurrentFrame();
  void fps;
  void frame;
  return (
    <AbsoluteFill style={{ background: "#0a0a0a", fontFamily: "Arial, sans-serif" }}>
      {/* ===== INTRO: el burrito de pie, de noche ===== */}
      <Sequence from={0} durationInFrames={150}>
        <OffthreadVideo
          src={staticFile("bur_loop.mp4")}
          volume={0}
          startFrom={300}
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
          <Chip text="🫏 ¡SE CAYÓ OTRA VEZ!" delay={10} />
        </div>
        <Caption lines={["CANCÚN,", "QUINTANA ROO"]} />
      </Sequence>

      {/* ===== S1 HOOK ===== */}
      <Sequence from={150} durationInFrames={227}>
        <OffthreadVideo
          src={staticFile("bur_loop.mp4")}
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
          <Chip text="🫏 DOS BURRITOS GIGANTES" delay={10} />
        </div>
        <Caption lines={["UNO TERMINÓ", "EN EL SUELO"]} />
        <Audio src={staticFile("bur_s1.mp3")} />
      </Sequence>

      {/* ===== S2 EL ANTECEDENTE: tarjeta sobre bucle ===== */}
      <Sequence from={377} durationInFrames={374}>
        <OffthreadVideo
          src={staticFile("bur_loop.mp4")}
          volume={0}
          startFrom={450}
          style={{ width: "100%", height: "100%", objectFit: "cover" }}
        />
        <div style={{ position: "absolute", top: 110, left: 40, right: 40 }}>
          <div
            style={{
              color: "#fff",
              fontSize: 52,
              fontWeight: 900,
              textAlign: "center",
              fontFamily: "Arial Black, sans-serif",
              textShadow: "0 4px 18px rgba(0,0,0,0.85)",
              marginBottom: 24,
            }}
          >
            YA HABÍA PASADO EN 2023…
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
            <div style={{ fontSize: 50, fontWeight: 900, color: "#8b0000", lineHeight: 1.25 }}>
              SE DESPLOMÓ
              <br />
              EN MENOS DE 1 DÍA
            </div>
            <div style={{ fontSize: 34, fontWeight: 900, color: "#111", marginTop: 12, lineHeight: 1.35 }}>
              ESTE AÑO VOLVIERON POR PARTIDA DOBLE…
              <br />
              "EL HIJO", DECÍAN LOS MEMES
            </div>
          </div>
        </div>
        <Caption lines={["REPITE LA", "HISTORIA"]} />
        <Audio src={staticFile("bur_s2.mp3")} />
      </Sequence>

      {/* ===== S3 LA CAIDA: clip de la caida (recortado arriba) ===== */}
      <Sequence from={751} durationInFrames={334}>
        <OffthreadVideo
          src={staticFile("bur_fall.mp4")}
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
          <Chip text="🌧️ LLUVIA Y VIENTO FUERTE" delay={10} />
        </div>
        <Caption lines={["15 DE DICIEMBRE:", "OTRA VEZ EN EL SUELO"]} />
        <Audio src={staticFile("bur_s3.mp3")} />
      </Sequence>

      {/* ===== S4 CIERRE: foto fija — SIN creditos ===== */}
      <Sequence from={1085} durationInFrames={200}>
        <Img
          src={staticFile("bur_still.jpg")}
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
            ¿TRADICIÓN DE CAERSE…?
          </div>
          <div style={{ color: "#FFD400", fontSize: 40, fontWeight: 900, marginTop: 12, textShadow: "0 4px 18px rgba(0,0,0,0.85)" }}>
            DÉJALO EN LOS COMENTARIOS 👇
          </div>
        </div>
        <Audio src={staticFile("bur_s4.mp3")} />
      </Sequence>
    </AbsoluteFill>
  );
};
