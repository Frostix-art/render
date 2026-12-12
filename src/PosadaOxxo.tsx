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

// POSADA DENTRO DE UN OXXO — video estilo V2. Voz Vos tierna. SIN créditos en pantalla
// (regla de Zamuel 2026-12-10: ni FROSTIX ni nombre de voz).
// Clip original TikTok @ivanpalacios59: sin texto quemado en todo el clip
// (la señalética de promos de la tienda es incidental del fondo).
// s1: 0-231 (7.08s) | s2: 231-618 (12.28s) | s3: 618-969 (11.08s)
// s4: 969-1304 (10.55s) | s5: 1304-1685 (12.09s) | s6: 1685-1898 (6.48s)
// Total: 1898 frames = 63.3 s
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

export const PosadaOxxo: React.FC = () => {
  const { fps } = useVideoConfig();
  const frame = useCurrentFrame();
  void fps;
  void frame;
  return (
    <AbsoluteFill style={{ background: "#0a0a0a", fontFamily: "Arial, sans-serif" }}>
      {/* ===== S1 HOOK: clip original muteado ===== */}
      <Sequence from={0} durationInFrames={231}>
        <OffthreadVideo
          src={staticFile("pos.mp4")}
          volume={0}
          style={{ width: "100%", height: "100%", objectFit: "cover" }}
        />
        <AbsoluteFill
          style={{
            background:
              "linear-gradient(to top, rgba(0,0,0,0.9) 0%, rgba(0,0,0,0.15) 55%, rgba(0,0,0,0.55) 100%)",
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
          <Chip text="🎄 ¿POSADA EN EL OXXO?" delay={10} />
        </div>
        <Caption lines={["ENTRAS POR UNA COCA", "Y HAY PACHANGÓN"]} />
        <Audio src={staticFile("pos_s1.mp3")} />
      </Sequence>

      {/* ===== S2 CONTEXTO: bucle detrás (el clip dura 7.6s) ===== */}
      <Sequence from={231} durationInFrames={387}>
        <OffthreadVideo
          src={staticFile("pos_loop.mp4")}
          volume={0}
          startFrom={231}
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
          <Chip text="EN TIKTOK" delay={10} />
          <Chip text="32 MIL LIKES" bg="#fff" delay={40} />
        </div>
        <Caption lines={["MESA LARGA,", "ADENTRO DE LA TIENDA"]} />
        <Audio src={staticFile("pos_s2.mp3")} />
      </Sequence>

      {/* ===== S3 EL MENÚ: tarjeta sobre bucle ===== */}
      <Sequence from={618} durationInFrames={351}>
        <OffthreadVideo
          src={staticFile("pos_loop.mp4")}
          volume={0}
          startFrom={608}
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
              marginBottom: 24,
            }}
          >
            ¿QUÉ HAY EN LA MESA?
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
              TOSTADAS
              <br />
              TAQUITOS DORADOS
              <br />
              ENSALADAS 🫔
            </div>
          </div>
        </div>
        <Caption lines={["BUFFET DE POSADA", "COMPLETO"]} />
        <Audio src={staticFile("pos_s3.mp3")} />
      </Sequence>

      {/* ===== S4 EL GIRO: invitaron gente ===== */}
      <Sequence from={969} durationInFrames={335}>
        <OffthreadVideo
          src={staticFile("pos_loop.mp4")}
          volume={0}
          startFrom={959}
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
              marginBottom: 24,
            }}
          >
            LO MEJOR…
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
              ¡INVITARON
              <br />
              A LA GENTE! 🎉
            </div>
            <div style={{ fontSize: 34, fontWeight: 900, color: "#111", marginTop: 12, lineHeight: 1.35 }}>
              ENTRABAS A COMPRAR…
              <br />
              Y TERMINABAS EN LA MESA
            </div>
          </div>
        </div>
        <Caption lines={["SIN SALIR", "DEL TRABAJO"]} />
        <Audio src={staticFile("pos_s4.mp3")} />
      </Sequence>

      {/* ===== S5 DEBATE: foto fija de la mesa ===== */}
      <Sequence from={1304} durationInFrames={381}>
        <Img
          src={staticFile("pos_mesa.jpg")}
          style={{ width: "100%", height: "100%", objectFit: "cover" }}
        />
        <AbsoluteFill
          style={{
            background:
              "linear-gradient(to top, rgba(0,0,0,0.9) 0%, rgba(0,0,0,0.3) 50%, rgba(0,0,0,0.6) 100%)",
          }}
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
            <Chip text="¿SE VALE EN HORARIO?" delay={30} />
            <Chip text="YO QUIERO CHAMBA AHÍ" bg="#fff" delay={70} />
          </div>
        </div>
        <Caption lines={["ESPÍRITU NAVIDEÑO", "EN EL PASILLO"]} />
        <Audio src={staticFile("pos_s5.mp3")} />
      </Sequence>

      {/* ===== S6 CIERRE: foto fija de la puerta — SIN créditos ===== */}
      <Sequence from={1685} durationInFrames={213}>
        <Img
          src={staticFile("pos_puerta.jpg")}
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
            fontSize: 66,
            fontWeight: 900,
            lineHeight: 1.1,
            fontFamily: "Arial Black, sans-serif",
          }}
        >
          ¿POSADA
          <br />
          EN EL OXXO?
          <br />
          <span style={{ color: "#fff" }}>🎄🍺</span>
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
            ¿TE INVITAN O PAGAS ENTRADA?
          </div>
          <div style={{ color: "#FFD400", fontSize: 40, fontWeight: 900, marginTop: 12 }}>
            DÉJALO EN LOS COMENTARIOS 👇
          </div>
        </div>
        <Audio src={staticFile("pos_s6.mp3")} />
      </Sequence>
    </AbsoluteFill>
  );
};
