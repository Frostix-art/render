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

// OVNI DE CHIGNAHUAPAN — video estilo V2. Voz Vos tierna. SIN créditos en pantalla
// (regla de Zamuel 2026-12-10: ni FROSTIX ni nombre de voz).
// El clip original trae su propio texto "Obvi en Chignahuapan !!" arriba
// (zona y ~345-495 en el espacio 1080x1920): los títulos propios van a
// top 70 (chips), top 120-210 (una línea) o top 520+ (tarjetas), nunca en 345-495.
// s1: 0-193 (5.83s) | s2: 193-669 (15.26s) | s3: 669-1113 (14.18s)
// s4: 1113-1654 (17.42s) | s5: 1654-2045 (12.41s) | s6: 2045-2284 (7.37s)
// Total: 2284 frames = 76.1 s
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

export const OvniChignahuapan: React.FC = () => {
  const { fps } = useVideoConfig();
  const frame = useCurrentFrame();
  void fps;
  void frame;
  return (
    <AbsoluteFill style={{ background: "#0a0a0a", fontFamily: "Arial, sans-serif" }}>
      {/* ===== S1 HOOK: clip original muteado ===== */}
      <Sequence from={0} durationInFrames={193}>
        <OffthreadVideo
          src={staticFile("ov.mp4")}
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
          <Chip text="🛸 ¿OVNI EN PUEBLA?" delay={10} />
        </div>
        <Caption lines={["TODO UN PUEBLO SALIÓ", "A GRABARLO AL CIELO 👀"]} />
        <Audio src={staticFile("ov_s1.mp3")} />
      </Sequence>

      {/* ===== S2 CONTEXTO: clip continúa ===== */}
      <Sequence from={193} durationInFrames={476}>
        <OffthreadVideo
          src={staticFile("ov.mp4")}
          volume={0}
          startFrom={193}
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
          <Chip text="1 NOV 2026" delay={10} />
          <Chip text="CHIGNAHUAPAN, PUEBLA" bg="#fff" delay={40} />
          <Chip text="DÍA DE MUERTOS 💀" delay={80} />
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
          Conoce Chignahuapan
          <div style={{ color: "#fff", fontSize: 44 }}>LO GRABÓ LA MULTITUD 📱</div>
        </div>
        <Caption lines={["260 MIL LIKES", "Y NADIE SABÍA QUÉ ERA"]} />
        <Audio src={staticFile("ov_s2.mp3")} />
      </Sequence>

      {/* ===== S3 EL GIRO: tarjeta de revelación ===== */}
      <Sequence from={669} durationInFrames={444}>
        <OffthreadVideo
          src={staticFile("ov_loop.mp4")}
          volume={0}
          startFrom={659}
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
            NO ERA UN OVNI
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
              ERA UN GLOBO
              <br />
              DE CANTOYA 🎈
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
            <Chip text="7 A 14 METROS" delay={30} />
            <Chip text="HASTA 2,000 PLIEGOS" bg="#fff" delay={70} />
          </div>
        </div>
        <Caption lines={["SE ESCAPÓ DEL CONCURSO"]} />
        <Audio src={staticFile("ov_s3.mp3")} />
      </Sequence>

      {/* ===== S4 EL CONCURSO: tarjeta blanca ===== */}
      <Sequence from={1113} durationInFrames={541}>
        <OffthreadVideo
          src={staticFile("ov_loop.mp4")}
          volume={0}
          startFrom={1103}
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
            EL CONCURSO DE ZONGOZOTLA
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
            <div style={{ fontSize: 88, fontWeight: 900, color: "#8b0000", lineHeight: 1 }}>
              $25,000
            </div>
            <div style={{ fontSize: 34, fontWeight: 900, color: "#111", marginTop: 12, lineHeight: 1.35 }}>
              PREMIO AL PRIMER LUGAR
              <br />
              31 DE OCTUBRE
            </div>
            <div style={{ fontSize: 32, color: "#555", marginTop: 18, lineHeight: 1.4 }}>
              2,800 pliegos · 96 picos
              <br />
              hasta 3 meses de trabajo
            </div>
          </div>
        </div>
        <Caption lines={["Y UNO SE FUE DE PASEO 🎈"]} />
        <Audio src={staticFile("ov_s4.mp3")} />
      </Sequence>

      {/* ===== S5 LOS MEMES: foto fija del objeto en el cielo ===== */}
      <Sequence from={1654} durationInFrames={391}>
        <Img
          src={staticFile("ov_obj.jpg")}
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
            INTERNET NO PERDONÓ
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
              ¿LA TORRE DE KARIN?
              <br />
              ¿EL TEMPLO DE KAMISAMA? 🐉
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
            <Chip text="CHURRO VOLADOR" delay={30} />
            <Chip text="TROMPO VOLADOR" bg="#fff" delay={70} />
          </div>
        </div>
        <Caption lines={["LOS MEDIOS DIJERON 'OVNI'", "Y QUEDARON 🤡"]} />
        <Audio src={staticFile("ov_s5.mp3")} />
      </Sequence>

      {/* ===== S6 CIERRE: foto fija de la multitud — SIN créditos ===== */}
      <Sequence from={2045} durationInFrames={239}>
        <Img
          src={staticFile("ov_crowd.jpg")}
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
          UN GLOBO
          <br />
          <span style={{ color: "#fff" }}>¡SE VUELVE OVNI! 🛸</span>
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
            ¿TÚ QUÉ HUBIERAS PENSADO?
          </div>
          <div style={{ color: "#FFD400", fontSize: 40, fontWeight: 900, marginTop: 12 }}>
            DÉJALO EN LOS COMENTARIOS 👇
          </div>
        </div>
        <Audio src={staticFile("ov_s6.mp3")} />
      </Sequence>
    </AbsoluteFill>
  );
};
