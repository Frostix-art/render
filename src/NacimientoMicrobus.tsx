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

// NACIMIENTO EN MICROBÚS RUTA 23 — estilo V2. Voz Vos tierna. SIN créditos en pantalla.
// Clip: TikTok @erick_ms96 7712875892523175176 (10.5s, 1080p). LIMPIO, sin texto quemado;
// solo la señalética física "TACUBA CUITLAHUA[C]" (y~450-650 en 1920).
// Fondo a brillo completo, sin overlay oscuro. Momento visual: todo muteado.
// s1: 0-239 | s2: 239-644 | s3: 644-1074 | s4: 1074-1384 | s5: 1384-1769 | s6: 1769-1977
// Total: 1977 frames = 65.9 s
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

export const NacimientoMicrobus: React.FC = () => {
  const { fps } = useVideoConfig();
  const frame = useCurrentFrame();
  void fps;
  void frame;
  return (
    <AbsoluteFill style={{ background: "#0a0a0a", fontFamily: "Arial, sans-serif" }}>
      {/* ===== S1 HOOK: clip original muteado ===== */}
      <Sequence from={0} durationInFrames={239}>
        <OffthreadVideo
          src={staticFile("nac.mp4")}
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
          <Chip text="🎄 ¿NACIMIENTO EN EL MICRO?" delay={10} />
        </div>
        <Caption lines={["TRES NIVELES", "A BORDO"]} />
        <Audio src={staticFile("nac_s1.mp3")} />
      </Sequence>

      {/* ===== S2 LO QUE SE VE: clip continúa ===== */}
      <Sequence from={239} durationInFrames={405}>
        <OffthreadVideo
          src={staticFile("nac.mp4")}
          volume={0}
          startFrom={239}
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
          <Chip text="RUTA 23" delay={10} />
          <Chip text="TACUBA-CUITLÁHUAC" bg="#fff" delay={40} />
        </div>
        <Caption lines={["BELÉN", "SOBRE EL MOTOR"]} />
        <Audio src={staticFile("nac_s2.mp3")} />
      </Sequence>

      {/* ===== S3 EL CLIP: tarjeta sobre bucle ===== */}
      <Sequence from={644} durationInFrames={430}>
        <OffthreadVideo
          src={staticFile("nac_loop.mp4")}
          volume={0}
          startFrom={600}
          style={{ width: "100%", height: "100%", objectFit: "cover" }}
        />
        <div
          style={{
            position: "absolute",
            top: 560,
            left: 40,
            right: 40,
          }}
        >
          <div
            style={{
              color: "#fff",
              fontSize: 62,
              fontWeight: 900,
              textAlign: "center",
              fontFamily: "Arial Black, sans-serif",
              textShadow: "0 4px 18px rgba(0,0,0,0.85)",
              marginBottom: 24,
            }}
          >
            ¿EL CLIP?
          </div>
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
              ORIGINAL: ERICK_MS96
              <br />
              27 NOV · 10 SEGUNDOS
            </div>
          </div>
        </div>
        <Caption lines={["EL CLIP", "LIMPIO"]} />
        <Audio src={staticFile("nac_s3.mp3")} />
      </Sequence>

      {/* ===== S4 COMENTARIOS: tarjeta sobre bucle ===== */}
      <Sequence from={1074} durationInFrames={310}>
        <OffthreadVideo
          src={staticFile("nac_loop.mp4")}
          volume={0}
          startFrom={1000}
          style={{ width: "100%", height: "100%", objectFit: "cover" }}
        />
        <div
          style={{
            position: "absolute",
            top: 210,
            left: 40,
            right: 40,
          }}
        >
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
            EN COMENTARIOS…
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
            <div style={{ fontSize: 54, fontWeight: 900, color: "#8b0000", lineHeight: 1.2 }}>
              "MÉXICO 1 VS IA 0"
            </div>
            <div style={{ fontSize: 34, fontWeight: 900, color: "#111", marginTop: 12, lineHeight: 1.35 }}>
              "24 HORAS FUERA DE CASA…
              <br />
              CON LA NAVIDAD A BORDO"
            </div>
          </div>
        </div>
        <Caption lines={["INGENIO", "A BORDO"]} />
        <Audio src={staticFile("nac_s4.mp3")} />
      </Sequence>

      {/* ===== S5 DEBATE: foto fija ===== */}
      <Sequence from={1384} durationInFrames={385}>
        <Img
          src={staticFile("nac_5.jpg")}
          style={{ width: "100%", height: "100%", objectFit: "cover" }}
        />
        <div
          style={{
            position: "absolute",
            top: 200,
            left: 40,
            right: 40,
          }}
        >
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
            ¿TRADICIÓN O SE PASA?
          </div>
          <div
            style={{
              display: "flex",
              gap: 14,
              justifyContent: "center",
              flexWrap: "wrap",
            }}
          >
            <Chip text="ALEGRA EL TRAYECTO" delay={30} />
            <Chip text="¿Y LA VISIBILIDAD?" bg="#fff" delay={70} />
          </div>
        </div>
        <Caption lines={["EL DEBATE", "DE SIEMPRE"]} />
        <Audio src={staticFile("nac_s5.mp3")} />
      </Sequence>

      {/* ===== S6 CIERRE: foto fija — SIN créditos ===== */}
      <Sequence from={1769} durationInFrames={208}>
        <Img
          src={staticFile("nac_1.jpg")}
          style={{ width: "100%", height: "100%", objectFit: "cover" }}
        />
        <div
          style={{
            position: "absolute",
            top: 120,
            left: 40,
            right: 40,
            color: "#FFD400",
            fontSize: 66,
            fontWeight: 900,
            lineHeight: 1.1,
            fontFamily: "Arial Black, sans-serif",
            textShadow: "0 4px 18px rgba(0,0,0,0.85)",
          }}
        >
          ¿NACIMIENTO
          <br />A BORDO?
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
            ¿TE SUBES?
          </div>
          <div style={{ color: "#FFD400", fontSize: 40, fontWeight: 900, marginTop: 12, textShadow: "0 4px 18px rgba(0,0,0,0.85)" }}>
            DÉJALO EN LOS COMENTARIOS 👇
          </div>
        </div>
        <Audio src={staticFile("nac_s6.mp3")} />
      </Sequence>
    </AbsoluteFill>
  );
};
