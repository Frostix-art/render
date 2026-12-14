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

// CASA DE LINDAVISTA — JACK SKELLINGTON NAVIDEÑO — estilo V2. Voz Vos tierna. SIN créditos en pantalla.
// Clip: TikTok @fhernandosztark 7713418393893784839 (54.1s, 720p). Se usa solo 0-47s (el tramo
// final 48-54s trae texto quemado de dirección). Marca de agua @fhernando_stark ~y1250-1380 (1920):
// ningún elemento propio cae en esa zona ni en y920-1110 del tramo excluido.
// Fondo a brillo completo, sin overlay oscuro. Momento visual (no de audio): todo muteado.
// s1: 0-239 | s2: 239-617 | s3: 617-1043 | s4: 1043-1519 | s5: 1519-1825 | s6: 1825-2024
// Total: 2024 frames = 67.5 s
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

export const CasaLindavista: React.FC = () => {
  const { fps } = useVideoConfig();
  const frame = useCurrentFrame();
  void fps;
  void frame;
  return (
    <AbsoluteFill style={{ background: "#0a0a0a", fontFamily: "Arial, sans-serif" }}>
      {/* ===== S1 HOOK: inicio del clip ===== */}
      <Sequence from={0} durationInFrames={239}>
        <OffthreadVideo
          src={staticFile("lin.mp4")}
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
          <Chip text="🎄 ¿JACK SANTA EN LINDAVISTA?" delay={10} />
        </div>
        <Caption lines={["SE QUEDÓ", "CON LA FACHADA"]} />
        <Audio src={staticFile("lin_s1.mp3")} />
      </Sequence>

      {/* ===== S2 LO QUE SE VE: renos esqueléticos ===== */}
      <Sequence from={239} durationInFrames={378}>
        <OffthreadVideo
          src={staticFile("lin.mp4")}
          volume={0}
          startFrom={300}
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
          <Chip text="RENOS ESQUELÉTICOS" delay={10} />
          <Chip text="DE PISO A TECHO" bg="#fff" delay={40} />
        </div>
        <Caption lines={["HALLOWEEN + NAVIDAD"]} />
        <Audio src={staticFile("lin_s2.mp3")} />
      </Sequence>

      {/* ===== S3 DATOS: lápidas y regalos ===== */}
      <Sequence from={617} durationInFrames={426}>
        <OffthreadVideo
          src={staticFile("lin.mp4")}
          volume={0}
          startFrom={720}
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
          <Chip text="QUITO 864 · GAM" delay={10} />
          <Chip text="GRATIS" bg="#fff" delay={40} />
        </div>
        <Caption lines={["DESDE EL 2 DE DICIEMBRE"]} />
        <Audio src={staticFile("lin_s3.mp3")} />
      </Sequence>

      {/* ===== S4 EL GIRO: Chucky y la suspensión — tarjeta sobre bucle ===== */}
      <Sequence from={1043} durationInFrames={476}>
        <OffthreadVideo
          src={staticFile("lin_loop.mp4")}
          volume={0}
          startFrom={1100}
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
            PERO OJO…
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
              HALLOWEEN: CHUCKY GIGANTE
              <br />
              SUSPENDIDO 15-16 OCT
            </div>
          </div>
        </div>
        <Caption lines={["YA HUBO", "SUSPENSIÓN"]} />
        <Audio src={staticFile("lin_s4.mp3")} />
      </Sequence>

      {/* ===== S5 DEBATE: foto fija de la calle ===== */}
      <Sequence from={1519} durationInFrames={306}>
        <Img
          src={staticFile("lin_calle.jpg")}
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
            AHORA PIDEN CUIDAR LA CUADRA
          </div>
          <div
            style={{
              display: "flex",
              gap: 14,
              justifyContent: "center",
              flexWrap: "wrap",
            }}
          >
            <Chip text="ESPERA EN LA ACERA" delay={30} />
            <Chip text="NO SE ENTRA" bg="#fff" delay={70} />
          </div>
        </div>
        <Caption lines={["DE FUERA,", "SIN OBSTRUIR"]} />
        <Audio src={staticFile("lin_s5.mp3")} />
      </Sequence>

      {/* ===== S6 CIERRE: foto fija renos — SIN créditos ===== */}
      <Sequence from={1825} durationInFrames={199}>
        <Img
          src={staticFile("lin_renos.jpg")}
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
          ¿JACK SANTA?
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
            ¿VALE LA FILA?
          </div>
          <div style={{ color: "#FFD400", fontSize: 40, fontWeight: 900, marginTop: 12, textShadow: "0 4px 18px rgba(0,0,0,0.85)" }}>
            DÉJALO EN LOS COMENTARIOS 👇
          </div>
        </div>
        <Audio src={staticFile("lin_s6.mp3")} />
      </Sequence>
    </AbsoluteFill>
  );
};
