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

// CASA DE "UP" CON 609 GLOBOS — video estilo V2. Voz Vos tierna. SIN créditos en pantalla.
// Clips originales limpios (sin texto quemado): lanzamiento @ccpowergolf (Lake Skinner),
// porche Michelle Khare "Morning routine", testigo @jitzylove (Mecca).
// s1: 0-302 (9.46s) | s2: 302-800 (15.99s) | s3: 800-1238 (14.00s)
// s4: 1238-1738 (16.04s) | s5: 1738-2176 (14.00s) | s6: 2176-2400 (6.84s)
// Total: 2400 frames = 80.0 s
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

export const CasaUp: React.FC = () => {
  const { fps } = useVideoConfig();
  const frame = useCurrentFrame();
  void fps;
  void frame;
  return (
    <AbsoluteFill style={{ background: "#0a0a0a", fontFamily: "Arial, sans-serif" }}>
      {/* ===== S1 HOOK: lanzamiento en bucle (empieza con el despegue) ===== */}
      <Sequence from={0} durationInFrames={302}>
        <OffthreadVideo
          src={staticFile("up_loop.mp4")}
          volume={0}
          startFrom={0}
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
          <Chip text="🎈 ¿LA CASA DE UP REAL?" delay={10} />
        </div>
        <Caption lines={["609 GLOBOS", "Y A VOLAR"]} />
        <Audio src={staticFile("up_s1.mp3")} />
      </Sequence>

      {/* ===== S2 EL PLAN: clip del porche de Michelle Khare ===== */}
      <Sequence from={302} durationInFrames={498}>
        <OffthreadVideo
          src={staticFile("up_porch.mp4")}
          volume={0}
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
          <Chip text="11 DIC · TEMECULA" delay={10} />
          <Chip text="N878UP" bg="#fff" delay={40} />
        </div>
        <Caption lines={["RUMBO A ARIZONA"]} />
        <Audio src={staticFile("up_s2.mp3")} />
      </Sequence>

      {/* ===== S3 LA META: tarjeta sobre bucle ===== */}
      <Sequence from={800} durationInFrames={438}>
        <OffthreadVideo
          src={staticFile("up_loop.mp4")}
          volume={0}
          startFrom={790}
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
            ¿LA META?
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
              RÉCORD DE TRAPPE:
              <br />
              13 H 36 MIN
              <br />
              META: 24 HORAS 🎈
            </div>
          </div>
        </div>
        <Caption lines={["COMPETIR", "CONTRA SÍ MISMO"]} />
        <Audio src={staticFile("up_s3.mp3")} />
      </Sequence>

      {/* ===== S4 EL GIRO: aterrizó en el desierto ===== */}
      <Sequence from={1238} durationInFrames={500}>
        <OffthreadVideo
          src={staticFile("up_loop.mp4")}
          volume={0}
          startFrom={1228}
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
            PERO LA CASA…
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
              8 HORAS
              <br />
              132 KM 🏜️
            </div>
            <div style={{ fontSize: 34, fontWeight: 900, color: "#111", marginTop: 12, lineHeight: 1.35 }}>
              ARIZONA SE QUEDÓ
              <br />
              EN INTENTO
            </div>
          </div>
        </div>
        <Caption lines={["EL DESIERTO", "GANÓ"]} />
        <Audio src={staticFile("up_s4.mp3")} />
      </Sequence>

      {/* ===== S5 EL DATO BONITO: foto fija de la casa ===== */}
      <Sequence from={1738} durationInFrames={438}>
        <Img
          src={staticFile("up_casa.jpg")}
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
            NO ERA SOLO LOCURA
          </div>
          <div
            style={{
              display: "flex",
              gap: 14,
              justifyContent: "center",
              flexWrap: "wrap",
            }}
          >
            <Chip text="18 MESES DE DISEÑO" delay={30} />
            <Chip text="ST. JUDE ❤️" bg="#fff" delay={70} />
          </div>
        </div>
        <Caption lines={["LOCURA", "CON CAUSA"]} />
        <Audio src={staticFile("up_s5.mp3")} />
      </Sequence>

      {/* ===== S6 CIERRE: foto fija globos — SIN créditos ===== */}
      <Sequence from={2176} durationInFrames={224}>
        <Img
          src={staticFile("up_globos.jpg")}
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
          ¿LA CASA
          <br />
          DE UP? 🎈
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
            ¿TE SUBES O NI LOCO?
          </div>
          <div style={{ color: "#FFD400", fontSize: 40, fontWeight: 900, marginTop: 12 }}>
            DÉJALO EN LOS COMENTARIOS 👇
          </div>
        </div>
        <Audio src={staticFile("up_s6.mp3")} />
      </Sequence>
    </AbsoluteFill>
  );
};
