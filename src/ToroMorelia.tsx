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

// TORO EN LA PAPELERÍA DE MORELIA — video estilo V2. Voz Vos tierna.
// SIN créditos en pantalla (regla de Zamuel 2026-12-10: ni FROSTIX ni nombre de voz).
// El clip original trae la marca CapCut "estrellado.mx" solo en los últimos ~2.5 s
// (pantalla negra, centrada): NINGÚN segmento reproduce el clip más allá de los 8.5 s.
// to_loop.mp4 se construyó solo con los primeros 8.5 s del original (4x = 34.07 s),
// y S1 usa to.mp4 solo hasta los ~5.3 s. La marca nunca aparece.
// El toro es oscuro y apenas se ve dentro de la tienda (cuadro 5 s); S5/S6 usan
// fotos fijas y las tarjetas llevan el peso visual.
// s1: 0-160 (4.70s) | s2: 160-569 (13.01s) | s3: 569-910 (10.74s)
// s4: 910-1276 (11.57s) | s5: 1276-1679 (12.83s) | s6: 1679-1942 (8.15s)
// Total: 1942 frames = 64.7 s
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

export const ToroMorelia: React.FC = () => {
  const { fps } = useVideoConfig();
  const frame = useCurrentFrame();
  void fps;
  void frame;
  return (
    <AbsoluteFill style={{ background: "#0a0a0a", fontFamily: "Arial, sans-serif" }}>
      {/* ===== S1 HOOK: clip original muteado (solo 0-5.3 s, sin outro CapCut) ===== */}
      <Sequence from={0} durationInFrames={160}>
        <OffthreadVideo
          src={staticFile("to.mp4")}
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
          <Chip text="🐂 ¿UN TORO EN LA PAPELERÍA?" delay={10} />
        </div>
        <Caption lines={["ENTRÓ COMO SI NADA", "COMO UN CLIENTE MÁS"]} />
        <Audio src={staticFile("to_s1.mp3")} />
      </Sequence>

      {/* ===== S2 CONTEXTO: bucle recortado (sin outro CapCut) ===== */}
      <Sequence from={160} durationInFrames={409}>
        <OffthreadVideo
          src={staticFile("to_loop.mp4")}
          volume={0}
          startFrom={160}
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
          <Chip text="25 NOV 2026" delay={10} />
          <Chip text="MORELIA, MICHOACÁN" bg="#fff" delay={40} />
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
          Papelería y Regalos Quique
          <div style={{ color: "#fff", fontSize: 44 }}>FRENTE A LA PARROQUIA ANTIGUA ⛪</div>
        </div>
        <Caption lines={["HABÍA CLIENTES", "Y TRABAJADORES ADENTRO"]} />
        <Audio src={staticFile("to_s2.mp3")} />
      </Sequence>

      {/* ===== S3 EL MOMENTO: bucle recortado, tarjeta de salida ===== */}
      <Sequence from={569} durationInFrames={341}>
        <OffthreadVideo
          src={staticFile("to_loop.mp4")}
          volume={0}
          startFrom={100}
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
            ENTRÓ, PASEÓ…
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
              LO SACARON
              <br />
              CON LAZOS 🪢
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
            <Chip text="SIN HERIDOS" delay={30} />
            <Chip text="CON LAZOS Y CUERDAS" bg="#fff" delay={70} />
          </div>
        </div>
        <Caption lines={["NADIE RESULTÓ HERIDO"]} />
        <Audio src={staticFile("to_s3.mp3")} />
      </Sequence>

      {/* ===== S4 LOS MEMES: bucle recortado, tarjeta "MÉXICO 1000, IA 0" ===== */}
      <Sequence from={910} durationInFrames={366}>
        <OffthreadVideo
          src={staticFile("to_loop.mp4")}
          volume={0}
          startFrom={100}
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
              padding: 36,
              margin: "0 40px 28px",
              boxShadow: "0 18px 50px rgba(0,0,0,0.5)",
              textAlign: "center",
            }}
          >
            <div style={{ fontSize: 62, fontWeight: 900, color: "#111", lineHeight: 1.2 }}>
              MÉXICO 1000,
              <br />
              IA 0 😂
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
            <Chip text="CLIENTE INESPERADO" delay={30} />
            <Chip text="AZTECA · ADN40" bg="#fff" delay={70} />
          </div>
        </div>
        <Caption lines={["HASTA EN LAS NOTICIAS 📺"]} />
        <Audio src={staticFile("to_s4.mp3")} />
      </Sequence>

      {/* ===== S5 EL REMATE: foto fija de los trozos de papel rosa ("papel lustre") ===== */}
      <Sequence from={1276} durationInFrames={403}>
        <Img
          src={staticFile("to_papel.jpg")}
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
            ¿QUÉ IBA A COMPRAR?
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
            <div style={{ fontSize: 52, fontWeight: 900, color: "#8b0000", lineHeight: 1.2 }}>
              PAPEL LUSTRE ROJO
            </div>
            <div style={{ fontSize: 36, fontWeight: 900, color: "#111", marginTop: 14, lineHeight: 1.3 }}>
              LA CARTULINA DE
              <br />
              ÚLTIMA HORA 📕
            </div>
          </div>
        </div>
        <Caption lines={["¿QUIÉN LE COBRA? 😅"]} />
        <Audio src={staticFile("to_s5.mp3")} />
      </Sequence>

      {/* ===== S6 CIERRE: foto fija de la fachada de la papelería — SIN créditos ===== */}
      <Sequence from={1679} durationInFrames={263}>
        <Img
          src={staticFile("to_still.jpg")}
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
          UN TORO
          <br />
          <span style={{ color: "#fff" }}>¡HACE SUS COMPRAS! 🐂</span>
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
            ¿TÚ QUÉ HUBIERAS HECHO?
          </div>
          <div style={{ color: "#FFD400", fontSize: 40, fontWeight: 900, marginTop: 12 }}>
            DÉJALO EN LOS COMENTARIOS 👇
          </div>
        </div>
        <Audio src={staticFile("to_s6.mp3")} />
      </Sequence>
    </AbsoluteFill>
  );
};
