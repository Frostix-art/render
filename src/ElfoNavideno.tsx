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

// ELFO NAVIDEÑO DE CIUDAD JUÁREZ — V2. Voz Vos tierna, SIN créditos.
// Original: TikTok @andreadluyz 7714163771677199630 (30 nov, 7.4s,
// HEVC 576x1026, 4.9M vistas). Cámara B/N limpia, sin banners.
// Texto propio de la creadora medido con detector (píxeles >235):
// x 52-630, y 722-825 en 1080x1920 -> lo nuestro fuera de y 680-870.
// Marca de hora de la cámara arriba-izquierda (y<60): chips a top 90.
// Giro S5: seguimiento @andreadluyz 7715188949127318814 (creadora en
// auto, t=2-15s); sticker de comentario x 81-548, y 327-604: chips a
// top 70 y tarjeta a top 1150, sin choque. El seguimiento 7714674154737323294
// NO se usó (protagoniza un niño).
// el_loop = original en bucle 10x (74s, sin audio, 900k, 8.2MB).
// s1 0-276 | s2 276-660 | s3 660-995 | s4 995-1318 | s5 1318-1696 | s6 1696-2016
// Total 2016 frames = 67.2s. Posesión NUNCA afirmada como hecho.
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

const ChipsRow: React.FC<{ chips: { text: string; bg?: string }[]; top?: number }> = ({
  chips,
  top = 90,
}) => (
  <div
    style={{
      position: "absolute",
      top,
      left: 40,
      display: "flex",
      gap: 14,
      flexWrap: "wrap",
      width: 1000,
    }}
  >
    {chips.map((c, i) => (
      <Chip key={i} text={c.text} bg={c.bg} delay={10 + i * 30} />
    ))}
  </div>
);

const Card: React.FC<{
  top: number;
  kicker: string;
  kickerColor: string;
  title: React.ReactNode;
  foot: string;
}> = ({ top, kicker, kickerColor, title, foot }) => (
  <div style={{ position: "absolute", top, left: 40, right: 40 }}>
    <div
      style={{
        background: "#fff",
        borderRadius: 28,
        padding: 36,
        margin: "0 20px",
        boxShadow: "0 18px 50px rgba(0,0,0,0.5)",
        textAlign: "center",
      }}
    >
      <div
        style={{
          fontSize: 48,
          fontWeight: 900,
          color: kickerColor,
          fontFamily: "Arial Black, sans-serif",
          marginBottom: 16,
        }}
      >
        {kicker}
      </div>
      <div style={{ fontSize: 54, fontWeight: 900, color: "#111", lineHeight: 1.25 }}>
        {title}
      </div>
      <div
        style={{
          fontSize: 40,
          fontWeight: 900,
          color: "#555",
          marginTop: 16,
          fontFamily: "Arial Black, sans-serif",
        }}
      >
        {foot}
      </div>
    </div>
  </div>
);

const gradient =
  "linear-gradient(to top, rgba(0,0,0,0.9) 0%, rgba(0,0,0,0.15) 55%, rgba(0,0,0,0.55) 100%)";
const cardGradient =
  "linear-gradient(to top, rgba(0,0,0,0.9) 0%, rgba(0,0,0,0.35) 50%, rgba(0,0,0,0.6) 100%)";
const videoStyle: React.CSSProperties = {
  width: "100%",
  height: "100%",
  objectFit: "cover",
};

export const ElfoNavideno: React.FC = () => {
  const { fps } = useVideoConfig();
  const frame = useCurrentFrame();
  void fps;
  void frame;
  return (
    <AbsoluteFill style={{ background: "#0a0a0a", fontFamily: "Arial, sans-serif" }}>
      <Sequence from={0} durationInFrames={276}>
        <OffthreadVideo src={staticFile("el_loop.mp4")} volume={0} style={videoStyle} />
        <AbsoluteFill style={{ background: gradient }} />
        <ChipsRow chips={[{ text: "🎄 ELFO NAVIDEÑO" }, { text: "3 HORAS", bg: "#fff" }]} />
        <Caption lines={["SE MOVIÓ SOLO"]} />
        <Audio src={staticFile("el_s1.mp3")} />
      </Sequence>
      <Sequence from={276} durationInFrames={384}>
        <OffthreadVideo src={staticFile("el_loop.mp4")} volume={0} startFrom={276} style={videoStyle} />
        <AbsoluteFill style={{ background: gradient }} />
        <ChipsRow chips={[{ text: "📍 CD. JUÁREZ" }, { text: "CÁMARA DE SEGURIDAD", bg: "#fff" }]} />
        <Caption lines={["QUEDÓ GUINDADO"]} />
        <Audio src={staticFile("el_s2.mp3")} />
      </Sequence>
      <Sequence from={660} durationInFrames={335}>
        <OffthreadVideo src={staticFile("el_loop.mp4")} volume={0} startFrom={660} style={videoStyle} />
        <AbsoluteFill style={{ background: cardGradient }} />
        <ChipsRow chips={[{ text: "📱 TIKTOK" }, { text: "4.9M VISTAS", bg: "#fff" }]} />
        <Card
          top={920}
          kicker="“NO LLEVA NI 3 HORAS”"
          kickerColor="#B3541E"
          title={<>“YA ESTÁ<br />REBELDE”</>}
          foot="LA FRASE DE LA DUEÑA"
        />
        <Caption lines={["CASI 5 MILLONES"]} />
        <Audio src={staticFile("el_s3.mp3")} />
      </Sequence>
      <Sequence from={995} durationInFrames={323}>
        <OffthreadVideo src={staticFile("el_loop.mp4")} volume={0} startFrom={995} style={videoStyle} />
        <AbsoluteFill style={{ background: cardGradient }} />
        <ChipsRow chips={[{ text: "💬 EL DEBATE" }]} />
        <Card
          top={920}
          kicker="¿CINTA O AIRE?"
          kickerColor="#1E6FB3"
          title={<>INTERNET SE<br />PARTIÓ EN DOS</>}
          foot="OTROS NO DORMÍAN TRANQUILOS"
        />
        <Caption lines={["NI DE BROMA"]} />
        <Audio src={staticFile("el_s4.mp3")} />
      </Sequence>
      <Sequence from={1318} durationInFrames={378}>
        <OffthreadVideo src={staticFile("el_q.mp4")} volume={0} style={videoStyle} />
        <AbsoluteFill style={{ background: cardGradient }} />
        <ChipsRow top={70} chips={[{ text: "🔥 LO QUEMÓ" }, { text: "A LA BASURA", bg: "#fff" }]} />
        <Card
          top={1150}
          kicker="EL GIRO"
          kickerColor="#C0392B"
          title={<>LO QUEMÓ Y LO<br />TIRÓ A LA BASURA</>}
          foot="ELLA MISMA LO CONTÓ"
        />
        <Caption lines={["TERMINÓ EN LA HOGUERA"]} />
        <Audio src={staticFile("el_s5.mp3")} />
      </Sequence>
      <Sequence from={1696} durationInFrames={320}>
        <Img src={staticFile("el_still.jpg")} style={videoStyle} />
        <AbsoluteFill style={{ background: cardGradient }} />
        <ChipsRow chips={[{ text: "🎄 SIN EXPLICACIÓN" }]} />
        <Card
          top={920}
          kicker="SIN EVIDENCIA PARANORMAL"
          kickerColor="#555"
          title={<>¿CINTA FLOJA O<br />ELFO POSEÍDO?</>}
          foot="TÚ DECIDES ESTA NAVIDAD"
        />
        <Caption lines={["¿DUERMES TRANQUILO?"]} />
        <Audio src={staticFile("el_s6.mp3")} />
      </Sequence>
    </AbsoluteFill>
  );
};
