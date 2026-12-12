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

// PERRITA RECLUTA DE MAZATLÁN — video estilo V2. Voz Vos tierna. SIN créditos en pantalla
// (regla de Zamuel 2026-12-10: ni FROSTIX ni nombre de voz).
// Clip original TikTok @alexisaltamiranomx: sin texto quemado (solo iconos UI
// diminutos en esquinas superiores). El dashboard del auto ocupa el tercio
// inferior; captions con fondo oscuro quedan legibles encima.
// s1: 0-285 (8.88s) | s2: 285-691 (12.93s) | s3: 691-1042 (11.08s)
// s4: 1042-1517 (15.20s) | s5: 1517-1862 (10.89s) | s6: 1862-2127 (8.20s)
// Total: 2127 frames = 70.9 s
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

export const PerritaMazatlan: React.FC = () => {
  const { fps } = useVideoConfig();
  const frame = useCurrentFrame();
  void fps;
  void frame;
  return (
    <AbsoluteFill style={{ background: "#0a0a0a", fontFamily: "Arial, sans-serif" }}>
      {/* ===== S1 HOOK: clip original muteado ===== */}
      <Sequence from={0} durationInFrames={285}>
        <OffthreadVideo
          src={staticFile("maz.mp4")}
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
          <Chip text="🐶 ¿NUEVA RECLUTA?" delay={10} />
        </div>
        <Caption lines={["BRINCÓ A LA BATEA", "Y SE ACOMODÓ"]} />
        <Audio src={staticFile("maz_s1.mp3")} />
      </Sequence>

      {/* ===== S2 CONTEXTO: clip continúa (loop detrás del corte) ===== */}
      <Sequence from={285} durationInFrames={406}>
        <OffthreadVideo
          src={staticFile("maz_loop.mp4")}
          volume={0}
          startFrom={285}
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
          <Chip text="4 DIC 2026" delay={10} />
          <Chip text="MAZATLÁN, SINALOA" bg="#fff" delay={40} />
        </div>
        <Caption lines={["LO GRABÓ", "UN AUTOMOVILISTA"]} />
        <Audio src={staticFile("maz_s2.mp3")} />
      </Sequence>

      {/* ===== S3 GIRO 1: tarjeta ¿adoptada? ===== */}
      <Sequence from={691} durationInFrames={351}>
        <OffthreadVideo
          src={staticFile("maz_loop.mp4")}
          volume={0}
          startFrom={681}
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
            ¿LA ADOPTARON?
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
            <div style={{ fontSize: 58, fontWeight: 900, color: "#8b0000", lineHeight: 1.15 }}>
              NUNCA SE
              <br />
              CONFIRMÓ 🤔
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
            <Chip text="SIN ANUNCIO OFICIAL" delay={30} />
          </div>
        </div>
        <Caption lines={["OJO CON LO QUE", "SE CONTÓ"]} />
        <Audio src={staticFile("maz_s3.mp3")} />
      </Sequence>

      {/* ===== S4 GIRO 2: es perrita, busca casa ===== */}
      <Sequence from={1042} durationInFrames={475}>
        <OffthreadVideo
          src={staticFile("maz_loop.mp4")}
          volume={0}
          startFrom={1032}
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
            Y HAY MÁS…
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
            <div style={{ fontSize: 72, fontWeight: 900, color: "#8b0000", lineHeight: 1.1 }}>
              ES PERRITA
            </div>
            <div style={{ fontSize: 34, fontWeight: 900, color: "#111", marginTop: 12, lineHeight: 1.35 }}>
              LA VIERON PERDIDA
              <br />
              EN EL MALECÓN
            </div>
            <div style={{ fontSize: 32, color: "#555", marginTop: 18, lineHeight: 1.4 }}>
              y de noche, arriba
              <br />
              de otra unidad
            </div>
          </div>
        </div>
        <Caption lines={["NO SE LA PUEDEN", "QUEDAR 🥺"]} />
        <Audio src={staticFile("maz_s4.mp3")} />
      </Sequence>

      {/* ===== S5 HOGAR TEMPORAL: foto fija con agentes ===== */}
      <Sequence from={1517} durationInFrames={345}>
        <Img
          src={staticFile("maz_pet.jpg")}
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
            LA RECLUTA BUSCA CASA
          </div>
          <div
            style={{
              display: "flex",
              gap: 14,
              justifyContent: "center",
              flexWrap: "wrap",
            }}
          >
            <Chip text="HOGAR TEMPORAL" delay={30} />
            <Chip text="BUSCO A MI PERRO MAZATLÁN" bg="#fff" delay={70} />
          </div>
        </div>
        <Caption lines={["LE FALTA UNA CASA"]} />
        <Audio src={staticFile("maz_s5.mp3")} />
      </Sequence>

      {/* ===== S6 CIERRE: foto fija corriendo — SIN créditos ===== */}
      <Sequence from={1862} durationInFrames={265}>
        <Img
          src={staticFile("maz_run.jpg")}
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
          ¿ADOPTADA
          <br />
          O DE RIDE?
          <br />
          <span style={{ color: "#fff" }}>🐶🚔</span>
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
            ¿TÚ LE DARÍAS HOGAR TEMPORAL?
          </div>
          <div style={{ color: "#FFD400", fontSize: 40, fontWeight: 900, marginTop: 12 }}>
            DÉJALO EN LOS COMENTARIOS 👇
          </div>
        </div>
        <Audio src={staticFile("maz_s6.mp3")} />
      </Sequence>
    </AbsoluteFill>
  );
};
