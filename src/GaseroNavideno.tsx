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

// GASERO NAVIDEÑO "JINGLE BELLS, GAS" — video estilo V2. Voz Vos tierna. SIN créditos en pantalla.
// Clip: mismo metraje del original @cosasdegaseros (dic 2023) en su reupload limpio dic 2026
// @pueblacapitalmx (sin la marca quemada inferior del original; sin texto quemado visible).
// INTRO con audio original: 0-330 (11s, clip 0.5-11.5s, el canto "gas gas gas")
// s1: 330-591 | s2: 591-969 | s3: 969-1295 | s4: 1295-1625 | s5: 1625-2002 | s6: 2002-2179
// Total: 2179 frames = 72.6 s. SIN overlay oscuro: fondo a brillo completo (pedido de Zamuel).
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

export const GaseroNavideno: React.FC = () => {
  const { fps } = useVideoConfig();
  const frame = useCurrentFrame();
  void fps;
  void frame;
  return (
    <AbsoluteFill style={{ background: "#0a0a0a", fontFamily: "Arial, sans-serif" }}>
      {/* ===== INTRO: clip original CON audio (el canto) ===== */}
      <Sequence from={0} durationInFrames={330}>
        <OffthreadVideo
          src={staticFile("gas.mp4")}
          startFrom={15}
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
          <Chip text="🔊 ESCUCHA ESTO" delay={10} />
        </div>
        <Caption lines={["JINGLE BELLS…", "DE GAS"]} />
      </Sequence>

      {/* ===== S1 HOOK: clip original muteado ===== */}
      <Sequence from={330} durationInFrames={261}>
        <OffthreadVideo
          src={staticFile("gas.mp4")}
          volume={0}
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
          <Chip text="🔔 ¿JINGLE BELLS DE GAS?" delay={10} />
        </div>
        <Caption lines={["UNA SOLA PALABRA:", "GAS, GAS, GAS"]} />
        <Audio src={staticFile("gas_s1.mp3")} />
      </Sequence>

      {/* ===== S2 LO QUE SE VE: clip continúa ===== */}
      <Sequence from={591} durationInFrames={378}>
        <OffthreadVideo
          src={staticFile("gas.mp4")}
          volume={0}
          startFrom={261}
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
          <Chip text="EN TIKTOK" delay={10} />
          <Chip text="18 SEGUNDOS" bg="#fff" delay={40} />
        </div>
        <Caption lines={["ARRIBA DEL CAMIÓN,", "SIN PERDER EL RITMO"]} />
        <Audio src={staticFile("gas_s2.mp3")} />
      </Sequence>

      {/* ===== S3 EL TALENTO: tarjeta sobre bucle ===== */}
      <Sequence from={969} durationInFrames={326}>
        <OffthreadVideo
          src={staticFile("gas_loop.mp4")}
          volume={0}
          startFrom={629}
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
            ¿EL DETALLE?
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
              TEMPO ✓ TONO ✓
              <br />
              AFINACIÓN ✓
              <br />
              LETRA: 1 PALABRA 🎵
            </div>
          </div>
        </div>
        <Caption lines={["TALENTO NATO", "A DOMICILIO"]} />
        <Audio src={staticFile("gas_s3.mp3")} />
      </Sequence>

      {/* ===== S4 EL GIRO: es de 2023 ===== */}
      <Sequence from={1295} durationInFrames={330}>
        <OffthreadVideo
          src={staticFile("gas_loop.mp4")}
          volume={0}
          startFrom={955}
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
            Y EL PLOT TWIST…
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
            <div style={{ fontSize: 64, fontWeight: 900, color: "#8b0000", lineHeight: 1.15 }}>
              VIDEO DE 2023
              <br />
              ¡VIRAL OTRA VEZ! 🔁
            </div>
            <div style={{ fontSize: 34, fontWeight: 900, color: "#111", marginTop: 12, lineHeight: 1.35 }}>
              VOLVIÓ A EXPLOTAR
              <br />
              ESTA SEMANA
            </div>
          </div>
        </div>
        <Caption lines={["TRES AÑOS", "Y SIGUE PEGANDO"]} />
        <Audio src={staticFile("gas_s4.mp3")} />
      </Sequence>

      {/* ===== S5 DEBATE: foto fija del camión ===== */}
      <Sequence from={1625} durationInFrames={377}>
        <Img
          src={staticFile("gas_camion.jpg")}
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
              fontSize: 58,
              fontWeight: 900,
              textAlign: "center",
              fontFamily: "Arial Black, sans-serif",
              textShadow: "0 4px 18px rgba(0,0,0,0.85)",
              marginBottom: 24,
            }}
          >
            INTERNET SE DIVIDIÓ
          </div>
          <div
            style={{
              display: "flex",
              gap: 14,
              justifyContent: "center",
              flexWrap: "wrap",
            }}
          >
            <Chip text="VILLANCICO OFICIAL" delay={30} />
            <Chip text="QUE NO SE TOQUE EL GRITO" bg="#fff" delay={70} />
          </div>
        </div>
        <Caption lines={["TODA LA CUADRA", "VOLTEA"]} />
        <Audio src={staticFile("gas_s5.mp3")} />
      </Sequence>

      {/* ===== S6 CIERRE: foto fija — SIN créditos ===== */}
      <Sequence from={2002} durationInFrames={177}>
        <Img
          src={staticFile("gas_cierre.jpg")}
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
            textShadow: "0 4px 18px rgba(0,0,0,0.85)",
            fontFamily: "Arial Black, sans-serif",
          }}
        >
          ¿JINGLE BELLS…
          <br />
          DE GAS? 🔔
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
            ¿VILLANCICO OFICIAL?
          </div>
          <div style={{ color: "#FFD400", fontSize: 40, fontWeight: 900, marginTop: 12, textShadow: "0 4px 18px rgba(0,0,0,0.85)" }}>
            DÉJALO EN LOS COMENTARIOS 👇
          </div>
        </div>
        <Audio src={staticFile("gas_s6.mp3")} />
      </Sequence>
    </AbsoluteFill>
  );
};
