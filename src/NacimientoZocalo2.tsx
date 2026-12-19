import React from "react";
import {AbsoluteFill, OffthreadVideo, Sequence, spring, staticFile, useCurrentFrame} from "remotion";

const FPS = 30;
const pop = (frame: number, delay = 0) =>
  spring({frame: frame - delay, fps: FPS, config: {damping: 12, stiffness: 180}});

const Chip: React.FC<{text: string}> = ({text}) => {
  const frame = useCurrentFrame();
  return (
    <div style={{position: "absolute", top: 70, left: 40, background: "#FFD400", color: "#111", fontWeight: 900, fontSize: 46, padding: "14px 28px", borderRadius: 999, transform: `scale(${pop(frame, 8)})`, transformOrigin: "top left", boxShadow: "0 10px 30px rgba(0,0,0,.45)", fontFamily: "Arial Black, Arial, sans-serif", whiteSpace: "nowrap", textShadow: "none"}}>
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
// Duración = clip base (54.25 s -> 1628 frames @30fps). Sin bucles, sin overlay oscuro, sin créditos.
export const NacimientoZocalo2: React.FC = () => {
  return (
    <AbsoluteFill style={{background: "#000", fontFamily: "Arial, sans-serif"}}>
      <OffthreadVideo src={staticFile("nz2_clip.mp4")} style={{width: "100%", height: "100%", objectFit: "cover"}} />

      <Sequence from={0} durationInFrames={180}>
        <Chip text="EL NACIMIENTO TE MIRA" />
        <Caption lines={["FIGURAS GIGANTES", "OJOS QUE SE MUEVEN"]} />
      </Sequence>

      <Sequence from={180} durationInFrames={300}>
        <Chip text="NO ES PARANORMAL" />
        <Card title="Tradición + mecatrónica" body="Artesanos de Iztapalapa combinaron tradición con mecanismos mecatrónicos: por eso parece que te siguen con la mirada." />
      </Sequence>

      <Sequence from={480} durationInFrames={300}>
        <Chip text="HASTA SAN GABRIEL" />
        <Caption lines={["EXTIENDE LAS ALAS", "EN FUNCIONES NOCTURNAS"]} />
      </Sequence>

      <Sequence from={780} durationInFrames={360}>
        <Chip text="NIÑO DIOS DE MEDIA TONELADA" />
        <Card title="Cerca de media tonelada" body="El Niño Dios de la familia Gómez Reséndiz tiene ojos de cristal y pestañas de crin de becerro." />
      </Sequence>

      <Sequence from={1140} durationInFrames={270}>
        <Chip text="EN REDES LO COMPARAN…" />
        <Caption lines={["¿LA MUÑECA DE", "EL JUEGO DEL CALAMAR?"]} />
      </Sequence>

      <Sequence from={1410} durationInFrames={218}>
        <Chip text="¿LO VISITAS O PASAS?" />
        <Caption lines={["ZÓCALO", "HASTA EL 6 DE ENERO"]} />
      </Sequence>
    </AbsoluteFill>
  );
};
