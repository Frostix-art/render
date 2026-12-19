import React from "react";
import {
  AbsoluteFill,
  OffthreadVideo,
  Sequence,
  spring,
  staticFile,
  useCurrentFrame,
} from "remotion";

// CERILLITO CON TERMINAL — ESTILO NUEVO (sin voz en off).
// Clip original limpio TikTok @riyo_yomira, 43.306s, 1080x1920, audio original.
// durationInFrames = round(43.306*30) = 1299. Sin bucles, sin overlay oscuro, sin creditos.
// Sin texto quemado en el clip; letreros diegeticos arriba (y<250), rostro centro,
// terminal/manos y~900-1300. Chip arriba, tarjetas abajo (sobre el mostrador),
// caption pills abajo (bottom 150).
const FPS = 30;

const pop = (frame: number, delay = 0) =>
  spring({ frame: frame - delay, fps: FPS, config: { damping: 12, stiffness: 180 } });

const Chip: React.FC<{ text: string }> = ({ text }) => {
  const frame = useCurrentFrame();
  return (
    <div
      style={{
        position: "absolute",
        top: 70,
        left: 40,
        background: "#FFD400",
        color: "#111",
        fontWeight: 900,
        fontSize: 44,
        padding: "14px 26px",
        borderRadius: 999,
        transform: `scale(${pop(frame, 10)})`,
        transformOrigin: "top left",
        boxShadow: "0 10px 30px rgba(0,0,0,0.45)",
        fontFamily: "Arial Black, sans-serif",
        whiteSpace: "nowrap",
      }}
    >
      {text}
    </div>
  );
};

const Caption: React.FC<{ lines: string[] }> = ({ lines }) => {
  const frame = useCurrentFrame();
  return (
    <div
      style={{
        position: "absolute",
        left: 40,
        right: 40,
        bottom: 150,
        transform: `scale(${pop(frame)})`,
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
            fontSize: 56,
            lineHeight: 1.15,
            fontWeight: 900,
            fontFamily: "Arial Black, sans-serif",
            padding: "8px 18px",
            marginBottom: 8,
            borderRadius: 12,
            textShadow: "0 2px 10px rgba(0,0,0,0.6)",
          }}
        >
          {l}
        </div>
      ))}
    </div>
  );
};

const Card: React.FC<{ title: string; body: string }> = ({ title, body }) => {
  const frame = useCurrentFrame();
  return (
    <div
      style={{
        position: "absolute",
        left: 60,
        right: 60,
        bottom: 350,
        background: "#fff",
        borderRadius: 28,
        padding: "30px 36px",
        boxShadow: "0 18px 50px rgba(0,0,0,0.5)",
        textAlign: "center",
        transform: `scale(${pop(frame)})`,
      }}
    >
      <div style={{ fontSize: 54, fontWeight: 900, color: "#8b0000", lineHeight: 1.2, fontFamily: "Arial Black, sans-serif" }}>
        {title}
      </div>
      <div style={{ fontSize: 44, fontWeight: 700, color: "#111", marginTop: 12, lineHeight: 1.3, fontFamily: "Arial, sans-serif" }}>
        {body}
      </div>
    </div>
  );
};

export const CerillitoTerminal2: React.FC = () => {
  return (
    <AbsoluteFill style={{ background: "#0a0a0a", fontFamily: "Arial, sans-serif" }}>
      {/* Clip original completo, con su audio. 0-1299 frames = 43.3s */}
      <OffthreadVideo
        src={staticFile("ct2_clip.mp4")}
        style={{ width: "100%", height: "100%", objectFit: "cover" }}
      />
      <Chip text="¿PROPINA CON TARJETA?" />

      {/* 0-8s: quien es */}
      <Sequence from={0} durationInFrames={240}>
        <Caption lines={["ALFREDO, 70 AÑOS", "EMPACA EN VERACRUZ"]} />
      </Sequence>

      {/* 8-16s: la terminal */}
      <Sequence from={240} durationInFrames={240}>
        <Card
          title="TERMINAL DE $89"
          body="Estuvo guardada casi un año: sus compañeros creían que era de juguete."
        />
        <Caption lines={["HASTA QUE UNA CAJERA", "LO EMPUJÓ A USARLA"]} />
      </Sequence>

      {/* 16-24s: el minimo */}
      <Sequence from={480} durationInFrames={240}>
        <Caption lines={["MÍNIMO: $10", "LE QUEDAN POCO MÁS DE $9"]} />
      </Sequence>

      {/* 24-32s: el giro */}
      <Sequence from={720} durationInFrames={240}>
        <Card
          title="PROPINA VOLUNTARIA"
          body="Él insiste: nadie está obligado a darla."
        />
        <Caption lines={["CON TARJETA…", "PERO SIN PRESIÓN"]} />
      </Sequence>

      {/* 32-43.3s: cierre */}
      <Sequence from={960} durationInFrames={339}>
        <Caption lines={["¿EFECTIVO O TERMINAL?", "ALFREDO VIVE EN EL FUTURO"]} />
      </Sequence>
    </AbsoluteFill>
  );
};
