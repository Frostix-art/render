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

// ARBOL LEGORRETA DEL PAPALOTE — CDMX. Voz Vos tierna. SIN creditos en pantalla.
// Fuente: Radio Disney @radiodisneymx reel DgynVd0IevY (encendido 10 dic 2026).
// Loop: plano amplio del arbol encendido (24-33s del original) x4, sin texto quemado.
// intro: 0-120 | s1: 120-403 | s2: 403-756 | s3: 756-1046 | s4: 1046-1209
// Total: 1209 frames = 40.3 s. Fondo a brillo completo, sin overlay.
// Ojo layout: el arbol ocupa el centro (y ~450-1750); chips arriba (top 70)
// y tarjetas arriba (top 110, sobre el techo) para no tapar la estructura.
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

export const PapaloteArbol: React.FC = () => {
  const { fps } = useVideoConfig();
  const frame = useCurrentFrame();
  void fps;
  void frame;
  return (
    <AbsoluteFill style={{ background: "#0a0a0a", fontFamily: "Arial, sans-serif" }}>
      {/* ===== INTRO: el arbol morado completo ===== */}
      <Sequence from={0} durationInFrames={120}>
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
          <Chip text="🎄 ¿Y EL ÁRBOL?" delay={10} />
        </div>
        <Caption lines={["80 PRISMAS", "MORADOS"]} />
      </Sequence>

      {/* ===== S1 HOOK ===== */}
      <Sequence from={120} durationInFrames={283}>
        <OffthreadVideo
          src={staticFile("pap_loop.mp4")}
          volume={0}
          startFrom={120}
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
          <Chip text="🎄 ÁRBOL LEGORRETA" delay={10} />
        </div>
        <Caption lines={["PAPALOTE,", "CDMX"]} />
        <Audio src={staticFile("pap_s1.mp3")} />
      </Sequence>

      {/* ===== S2 EL CONCEPTO: tarjeta sobre el techo ===== */}
      <Sequence from={403} durationInFrames={353}>
        <OffthreadVideo
          src={staticFile("pap_loop.mp4")}
          volume={0}
          startFrom={403}
          style={{ width: "100%", height: "100%", objectFit: "cover" }}
        />
        <div style={{ position: "absolute", top: 150, left: 40, right: 40 }}>
          <div
            style={{
              background: "#fff",
              borderRadius: 28,
              padding: 32,
              margin: "0 20px 28px",
              boxShadow: "0 18px 50px rgba(0,0,0,0.5)",
              textAlign: "center",
            }}
          >
            <div style={{ fontSize: 50, fontWeight: 900, color: "#6a1bb0", lineHeight: 1.25 }}>
              DE CERCA: PRISMAS
              <br />
              DE LEJOS: UN PINO
            </div>
            <div style={{ fontSize: 34, fontWeight: 900, color: "#111", marginTop: 12, lineHeight: 1.35 }}>
              VÍCTOR LEGORRETA + COMEX
              <br />
              33 ANIVERSARIO DEL MUSEO
            </div>
          </div>
        </div>
        <Caption lines={["MORADO SANTA FE,", "SIN ESFERAS"]} />
        <Audio src={staticFile("pap_s2.mp3")} />
      </Sequence>

      {/* ===== S3 LA POLEMICA: tarjeta sobre el techo ===== */}
      <Sequence from={756} durationInFrames={290}>
        <OffthreadVideo
          src={staticFile("pap_loop.mp4")}
          volume={0}
          startFrom={756}
          style={{ width: "100%", height: "100%", objectFit: "cover" }}
        />
        <div style={{ position: "absolute", top: 150, left: 40, right: 40 }}>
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
            EN REDES DIJERON…
          </div>
          <div
            style={{
              background: "#fff",
              borderRadius: 28,
              padding: 32,
              margin: "0 30px 28px",
              boxShadow: "0 18px 50px rgba(0,0,0,0.5)",
              textAlign: "center",
            }}
          >
            <div style={{ fontSize: 54, fontWeight: 900, color: "#8b0000", lineHeight: 1.25 }}>
              "¿Y EL ÁRBOL?"
            </div>
            <div style={{ fontSize: 36, fontWeight: 900, color: "#111", marginTop: 12, lineHeight: 1.4 }}>
              "AUNQUE SEA…
              <br />
              ¡UN MOÑO!"
            </div>
          </div>
        </div>
        <Caption lines={["SIN ESTALLIDO", "DE LUCES"]} />
        <Audio src={staticFile("pap_s3.mp3")} />
      </Sequence>

      {/* ===== S4 CIERRE: foto fija — SIN creditos ===== */}
      <Sequence from={1046} durationInFrames={163}>
        <Img
          src={staticFile("pap_still.jpg")}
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
          <Chip text="🎄 ¿ARTE O LE FALTÓ EL MOÑO?" delay={10} />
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
            SIGUE HASTA MEDIADOS DE ENERO…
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
