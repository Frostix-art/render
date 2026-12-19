import React from "react";
import {
  AbsoluteFill,
  OffthreadVideo,
  Sequence,
  spring,
  staticFile,
  useCurrentFrame,
} from "remotion";

// LORD ITALIANO — ESTILO NUEVO (sin voz en off).
// Repost limpio recortado 720x1280: tramo en color 5.4-32.7s del repost
// (sin intro B/N 0-5.4s ni captura del tuit desde ~32.8s), audio original.
// durationInFrames = round(27.3*30) = 819. Sin bucles, sin overlay oscuro, sin creditos.
// Identidad/nacionalidad sin confirmar; no se declara culpable a nadie.
// Sin texto quemado en el tramo; rostro mitad superior, puerta de la camioneta
// mitad inferior (zona libre para tarjetas/captions). Placa visible ~2.6-4.6s
// al centro: nuestros elementos van arriba (chip) y abajo (tarjeta/caption).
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

export const LordItaliano2: React.FC = () => {
  return (
    <AbsoluteFill style={{ background: "#0a0a0a", fontFamily: "Arial, sans-serif" }}>
      {/* Clip recortado completo, con su audio. 0-819 frames = 27.3s */}
      <OffthreadVideo
        src={staticFile("li2_clip.mp4")}
        style={{ width: "100%", height: "100%", objectFit: "cover" }}
      />
      <Chip text="¿LORD ITALIANO… O INVENTADO?" />

      {/* 0-7s: la camioneta sobre la ciclovia */}
      <Sequence from={0} durationInFrames={210}>
        <Caption lines={["CAMIONETA SOBRE", "LA CICLOVÍA DE POLANCO"]} />
      </Sequence>

      {/* 7-14s: su alegato */}
      <Sequence from={210} durationInFrames={210}>
        <Card
          title="DIJO QUE ERA DEL GOBIERNO"
          body="Al pedirle que se moviera, mezcló español e italiano."
        />
        <Caption lines={["¿SE MUEVE…", "O NO SE MUEVE?"]} />
      </Sequence>

      {/* 14-20s: viral, identidad sin confirmar */}
      <Sequence from={420} durationInFrames={180}>
        <Caption lines={["VIRAL EL 14 DE DICIEMBRE", "IDENTIDAD SIN CONFIRMAR"]} />
      </Sequence>

      {/* 20-27.3s: el giro de la embajada + cierre */}
      <Sequence from={600} durationInFrames={219}>
        <Card
          title="LA EMBAJADA RESPONDIÓ"
          body="“No lo conocemos y, sin duda, no trabaja para nosotros.”"
        />
        <Caption lines={["¿LORD ITALIANO…", "O LORD INVENTADO?"]} />
      </Sequence>
    </AbsoluteFill>
  );
};
