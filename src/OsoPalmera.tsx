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

// OSO EN LA PALMERA — Salinas Victoria, NL. Voz Vos tierna. SIN créditos en pantalla.
// Fuente: repost @neoleonesesmx con franja azul superior recortada (oso_clean 576x660, 540p).
// intro: 0-120 | s1: 120-410 | s2: 410-715 | s3: 715-1023 | s4: 1023-1191
// Total: 1191 frames = 39.7 s. Fondo a brillo completo, sin overlay.
// Ojo layout: el oso queda en y ~290-870 del lienzo 1080x1920; chips arriba (top 70)
// y tarjetas desde top 980 para no taparlo.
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

export const OsoPalmera: React.FC = () => {
  const { fps } = useVideoConfig();
  const frame = useCurrentFrame();
  void fps;
  void frame;
  return (
    <AbsoluteFill style={{ background: "#0a0a0a", fontFamily: "Arial, sans-serif" }}>
      {/* ===== INTRO: el oso en lo alto de la palmera ===== */}
      <Sequence from={0} durationInFrames={120}>
        <OffthreadVideo
          src={staticFile("oso_loop.mp4")}
          volume={0}
          startFrom={270}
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
          <Chip text="🐻 ¿UN OSO EN LA PALMERA?" delay={10} />
        </div>
        <Caption lines={["EN LO MÁS ALTO", "DE LA PALMERA"]} />
      </Sequence>

      {/* ===== S1 HOOK ===== */}
      <Sequence from={120} durationInFrames={290}>
        <OffthreadVideo
          src={staticFile("oso_loop.mp4")}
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
          <Chip text="🐻 OSO VIGILANTE" delay={10} />
        </div>
        <Caption lines={["SALINAS VICTORIA,", "NUEVO LEÓN"]} />
        <Audio src={staticFile("oso_s1.mp3")} />
      </Sequence>

      {/* ===== S2 EL MENSAJE: tarjeta sobre bucle ===== */}
      <Sequence from={410} durationInFrames={305}>
        <OffthreadVideo
          src={staticFile("oso_loop.mp4")}
          volume={0}
          startFrom={150}
          style={{ width: "100%", height: "100%", objectFit: "cover" }}
        />
        <div style={{ position: "absolute", top: 980, left: 40, right: 40 }}>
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
              "TENEMOS UN OSITO
              <br />
              DE VIGILANTE"
            </div>
            <div style={{ fontSize: 34, fontWeight: 900, color: "#111", marginTop: 12, lineHeight: 1.35 }}>
              TOMEN PRECAUCIONES
            </div>
          </div>
        </div>
        <Caption lines={["EL MENSAJE QUE", "CORRIÓ POR EL PARQUE"]} />
        <Audio src={staticFile("oso_s2.mp3")} />
      </Sequence>

      {/* ===== S3 EL GIRO: tarjeta sobre bucle ===== */}
      <Sequence from={715} durationInFrames={308}>
        <OffthreadVideo
          src={staticFile("oso_loop.mp4")}
          volume={0}
          startFrom={330}
          style={{ width: "100%", height: "100%", objectFit: "cover" }}
        />
        <div style={{ position: "absolute", top: 980, left: 40, right: 40 }}>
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
            ¿Y CUÁNTO DURÓ AHÍ ARRIBA?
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
              CERCA DE 1 HORA
            </div>
            <div style={{ fontSize: 36, fontWeight: 900, color: "#111", marginTop: 12, lineHeight: 1.4 }}>
              BAJÓ POR SU CUENTA
              <br />Y SE ALEJÓ
            </div>
          </div>
        </div>
        <Caption lines={["UNA HORA DE", "VIGILANTE"]} />
        <Audio src={staticFile("oso_s3.mp3")} />
      </Sequence>

      {/* ===== S4 CIERRE: foto fija — SIN créditos ===== */}
      <Sequence from={1023} durationInFrames={168}>
        <Img
          src={staticFile("oso_still.jpg")}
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
          <Chip text="🐻 ¿VIGILANTE O CON MIEDO?" delay={10} />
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
            ¿OFICIAL O LE DIO MIEDO BAJAR?
          </div>
          <div style={{ color: "#FFD400", fontSize: 40, fontWeight: 900, marginTop: 12, textShadow: "0 4px 18px rgba(0,0,0,0.85)" }}>
            DÉJALO EN LOS COMENTARIOS 👇
          </div>
        </div>
        <Audio src={staticFile("oso_s4.mp3")} />
      </Sequence>
    </AbsoluteFill>
  );
};
