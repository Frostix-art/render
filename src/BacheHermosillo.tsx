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

// BACHE NAVIDEÑO DE HERMOSILLO — video estilo V2. Voz Vos tierna. SIN créditos en pantalla
// (regla de Zamuel 2026-12-10: ni FROSTIX ni nombre de voz).
// El paquete de TV Azteca trae su propio texto: "CRÉDITO: @Marmor" arriba
// (y ~0-40 en el espacio 1080x1920) y una caja de subtítulo centrada en y ~950-1150.
// Los títulos propios van a top 70 (chips), top 120-210 (una línea) o tarjetas
// a top 520+ (que terminan antes de 950); captions propios a bottom 150.
// NUNCA poner nada propio en y 0-40 ni en y 950-1150.
// s1: 0-207 (6.30s) | s2: 207-612 (12.88s) | s3: 612-1056 (14.18s)
// s4: 1056-1411 (11.21s) | s5: 1411-1868 (14.60s) | s6: 1868-2131 (8.15s)
// Total: 2131 frames = 71.0 s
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

export const BacheHermosillo: React.FC = () => {
  const { fps } = useVideoConfig();
  const frame = useCurrentFrame();
  void fps;
  void frame;
  return (
    <AbsoluteFill style={{ background: "#0a0a0a", fontFamily: "Arial, sans-serif" }}>
      {/* ===== S1 HOOK: clip original muteado ===== */}
      <Sequence from={0} durationInFrames={207}>
        <OffthreadVideo
          src={staticFile("ba.mp4")}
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
          <Chip text="🎄 ¿UN BACHE CON NACIMIENTO?" delay={10} />
        </div>
        <Caption lines={["SE PUSO TAN NAVIDEÑO", "QUE LE TRAJERON REGALO"]} />
        <Audio src={staticFile("ba_s1.mp3")} />
      </Sequence>

      {/* ===== S2 CONTEXTO: clip continúa ===== */}
      <Sequence from={207} durationInFrames={405}>
        <OffthreadVideo
          src={staticFile("ba.mp4")}
          volume={0}
          startFrom={207}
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
          <Chip text="DIC 2026" delay={10} />
          <Chip text="EL SAHUARO, HERMOSILLO" bg="#fff" delay={40} />
          <Chip text="20 CM DE PROFUNDIDAD" delay={80} />
        </div>
        <div
          style={{
            position: "absolute",
            top: 560,
            left: 40,
            color: "#FFD400",
            fontSize: 64,
            fontWeight: 900,
            fontFamily: "Arial Black, sans-serif",
          }}
        >
          Hermanos Talamante
          <div style={{ color: "#fff", fontSize: 44 }}>CRUCE CON LEONA VICARIO</div>
        </div>
        <Caption lines={["10 AÑOS ASÍ", "Y NADIE LO ARREGLABA"]} />
        <Audio src={staticFile("ba_s2.mp3")} />
      </Sequence>

      {/* ===== S3 LA DECORACIÓN: tarjeta blanca ===== */}
      <Sequence from={612} durationInFrames={444}>
        <OffthreadVideo
          src={staticFile("ba.mp4")}
          volume={0}
          startFrom={612}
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
            LO DECORARON TODO
          </div>
          <div
            style={{
              background: "#fff",
              borderRadius: 28,
              padding: 32,
              margin: "0 40px 28px",
              boxShadow: "0 18px 50px rgba(0,0,0,0.5)",
              textAlign: "center",
            }}
          >
            <div style={{ fontSize: 44, fontWeight: 900, color: "#111", lineHeight: 1.3 }}>
              ÁRBOL CON ESTRELLA 🎄
              <br />
              PIÑATA Y COPOS DE NIEVE
              <br />
              SANTA FLOTANDO 🎅
            </div>
          </div>
          <div
            style={{
              display: "flex",
              gap: 14,
              justifyContent: "center",
              flexWrap: "wrap",
            }}
          >
            <Chip text="FOQUITOS" delay={30} />
            <Chip text="GUIRNALDAS" bg="#fff" delay={70} />
          </div>
        </div>
        <Caption lines={["SI NADIE LO ARREGLA", "¡QUE SE VEA BONITO!"]} />
        <Audio src={staticFile("ba_s3.mp3")} />
      </Sequence>

      {/* ===== S4 EL PORQUÉ: tarjeta blanca ===== */}
      <Sequence from={1056} durationInFrames={355}>
        <OffthreadVideo
          src={staticFile("ba_loop.mp4")}
          volume={0}
          startFrom={1046}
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
            ¿POR QUÉ LO HICIERON?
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
            <div style={{ fontSize: 58, fontWeight: 900, color: "#8b0000", lineHeight: 1.15 }}>
              10 AÑOS ESPERANDO
              <br />
              QUE LO ARREGLARAN
            </div>
            <div style={{ fontSize: 32, color: "#555", marginTop: 18, lineHeight: 1.4 }}>
              La respuesta: una capita
              <br />
              de pavimento
            </div>
          </div>
        </div>
        <Caption lines={["UNA PROTESTA", "CON HUMOR 😄"]} />
        <Audio src={staticFile("ba_s4.mp3")} />
      </Sequence>

      {/* ===== S5 EL DESENLACE: foto fija del bache decorado ===== */}
      <Sequence from={1411} durationInFrames={457}>
        <Img
          src={staticFile("ba_still.jpg")}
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
            ¡LA PROTESTA FUNCIONÓ!
          </div>
          <div
            style={{
              background: "#fff",
              borderRadius: 28,
              padding: 32,
              margin: "0 40px 28px",
              boxShadow: "0 18px 50px rgba(0,0,0,0.5)",
              textAlign: "center",
            }}
          >
            <div style={{ fontSize: 44, fontWeight: 900, color: "#111", lineHeight: 1.3 }}>
              EN MENOS DE 24 HORAS
              <br />
              LLEGARON LAS MÁQUINAS 🚜
            </div>
            <div style={{ fontSize: 34, fontWeight: 900, color: "#8b0000", marginTop: 14 }}>
              CALLE REPAVIMENTADA
            </div>
          </div>
          <div
            style={{
              display: "flex",
              gap: 14,
              justifyContent: "center",
              flexWrap: "wrap",
            }}
          >
            <Chip text="8 DIC 2026" delay={30} />
            <Chip text="4 CUADRAS" bg="#fff" delay={70} />
          </div>
        </div>
        <Caption lines={["SU PRIMER REGALO", "DE NAVIDAD 🎁"]} />
        <Audio src={staticFile("ba_s5.mp3")} />
      </Sequence>

      {/* ===== S6 CIERRE: bucle detrás — SIN créditos ===== */}
      <Sequence from={1868} durationInFrames={263}>
        <OffthreadVideo
          src={staticFile("ba_loop.mp4")}
          volume={0}
          startFrom={1858}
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
          EN MÉXICO, HASTA
          <br />
          UN BACHE
          <br />
          <span style={{ color: "#fff" }}>¡TIENE SU NAVIDAD! 🎄</span>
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
            ¿TÚ QUÉ LE PONDRÍAS
          </div>
          <div style={{ color: "#fff", fontSize: 52, fontWeight: 900 }}>
            AL BACHE DE TU CALLE?
          </div>
          <div style={{ color: "#FFD400", fontSize: 40, fontWeight: 900, marginTop: 12 }}>
            DÉJALO EN LOS COMENTARIOS 👇
          </div>
        </div>
        <Audio src={staticFile("ba_s6.mp3")} />
      </Sequence>
    </AbsoluteFill>
  );
};
