import React from "react";
import {AbsoluteFill, OffthreadVideo, Sequence, spring, staticFile, useCurrentFrame} from "remotion";

const FPS = 30;
const pop = (frame: number, delay = 0) =>
  spring({frame: frame - delay, fps: FPS, config: {damping: 12, stiffness: 180}});

const Chip: React.FC<{text: string}> = ({text}) => {
  const frame = useCurrentFrame();
  return (
    <div style={{position: "absolute", top: 70, left: 40, background: "#FFD400", color: "#111", fontWeight: 900, fontSize: 46, padding: "14px 28px", borderRadius: 999, transform: `scale(${pop(frame, 8)})`, transformOrigin: "top left", boxShadow: "0 10px 30px rgba(0,0,0,.45)", fontFamily: "Arial Black, Arial, sans-serif", whiteSpace: "nowrap"}}>
      {text}
    </div>
  );
};

const Caption: React.FC<{lines: string[]}> = ({lines}) => {
  const frame = useCurrentFrame();
  return (
    <div style={{position: "absolute", left: 40, right: 40, bottom: 150, transform: `scale(${pop(frame)})`, transformOrigin: "bottom left"}}>
      {lines.map((l, i) => (
        <div key={i} style={{display: "table", background: "rgba(0,0,0,0.82)", color: "#fff", fontSize: 58, lineHeight: 1.15, fontWeight: 900, fontFamily: "Arial Black, Arial, sans-serif", padding: "8px 20px", marginBottom: 8, borderRadius: 12, textShadow: "0 3px 10px rgba(0,0,0,.8)"}}>
          {l}
        </div>
      ))}
    </div>
  );
};

const Card: React.FC<{title: string; body: string}> = ({title, body}) => {
  const frame = useCurrentFrame();
  return (
    <div style={{position: "absolute", left: 48, right: 48, bottom: 170, background: "#fff", color: "#111", borderRadius: 28, padding: "30px 36px", transform: `scale(${pop(frame)})`, transformOrigin: "bottom center", boxShadow: "0 18px 50px rgba(0,0,0,.5)", fontFamily: "Arial, sans-serif"}}>
      <div style={{fontSize: 52, fontWeight: 900, lineHeight: 1.1, marginBottom: 12}}>{title}</div>
      <div style={{fontSize: 46, fontWeight: 700, lineHeight: 1.25}}>{body}</div>
    </div>
  );
};

// Estilo nuevo: clip original completo con su audio, sin voz en off.
// Duración = clip base (51.08 s -> 1533 frames @30fps). Sin bucles, sin overlay oscuro, sin créditos.
export const DrSimiChona2: React.FC = () => {
  return (
    <AbsoluteFill style={{background: "#000", fontFamily: "Arial, sans-serif"}}>
      <OffthreadVideo src={staticFile("ds2_clip.mp4")} style={{width: "100%", height: "100%", objectFit: "cover"}} />

      <Sequence from={0} durationInFrames={210}>
        <Chip text="DR. SIMI BAILA LA CHONA" />
        <Caption lines={["11 DE DICIEMBRE", "ESTADIO GNP SEGUROS"]} />
      </Sequence>

      <Sequence from={210} durationInFrames={300}>
        <Chip text="INVITADO SORPRESA" />
        <Card title="No fue otro cantante…" body="En la última fecha de Bruno Mars en la Ciudad de México, el invitado sorpresa fue el Doctor Simi." />
      </Sequence>

      <Sequence from={510} durationInFrames={330}>
        <Chip text="CON DJ PEE WEE" />
        <Card title="Lentejuelas y bandera" body="Subió durante el set de DJ Pee Wee, el proyecto de Anderson .Paak, y bailó La Chona ondeando la bandera de México." />
      </Sequence>

      <Sequence from={840} durationInFrames={360}>
        <Chip text="DE PELUCHE A ESTRELLA" />
        <Caption lines={["ANTES LO AVENTABAN", "AHORA SE SUBE SOLO"]} />
      </Sequence>

      <Sequence from={1200} durationInFrames={333}>
        <Chip text="¿QUIÉN GANÓ LA NOCHE?" />
        <Caption lines={["¿LA CHONA DEL SIMI", "O BRUNO MARS? COMENTA"]} />
      </Sequence>
    </AbsoluteFill>
  );
};
