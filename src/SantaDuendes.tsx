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

// SANTA RESCATANDO DUENDES — adorno en CDMX. Voz Vos tierna. SIN créditos en pantalla.
// Fuente: repost El Heraldo de México; se usa solo el acercamiento limpio recortado
// (sd_loop 930x1250, sin línea/logo H, sin texto inferior, sin marca "Especial").
// objectPosition "left center": Santa y los elfos quedan a la izquierda del lienzo.
// intro: 0-120 | s1: 120-472 | s2: 472-744 | s3: 744-1034 | s4: 1034-1223
// Total: 1223 frames = 40.8 s. Fondo a brillo completo, sin overlay.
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

const vidStyle: React.CSSProperties = {
  width: "100%",
  height: "100%",
  objectFit: "cover",
  objectPosition: "left center",
};

export const SantaDuendes: React.FC = () => {
  const { fps } = useVideoConfig();
  const frame = useCurrentFrame();
  void fps;
  void frame;
  return (
    <AbsoluteFill style={{ background: "#0a0a0a", fontFamily: "Arial, sans-serif" }}>
      {/* ===== INTRO: el rescate en la ventana ===== */}
      <Sequence from={0} durationInFrames={120}>
        <OffthreadVideo
          src={staticFile("sd_loop.mp4")}
          volume={0}
          startFrom={60}
          style={vidStyle}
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
          <Chip text="🎅 ¡SANTA, AGÁRRALOS!" delay={10} />
        </div>
        <Caption lines={["DOS ELFOS", "A PUNTO DE CAER"]} />
      </Sequence>

      {/* ===== S1 HOOK ===== */}
      <Sequence from={120} durationInFrames={352}>
        <OffthreadVideo
          src={staticFile("sd_loop.mp4")}
          volume={0}
          startFrom={0}
          style={vidStyle}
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
          <Chip text="🎅 RESCATE EN LA VENTANA" delay={10} />
        </div>
        <Caption lines={["CDMX,", "DECORACIÓN NAVIDEÑA"]} />
        <Audio src={staticFile("sd_s1.mp3")} />
      </Sequence>

      {/* ===== S2 LO QUE SE VE: tarjeta sobre bucle ===== */}
      <Sequence from={472} durationInFrames={272}>
        <OffthreadVideo
          src={staticFile("sd_loop.mp4")}
          volume={0}
          startFrom={120}
          style={vidStyle}
        />
        <div style={{ position: "absolute", top: 210, left: 40, right: 40 }}>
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
            <div style={{ fontSize: 54, fontWeight: 900, color: "#8b0000", lineHeight: 1.25 }}>
              UNO AGARRADO…
              <br />
              ¡Y EL OTRO DE CABEZA!
            </div>
            <div style={{ fontSize: 34, fontWeight: 900, color: "#111", marginTop: 12, lineHeight: 1.35 }}>
              EN CADENA, COMO SI ESCAPARAN
              <br />
              CON LOS REGALOS
            </div>
          </div>
        </div>
        <Caption lines={["¿ESCAPANDO O", "A PUNTO DE CAER?"]} />
        <Audio src={staticFile("sd_s2.mp3")} />
      </Sequence>

      {/* ===== S3 EL GIRO: tarjeta sobre bucle ===== */}
      <Sequence from={744} durationInFrames={290}>
        <OffthreadVideo
          src={staticFile("sd_loop.mp4")}
          volume={0}
          startFrom={180}
          style={vidStyle}
        />
        <div style={{ position: "absolute", top: 200, left: 40, right: 40 }}>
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
            EL PLOT TWIST…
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
              PARECE UN RESCATE
              <br />
              EN VIVO
            </div>
            <div style={{ fontSize: 36, fontWeight: 900, color: "#111", marginTop: 12, lineHeight: 1.4 }}>
              DESDE LA CALLE TODOS
              <br />
              LO GRABAN
            </div>
          </div>
        </div>
        <Caption lines={["ADORNO REALISTA,", "CALLE PARADA"]} />
        <Audio src={staticFile("sd_s3.mp3")} />
      </Sequence>

      {/* ===== S4 CIERRE: foto fija — SIN créditos ===== */}
      <Sequence from={1034} durationInFrames={189}>
        <Img src={staticFile("sd_still.jpg")} style={vidStyle} />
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
          <Chip text="🎅 ¿RESCATE O ESCAPE?" delay={10} />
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
            ¿OFICIAL O SE ESCAPABAN?
          </div>
          <div style={{ color: "#FFD400", fontSize: 40, fontWeight: 900, marginTop: 12, textShadow: "0 4px 18px rgba(0,0,0,0.85)" }}>
            DÉJALO EN LOS COMENTARIOS 👇
          </div>
        </div>
        <Audio src={staticFile("sd_s4.mp3")} />
      </Sequence>
    </AbsoluteFill>
  );
};
