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

// LADY OXXO — video estilo V2. Voz Vos tierna. SIN créditos en pantalla
// (regla de Zamuel 2026-12-10: ni FROSTIX ni nombre de voz).
// s1: 0-249 (7.68s) | s2: 249-595 (10.92s) | s3: 595-957 (11.44s)
// s4: 957-1423 (14.92s) | s5: 1423-1821 (12.64s) | s6: 1821-2023 (6.11s)
// Total: 2023 frames = 67.4 s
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

export const LadyOxxo: React.FC = () => {
  const { fps } = useVideoConfig();
  const frame = useCurrentFrame();
  void fps;
  void frame;
  return (
    <AbsoluteFill style={{ background: "#0a0a0a", fontFamily: "Arial, sans-serif" }}>
      {/* ===== S1 HOOK: clip original muteado (sin título arriba: el clip ya
          trae su propio texto "Se enojo porque no le vendí cerveza") ===== */}
      <Sequence from={0} durationInFrames={249}>
        <OffthreadVideo
          src={staticFile("lo.mp4")}
          volume={0}
          style={{ width: "100%", height: "100%", objectFit: "cover" }}
        />
        <AbsoluteFill
          style={{
            background:
              "linear-gradient(to top, rgba(0,0,0,0.9) 0%, rgba(0,0,0,0.15) 55%, rgba(0,0,0,0.55) 100%)",
          }}
        />
        <Caption lines={["EN CHIHUAHUA, A UN EMPLEADO", "LE GRITARON", "PINCHE ASALARIADO 😱"]} />
        <Audio src={staticFile("lo_s1.mp3")} />
      </Sequence>

      {/* ===== S2 CONTEXTO: clip continúa ===== */}
      <Sequence from={249} durationInFrames={346}>
        <OffthreadVideo
          src={staticFile("lo.mp4")}
          volume={0}
          startFrom={249}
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
          <Chip text="1 DIC 2026" delay={10} />
          <Chip text="CHIHUAHUA" bg="#fff" delay={40} />
          <Chip text="OXXO DE NOCHE 🌙" delay={80} />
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
          @leo_caro22
          <div style={{ color: "#fff", fontSize: 44 }}>LO GRABÓ DESDE ADENTRO 📱</div>
        </div>
        <Caption lines={["QUERÍAN CERVEZA…", "PERO YA NO HABÍA HORARIO"]} />
        <Audio src={staticFile("lo_s2.mp3")} />
      </Sequence>

      {/* ===== S3 LA EXPLOSIÓN: tarjeta con la frase ===== */}
      <Sequence from={595} durationInFrames={362}>
        <OffthreadVideo
          src={staticFile("lo.mp4")}
          volume={0}
          startFrom={595}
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
              background: "#fff",
              borderRadius: 28,
              padding: 36,
              margin: "0 20px 28px",
              boxShadow: "0 18px 50px rgba(0,0,0,0.5)",
              textAlign: "center",
            }}
          >
            <div style={{ fontSize: 64, fontWeight: 900, color: "#8b0000", lineHeight: 1.1 }}>
              ¡ERES UN PINCHE
              <br />
              ASALARIADO!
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
            <Chip text="LE HIZO EL DEDO" delay={30} />
            <Chip text="PATEÓ LA PUERTA" bg="#fff" delay={70} />
          </div>
        </div>
        <Caption lines={["Y LEO, FIRME,", "SIN VENDERLES NADA"]} />
        <Audio src={staticFile("lo_s3.mp3")} />
      </Sequence>

      {/* ===== S4 EL MEME + LA LEY: tarjeta blanca (sin chips arriba: el
          bucle cruza el reinicio del clip y su texto reaparece arriba) ===== */}
      <Sequence from={957} durationInFrames={466}>
        <OffthreadVideo
          src={staticFile("lo_loop.mp4")}
          volume={0}
          startFrom={947}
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
            Y OJO: LEO TENÍA RAZÓN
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
            <div style={{ fontSize: 96, fontWeight: 900, color: "#8b0000", lineHeight: 1 }}>
              10 PM
            </div>
            <div style={{ fontSize: 34, fontWeight: 900, color: "#111", marginTop: 12, lineHeight: 1.35 }}>
              EN DICIEMBRE, EN CHIHUAHUA,
              <br />
              EL ALCOHOL SE VENDE SOLO
              <br />
              HASTA LAS 10 DE LA NOCHE
            </div>
            <div style={{ fontSize: 32, color: "#555", marginTop: 18 }}>
              67.3K LIKES · 3.9K COMENTARIOS
            </div>
          </div>
        </div>
        <Caption lines={["DESPUÉS, NI UNA CHEVE 🍺"]} />
        <Audio src={staticFile("lo_s4.mp3")} />
      </Sequence>

      {/* ===== S5 EL DETALLE: foto fija del cuadro con la lata (el clip se
          mueve y la lata solo se ve al inicio; la foto la deja fija) ===== */}
      <Sequence from={1423} durationInFrames={398}>
        <Img
          src={staticFile("lo_can.jpg")}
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
              background: "#fff",
              borderRadius: 28,
              padding: 32,
              margin: "0 40px 28px",
              boxShadow: "0 18px 50px rgba(0,0,0,0.5)",
              textAlign: "center",
            }}
          >
            <div style={{ fontSize: 44, fontWeight: 900, color: "#111", lineHeight: 1.3 }}>
              LA LATA DE JACK DANIEL'S
              <br />
              VIENDO TODO EL SHOW 👀
            </div>
            <div style={{ fontSize: 36, color: "#8b0000", fontWeight: 900, marginTop: 14 }}>
              "YO SÍ ME VENDÍ" 🥃
            </div>
          </div>
          <div
            style={{
              display: "flex",
              gap: 14,
              justifyContent: "center",
            }}
          >
            <Chip text="TODOS CON LEO 💪" delay={30} />
          </div>
        </div>
        <Audio src={staticFile("lo_s5.mp3")} />
      </Sequence>

      {/* ===== S6 CIERRE: foto fija (mujer alejándose) — SIN créditos ===== */}
      <Sequence from={1821} durationInFrames={202}>
        <Img
          src={staticFile("lo_still.jpg")}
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
          POR UNA CHEVE
          <br />
          <span style={{ color: "#fff" }}>¡NACE UNA LADY! 👑</span>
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
            ¿TÚ LE HUBIERAS VENDIDO?
          </div>
          <div style={{ color: "#FFD400", fontSize: 40, fontWeight: 900, marginTop: 12 }}>
            DÉJALO EN LOS COMENTARIOS 👇
          </div>
        </div>
        <Audio src={staticFile("lo_s6.mp3")} />
      </Sequence>
    </AbsoluteFill>
  );
};
