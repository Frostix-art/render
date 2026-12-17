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

// LADY PERFUMERIA — Xalapa, Veracruz. Voz Vos tierna. SIN creditos en pantalla.
// Fuente: reupload limpio del original de Patsy Cuamba (FB reel 1156545080700788).
// Intro 0-10s CON audio (el grito); texto quemado rosado ~10-22s EVITADO.
// Loop: 22-72s limpio. S3 usa el plano de la bolsa (55-72s). Todo sin declarar culpables.
// intro: 0-300 | s1: 300-585 | s2: 585-981 | s3: 981-1308 | s4: 1308-1613
// Total: 1613 frames = 53.8 s. Fondo a brillo completo, sin overlay.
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

export const LadyPerfumeria: React.FC = () => {
  const { fps } = useVideoConfig();
  const frame = useCurrentFrame();
  void fps;
  void frame;
  return (
    <AbsoluteFill style={{ background: "#0a0a0a", fontFamily: "Arial, sans-serif" }}>
      {/* ===== INTRO: clip original CON audio (el grito) ===== */}
      <Sequence from={0} durationInFrames={300}>
        <OffthreadVideo
          src={staticFile("per_intro.mp4")}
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
          <Chip text="🔊 ESCUCHA EL GRITO" delay={10} />
        </div>
        <Caption lines={['¡AY, NO ME PEGUES!']} />
      </Sequence>

      {/* ===== S1 HOOK ===== */}
      <Sequence from={300} durationInFrames={285}>
        <OffthreadVideo
          src={staticFile("per_loop.mp4")}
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
          <Chip text="💄 LADY PERFUMERÍA" delay={10} />
        </div>
        <Caption lines={["XALAPA,", "VERACRUZ"]} />
        <Audio src={staticFile("per_s1.mp3")} />
      </Sequence>

      {/* ===== S2 CONTEXTO: tarjeta sobre bucle ===== */}
      <Sequence from={585} durationInFrames={396}>
        <OffthreadVideo
          src={staticFile("per_loop.mp4")}
          volume={0}
          startFrom={300}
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
            SEGÚN LA EMPLEADA…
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
              HOJA EN BLANCO…
              <br />
              ¡Y SE NEGÓ A FIRMAR!
            </div>
            <div style={{ fontSize: 34, fontWeight: 900, color: "#111", marginTop: 12, lineHeight: 1.35 }}>
              PEDÍA EL PAGO DE SU SEMANA
              <br />
              TRAS SER DESPEDIDA
            </div>
          </div>
        </div>
        <Caption lines={["ELLA DICE QUE", "TIENE TODO GRABADO"]} />
        <Audio src={staticFile("per_s2.mp3")} />
      </Sequence>

      {/* ===== S3 LA BOLSA: plano original de la bolsa ===== */}
      <Sequence from={981} durationInFrames={327}>
        <OffthreadVideo
          src={staticFile("per_bag.mp4")}
          volume={0}
          startFrom={60}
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
          <Chip text="👜 ABRE SU BOLSA A CÁMARA" delay={10} />
        </div>
        <Caption lines={["SOLO TRAÍA", "$20 PARA EL PASAJE"]} />
        <Audio src={staticFile("per_s3.mp3")} />
      </Sequence>

      {/* ===== S4 CIERRE: foto fija — SIN creditos ===== */}
      <Sequence from={1308} durationInFrames={305}>
        <Img
          src={staticFile("per_still.jpg")}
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
            POR AHORA SOLO ESTÁ SU VERSIÓN…
          </div>
          <div style={{ color: "#FFD400", fontSize: 40, fontWeight: 900, marginTop: 12, textShadow: "0 4px 18px rgba(0,0,0,0.85)" }}>
            ¿A QUIÉN LE CREES? 👇
          </div>
        </div>
        <Audio src={staticFile("per_s4.mp3")} />
      </Sequence>
    </AbsoluteFill>
  );
};
