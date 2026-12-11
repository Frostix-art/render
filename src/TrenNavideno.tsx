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

// EL TREN NAVIDEÑO QUE NO ERA DE VERACRUZ — video estilo V2.
// Voz Vos tierna. SIN créditos en pantalla (regla de Zamuel 2026-12-10).
// Hechos verificados 2026-12-11: video viralizado en México como si
// hubiera pasado por Veracruz (Azteca Puebla 10 dic; Imagen de Veracruz
// recogió la confusión 10 dic). En realidad es la Maria Fumaça
// (locomotora Mallet 204, 1950) del Rumo ao Natal en Curitiba, Paraná,
// Brasil: recorridos 6 dic y por Paraná hasta el 14 dic 2026.
// SEGUNDO GIRO: el Tren Navideño mexicano real (CPKC) ruta 2026 pasa por
// Nuevo León, Coahuila, San Luis Potosí, Guanajuato y Michoacán —
// Veracruz NO está en la ruta — y termina el 12 dic 2026.
// NO se usa el supuesto OVNI sobre el mismo tren (ya se hizo OVNI
// Chignahuapan). Sin comentarios politizados.
// Clip: Instagram @passeioscuritiba reel Dgn5F4oK0iX (6 dic, 67K likes),
// VP9 1080x1920, 75.65s, descargado con yt-dlp. Otros candidatos:
// @curitiba_pmc Dgn_77gKEkz (720x1280, 30s, limpio pero tren lejano) y
// @g1.parana Dgn7SGtvdwG (1440x2560, 16.9s, limpio pero corto).
// USADO SOLO t=22.5-75.5s del clip de @passeioscuritiba: el tramo
// t=0-21.5s trae texto amarillo propio "TÚNEL DO TEMPO / MARIA FUMAÇA /
// ENCANTA CURITIBA" abajo-izquierda (detector de píxeles amarillos en
// la zona x0-500/y1050-1550: ~1400-2700 px t=0-21.5, cae a 258 en
// t=22.0; desaparece entre 21.5 y 22.0). De t=22.5 en adelante el
// metraje está LIMPIO: sin rótulos, sin marcas, sin texto propio.
// tn_loop.mp4 = tramo limpio de 53s en bucle 2x (106s, sin audio,
// 1400k, 18 MB). Reinicio del bucle en 1590f: ningún segmento lo cruza
// (S5 usa startFrom=300 a propósito; uso máx 1415f de 3180f).
// Layout propio: chips top 70, tarjeta S5 top 560, captions de UNA
// línea abajo, TopCaption S6 top 170 sobre foto fija. Nada propio del
// clip con qué chocar en el tramo usado.
// s1: 0-195 (5.88s) | s2: 195-566 (11.76s) | s3: 566-1030 (14.84s)
// s4: 1030-1415 (12.23s) | s5: 1415-1930 (16.56s) | s6: 1930-2220 (9.04s)
// Total: 2220 frames = 74.0 s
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

const TopCaption: React.FC<{ lines: { text: string; color: string }[] }> = ({
  lines,
}) => {
  const frame = useCurrentFrame();
  const s = pop(frame, FPS, 10);
  return (
    <div
      style={{
        position: "absolute",
        left: 40,
        right: 40,
        top: 170,
        transform: `scale(${s})`,
        transformOrigin: "top left",
      }}
    >
      {lines.map((l, i) => (
        <div
          key={i}
          style={{
            display: "inline-block",
            background: "rgba(0,0,0,0.85)",
            color: l.color,
            fontSize: 58,
            lineHeight: 1.15,
            fontWeight: 900,
            fontFamily: "Arial Black, sans-serif",
            padding: "8px 18px",
            marginBottom: 8,
            borderRadius: 12,
          }}
        >
          {l.text}
        </div>
      ))}
    </div>
  );
};

const ChipsRow: React.FC<{ chips: { text: string; bg?: string }[] }> = ({
  chips,
}) => (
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
    {chips.map((c, i) => (
      <Chip key={i} text={c.text} bg={c.bg} delay={10 + i * 30} />
    ))}
  </div>
);

const gradient =
  "linear-gradient(to top, rgba(0,0,0,0.9) 0%, rgba(0,0,0,0.15) 55%, rgba(0,0,0,0.55) 100%)";

export const TrenNavideno: React.FC = () => {
  const { fps } = useVideoConfig();
  const frame = useCurrentFrame();
  void fps;
  void frame;
  return (
    <AbsoluteFill style={{ background: "#0a0a0a", fontFamily: "Arial, sans-serif" }}>
      {/* ===== S1 HOOK: locomotora de cerca ===== */}
      <Sequence from={0} durationInFrames={195}>
        <OffthreadVideo
          src={staticFile("tn_loop.mp4")}
          volume={0}
          style={{ width: "100%", height: "100%", objectFit: "cover" }}
        />
        <AbsoluteFill style={{ background: gradient }} />
        <ChipsRow
          chips={[
            { text: "🚂 TREN NAVIDEÑO" },
            { text: "¿VERACRUZ?", bg: "#fff" },
          ]}
        />
        <Caption lines={["¿PASÓ POR VERACRUZ?"]} />
        <Audio src={staticFile("tn_s1.mp3")} />
      </Sequence>

      {/* ===== S2 EL VIDEO VIRAL: tender y vagones ===== */}
      <Sequence from={195} durationInFrames={371}>
        <OffthreadVideo
          src={staticFile("tn_loop.mp4")}
          volume={0}
          startFrom={195}
          style={{ width: "100%", height: "100%", objectFit: "cover" }}
        />
        <AbsoluteFill style={{ background: gradient }} />
        <ChipsRow
          chips={[
            { text: "SE HIZO VIRAL" },
            { text: "DE NOCHE", bg: "#fff" },
          ]}
        />
        <Caption lines={["TODOS LO COMPARTIERON"]} />
        <Audio src={staticFile("tn_s2.mp3")} />
      </Sequence>

      {/* ===== S3 GIRO: es Brasil, vagones iluminados ===== */}
      <Sequence from={566} durationInFrames={464}>
        <OffthreadVideo
          src={staticFile("tn_loop.mp4")}
          volume={0}
          startFrom={566}
          style={{ width: "100%", height: "100%", objectFit: "cover" }}
        />
        <AbsoluteFill style={{ background: gradient }} />
        <ChipsRow
          chips={[
            { text: "🇧🇷 CURITIBA, BRASIL" },
            { text: "1950", bg: "#fff" },
          ]}
        />
        <Caption lines={["ES LA MARIA FUMAÇA"]} />
        <Audio src={staticFile("tn_s3.mp3")} />
      </Sequence>

      {/* ===== S4 RUMO AO NATAL: vagones de cerca ===== */}
      <Sequence from={1030} durationInFrames={385}>
        <OffthreadVideo
          src={staticFile("tn_loop.mp4")}
          volume={0}
          startFrom={1030}
          style={{ width: "100%", height: "100%", objectFit: "cover" }}
        />
        <AbsoluteFill style={{ background: gradient }} />
        <ChipsRow
          chips={[
            { text: "RUMO AO NATAL" },
            { text: "HASTA EL 14 DIC", bg: "#fff" },
          ]}
        />
        <Caption lines={["MÁS DE 75 AÑOS"]} />
        <Audio src={staticFile("tn_s4.mp3")} />
      </Sequence>

      {/* ===== S5 SEGUNDO GIRO: el tren mexicano real, tarjeta ===== */}
      <Sequence from={1415} durationInFrames={515}>
        <OffthreadVideo
          src={staticFile("tn_loop.mp4")}
          volume={0}
          startFrom={300}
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
              background: "#fff",
              borderRadius: 28,
              padding: 36,
              margin: "0 20px",
              boxShadow: "0 18px 50px rgba(0,0,0,0.5)",
              textAlign: "center",
            }}
          >
            <div
              style={{
                fontSize: 48,
                fontWeight: 900,
                color: "#0B7A3E",
                fontFamily: "Arial Black, sans-serif",
                marginBottom: 16,
              }}
            >
              🇲🇽 TREN NAVIDEÑO CPKC
            </div>
            <div style={{ fontSize: 54, fontWeight: 900, color: "#111", lineHeight: 1.25 }}>
              NL · COAH · SLP
              <br />
              GTO · MICH
            </div>
            <div
              style={{
                fontSize: 40,
                fontWeight: 900,
                color: "#E61A27",
                marginTop: 16,
                fontFamily: "Arial Black, sans-serif",
              }}
            >
              VERACRUZ: NO ❌ · TERMINA 12 DIC
            </div>
          </div>
        </div>
        <Caption lines={["VERACRUZ NO VA EN LA RUTA"]} />
        <Audio src={staticFile("tn_s5.mp3")} />
      </Sequence>

      {/* ===== S6 CIERRE: foto fija del tren alejándose — SIN créditos ===== */}
      <Sequence from={1930} durationInFrames={290}>
        <Img
          src={staticFile("tn_still.jpg")}
          style={{ width: "100%", height: "100%", objectFit: "cover" }}
        />
        <AbsoluteFill style={{ background: gradient }} />
        <TopCaption lines={[{ text: "¿TE LO CREÍSTE?", color: "#FFD400" }]} />
        <div
          style={{
            position: "absolute",
            left: 40,
            right: 40,
            bottom: 170,
            textAlign: "center",
          }}
        >
          <div style={{ color: "#FFD400", fontSize: 44, fontWeight: 900 }}>
            DÉJALO EN LOS COMENTARIOS 👇
          </div>
        </div>
        <Audio src={staticFile("tn_s6.mp3")} />
      </Sequence>
    </AbsoluteFill>
  );
};
