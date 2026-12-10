import React from "react";
import {
  AbsoluteFill,
  Audio,
  Img,
  OffthreadVideo,
  Sequence,
  interpolate,
  spring,
  staticFile,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";

// LORD NOCHEBUENA — video de prueba estilo V2. Voz Vos tierna.
// s1: 0-220 (6.71s) | s2: 220-601 (12.09s) | s3: 601-871 (8.39s)
// s4: 871-1458 (18.96s) | s5: 1458-1892 (13.84s) | s6: 1892-2134 (7.44s)
// Total: 2134 frames = 71.1 s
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

const MemeCard: React.FC = () => {
  const frame = useCurrentFrame();
  return (
    <div
      style={{
        position: "absolute",
        top: 190,
        left: 260,
        width: 560,
        transform: `scale(${pop(frame, FPS, 10)})`,
      }}
    >
      <Img
        src={staticFile("meme.jpg")}
        style={{ width: 560, height: 700, objectFit: "cover", borderRadius: 24, boxShadow: "0 18px 50px rgba(0,0,0,0.6)" }}
      />
    </div>
  );
};

export const LordNochebuena: React.FC = () => {
  const { fps } = useVideoConfig();
  const frame = useCurrentFrame();
  void fps;
  void frame;
  return (
    <AbsoluteFill style={{ background: "#0a0a0a", fontFamily: "Arial, sans-serif" }}>
      {/* ===== S1 HOOK: clip original muteado ===== */}
      <Sequence from={0} durationInFrames={220}>
        <OffthreadVideo
          src={staticFile("lord.mp4")}
          volume={0}
          style={{ width: "100%", height: "100%", objectFit: "cover" }}
        />
        <AbsoluteFill
          style={{
            background:
              "linear-gradient(to top, rgba(0,0,0,0.9) 0%, rgba(0,0,0,0.15) 55%, rgba(0,0,0,0.55) 100%)",
          }}
        />
        <div style={{ position: "absolute", top: 90, left: 40, right: 40 }}>
          <div
            style={{
              color: "#FFD400",
              fontSize: 46,
              fontWeight: 900,
              fontFamily: "Arial Black, sans-serif",
            }}
          >
            ¿UNA FLOR TE PUEDE COSTAR
          </div>
          <div
            style={{
              color: "#fff",
              fontSize: 72,
              fontWeight: 900,
              lineHeight: 1.05,
              fontFamily: "Arial Black, sans-serif",
            }}
          >
            CASI $5,000
            <br />
            PESOS?
          </div>
        </div>
        <Caption lines={["EN REFORMA, SÍ 🌺", "Y TODO POR UNA NOCHEBUENA"]} />
        <Audio src={staticFile("ln_s1.mp3")} />
      </Sequence>

      {/* ===== S2 CONTEXTO: clip en bucle continúa ===== */}
      <Sequence from={220} durationInFrames={381}>
        <OffthreadVideo
          src={staticFile("lord_loop.mp4")}
          volume={0}
          startFrom={210}
          style={{ width: "100%", height: "100%", objectFit: "cover" }}
        />
        <AbsoluteFill
          style={{
            background:
              "linear-gradient(to top, rgba(0,0,0,0.92) 0%, rgba(0,0,0,0.1) 50%, rgba(0,0,0,0.5) 100%)",
          }}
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
          <Chip text="26 NOV 2026" delay={10} />
          <Chip text="PASEO DE LA REFORMA" bg="#fff" delay={40} />
          <Chip text="SEMÁFORO EN ROJO 🚦" delay={80} />
        </div>
        <div
          style={{
            position: "absolute",
            top: 300,
            left: 40,
            color: "#FFD400",
            fontSize: 64,
            fontWeight: 900,
            fontFamily: "Arial Black, sans-serif",
          }}
        >
          @rix.cordero
          <div style={{ color: "#fff", fontSize: 44 }}>LOS GRABÓ DESDE SU CARRO 📱</div>
        </div>
        <Caption lines={["SE AGACHARON POR LA FLOR…", "Y EL VIDEO EXPLOTÓ 💥"]} />
        <Audio src={staticFile("ln_s2.mp3")} />
      </Sequence>

      {/* ===== S3 EL APODO: bucle detrás + meme como tarjeta ===== */}
      <Sequence from={601} durationInFrames={270}>
        <OffthreadVideo
          src={staticFile("lord_loop.mp4")}
          volume={0}
          startFrom={591}
          style={{ width: "100%", height: "100%", objectFit: "cover" }}
        />
        <AbsoluteFill
          style={{
            background:
              "linear-gradient(to top, rgba(0,0,0,0.9) 0%, rgba(0,0,0,0.35) 50%, rgba(0,0,0,0.6) 100%)",
          }}
        />
        <div
          style={{
            position: "absolute",
            top: 70,
            left: 40,
            right: 40,
            textAlign: "center",
            color: "#fff",
            fontSize: 58,
            fontWeight: 900,
            fontFamily: "Arial Black, sans-serif",
          }}
        >
          INTERNET NO PERDONÓ 😱
        </div>
        <MemeCard />
        <Caption lines={["LORD NOCHEBUENA 👑", "EL GRINCH DE LA NAVIDAD 🎄"]} />
        <Audio src={staticFile("ln_s3.mp3")} />
      </Sequence>

      {/* ===== S4 LA MULTA: bucle detrás + tarjeta de la sanción ===== */}
      <Sequence from={871} durationInFrames={587}>
        <OffthreadVideo
          src={staticFile("lord_loop.mp4")}
          volume={0}
          startFrom={861}
          style={{ width: "100%", height: "100%", objectFit: "cover" }}
        />
        <AbsoluteFill
          style={{
            background:
              "linear-gradient(to top, rgba(0,0,0,0.88) 0%, rgba(0,0,0,0.45) 50%, rgba(0,0,0,0.65) 100%)",
          }}
        />
        <div
          style={{
            position: "absolute",
            top: 90,
            left: 40,
            right: 40,
          }}
        >
          <div
            style={{
              color: "#fff",
              fontSize: 60,
              fontWeight: 900,
              textAlign: "center",
              fontFamily: "Arial Black, sans-serif",
              marginBottom: 8,
            }}
          >
            Y NO ES BROMA…
          </div>
          <div
            style={{
              color: "#FFD400",
              fontSize: 36,
              fontWeight: 900,
              textAlign: "center",
              marginBottom: 36,
            }}
          >
            LEY DE CULTURA CÍVICA CDMX · INFRACCIÓN TIPO B
          </div>
          <div
            style={{
              background: "#fff",
              borderRadius: 28,
              padding: 36,
              margin: "0 40px 28px",
              boxShadow: "0 18px 50px rgba(0,0,0,0.5)",
              textAlign: "center",
            }}
          >
            <div style={{ fontSize: 100, fontWeight: 900, color: "#8b0000", lineHeight: 1 }}>
              $4,692
            </div>
            <div style={{ fontSize: 36, fontWeight: 900, color: "#111" }}>
              MULTA MÁXIMA · 11 A 40 UMAs
            </div>
            <div style={{ fontSize: 34, color: "#333", marginTop: 10, lineHeight: 1.4 }}>
              Arresto de 13 a 24 horas
              <br />
              o trabajo comunitario de 6 a 12 horas
            </div>
          </div>
          <div
            style={{
              color: "#FFD400",
              fontSize: 44,
              fontWeight: 900,
              textAlign: "center",
              fontFamily: "Arial Black, sans-serif",
            }}
          >
            Y COMO ERAN DOS… ¡MÁXIMA PARA CADA UNO! 😱
          </div>
        </div>
        <Audio src={staticFile("ln_s4.mp3")} />
      </Sequence>

      {/* ===== S5 LA PARODIA: sketch de Aarón Alba muteado ===== */}
      <Sequence from={1458} durationInFrames={434}>
        <OffthreadVideo
          src={staticFile("parody.mp4")}
          volume={0}
          style={{ width: "100%", height: "100%", objectFit: "cover" }}
        />
        <AbsoluteFill
          style={{
            background:
              "linear-gradient(to top, rgba(0,0,0,0.94) 0%, rgba(0,0,0,0.1) 45%, rgba(0,0,0,0.55) 100%)",
          }}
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
          <Chip text="PARODIA · AARÓN ALBA" delay={10} />
          <Chip text="1.3M VISTAS" bg="#fff" delay={60} />
        </div>
        <Caption lines={["TODOS CREYERON QUE ERA OTRO ROBO 😱", "¡ERA UN SKETCH! 🎬"]} />
        <Audio src={staticFile("ln_s5.mp3")} />
      </Sequence>

      {/* ===== S6 CIERRE: foto fija de Reforma ===== */}
      <Sequence from={1892} durationInFrames={242}>
        <Img
          src={staticFile("reforma_still.jpg")}
          style={{ width: "100%", height: "100%", objectFit: "cover" }}
        />
        <AbsoluteFill
          style={{
            background:
              "linear-gradient(to top, rgba(0,0,0,0.95) 0%, rgba(0,0,0,0.15) 55%, rgba(0,0,0,0.6) 100%)",
          }}
        />
        <div
          style={{
            position: "absolute",
            top: 120,
            left: 40,
            right: 40,
            color: "#FFD400",
            fontSize: 68,
            fontWeight: 900,
            lineHeight: 1.1,
            fontFamily: "Arial Black, sans-serif",
          }}
        >
          EN MÉXICO HASTA
          <br />
          UNA FLOR
          <br />
          <span style={{ color: "#fff" }}>¡TIENE SU LORD! 👑</span>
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
          <div style={{ color: "#fff", fontSize: 52, fontWeight: 900 }}>
            ¿TÚ TE LA LLEVARÍAS?
          </div>
          <div style={{ color: "#FFD400", fontSize: 40, fontWeight: 900, marginTop: 12 }}>
            DÉJALO EN LOS COMENTARIOS 👇
          </div>
          <div style={{ color: "#fff", fontSize: 30, marginTop: 20, opacity: 0.85 }}>
            FROSTIX · Voz: Vos tierna
          </div>
        </div>
        <Audio src={staticFile("ln_s6.mp3")} />
      </Sequence>
    </AbsoluteFill>
  );
};
