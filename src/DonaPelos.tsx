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

// AGUINALDO DE TOMATES — Abarrotes "Dona Pelos", Cienega de Flores NL. Voz Vos tierna. SIN creditos.
// Fuente: original limpio del FB de la tienda (reel 1885307405811495, 13 dic 2026), sin texto quemado.
// Intro 0-20s CON audio (la broma hablada). Loop 20-60s. S3: revelacion (48-59.8s).
// intro: 0-600 | s1: 600-940 | s2: 940-1334 | s3: 1334-1660 | s4: 1660-1823
// Total: 1823 frames = 60.8 s. Fondo a brillo completo, sin overlay.
// Ojo layout: rostro al centro (y ~250-600); tarjeta S2 abajo sobre el mostrador (top 1180).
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

export const DonaPelos: React.FC = () => {
  const { fps } = useVideoConfig();
  const frame = useCurrentFrame();
  void fps;
  void frame;
  return (
    <AbsoluteFill style={{ background: "#0a0a0a", fontFamily: "Arial, sans-serif" }}>
      {/* ===== INTRO: clip original CON audio (la broma de la dueña) ===== */}
      <Sequence from={0} durationInFrames={600}>
        <OffthreadVideo
          src={staticFile("tom_intro.mp4")}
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
          <Chip text="🔊 ESCUCHA LA BROMA" delay={10} />
        </div>
        <Caption lines={["SU AGUINALDO…", "¿DE TOMATES?"]} />
      </Sequence>

      {/* ===== S1 HOOK ===== */}
      <Sequence from={600} durationInFrames={340}>
        <OffthreadVideo
          src={staticFile("tom_loop.mp4")}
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
          <Chip text="🍅 AGUINALDO DE TOMATES" delay={10} />
        </div>
        <Caption lines={["CIÉNEGA DE FLORES,", "NUEVO LEÓN"]} />
        <Audio src={staticFile("tom_s1.mp3")} />
      </Sequence>

      {/* ===== S2 EL CONTRASTE: tarjeta abajo sobre el mostrador ===== */}
      <Sequence from={940} durationInFrames={394}>
        <OffthreadVideo
          src={staticFile("tom_loop.mp4")}
          volume={0}
          startFrom={600}
          style={{ width: "100%", height: "100%", objectFit: "cover" }}
        />
        <div style={{ position: "absolute", top: 1180, left: 40, right: 40 }}>
          <div
            style={{
              background: "#fff",
              borderRadius: 28,
              padding: 32,
              margin: "0 20px 20px",
              boxShadow: "0 18px 50px rgba(0,0,0,0.5)",
              textAlign: "center",
            }}
          >
            <div style={{ fontSize: 48, fontWeight: 900, color: "#8b0000", lineHeight: 1.25 }}>
              A YARELI: PANTALLA DE 55"
            </div>
            <div style={{ fontSize: 36, fontWeight: 900, color: "#111", marginTop: 10, lineHeight: 1.35 }}>
              A ELLA: LA BROMA
              <br />
              DE LOS TOMATES
            </div>
          </div>
        </div>
        <Caption lines={["MISMA TIENDA,", "AGUINALDOS DISTINTOS"]} />
        <Audio src={staticFile("tom_s2.mp3")} />
      </Sequence>

      {/* ===== S3 LA REVELACION: clip original de la caja ===== */}
      <Sequence from={1334} durationInFrames={326}>
        <OffthreadVideo
          src={staticFile("tom_reveal.mp4")}
          volume={0}
          startFrom={30}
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
          <Chip text="🍅 TOMATES… ¡Y UN CHILE!" delay={10} />
        </div>
        <Caption lines={["ABRE LA CAJA…", "¡Y CARCAJADA!"]} />
        <Audio src={staticFile("tom_s3.mp3")} />
      </Sequence>

      {/* ===== S4 CIERRE: foto fija — SIN creditos ===== */}
      <Sequence from={1660} durationInFrames={163}>
        <Img
          src={staticFile("tom_still.jpg")}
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
            ¿TEAM PANTALLA O TEAM TOMATES?
          </div>
          <div style={{ color: "#FFD400", fontSize: 40, fontWeight: 900, marginTop: 12, textShadow: "0 4px 18px rgba(0,0,0,0.85)" }}>
            DÉJALO EN LOS COMENTARIOS 👇
          </div>
        </div>
        <Audio src={staticFile("tom_s4.mp3")} />
      </Sequence>
    </AbsoluteFill>
  );
};
