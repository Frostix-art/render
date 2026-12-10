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

// SANTA DE LOS CABOS Y SU TRINEO DE LOMITOS — video estilo V2.
// Voz Vos tierna. SIN créditos en pantalla (regla de Zamuel 2026-12-10).
// Fuentes: Infobae México 9 dic 2026, Azteca Veracruz 10 dic 2026,
// Con Acento, Sinaloa en Línea.
// Original usado: YouTube Short https://www.youtube.com/shorts/GRWEDdj2kxI
// (paquete Azteca Noticias "SANTA CLAUS MEXA", VP9 1080x1920, 36.78s).
// NO se encontró TikTok original limpio: el reel de @bajacaliforniasur.mx
// no se pudo extraer con yt-dlp (login requerido); el archivo de TikTok
// @PERRUBE en disco es OTRO video (un perrito en interior, de día).
// USADO SOLO: YT t=18-30s (12s: espejo, carrito, señor atrás, perros) y
// t=33-36s (3s: el señor empuja corriendo). El tramo t=0-17s NO se usa:
// trae rótulos de Azteca que afirman el rescate como hecho ("Rescata y
// alimenta perros callejeros", "Sin grandes recursos..."), lo que chocaría
// con la cautela del guion (rescate NO confirmado, solo rumor de vecinos).
// ZONAS DE TEXTO PROPIO DEL CLIP en los tramos usados (1080x1920):
// - pastilla "LOS CABOS" arriba-izquierda (x ~80-290, y ~270-330)
// - logo "AZTECA NOTICIAS" arriba-derecha (x ~770-1010, y ~270-380)
// - "Video: Perrube" chiquito abajo-izquierda (x ~80-260, y ~1560-1600)
// Layout propio: chips top 70 (y 70-145, por encima de y 270), captions de
// UNA línea abajo (bottom 150 → y ~1679-1770, por debajo del "Video:
// Perrube"), tarjeta S5 top 560 (zona limpia en los tramos usados).
// NO usar TopCaption sobre el clip (chocaría con LOS CABOS / AZTECA);
// en S6 (foto fija) TopCaption de UNA línea en top 170 (y ~170-250).
// s1: 0-185 (5.54s) | s2: 185-595 (13.06s) | s3: 595-919 (10.19s)
// s4: 919-1191 (8.46s) | s5: 1191-1560 (11.68s) | s6: 1560-1823 (8.15s)
// Total: 1823 frames = 60.8 s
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

export const SantaLosCabos: React.FC = () => {
  const { fps } = useVideoConfig();
  const frame = useCurrentFrame();
  void fps;
  void frame;
  return (
    <AbsoluteFill style={{ background: "#0a0a0a", fontFamily: "Arial, sans-serif" }}>
      {/* ===== S1 HOOK: espejo + carrito ===== */}
      <Sequence from={0} durationInFrames={185}>
        <OffthreadVideo
          src={staticFile("sl_loop.mp4")}
          volume={0}
          style={{ width: "100%", height: "100%", objectFit: "cover" }}
        />
        <AbsoluteFill style={{ background: gradient }} />
        <ChipsRow
          chips={[
            { text: "🎅 CAMBIÓ LOS RENOS" },
            { text: "LOS CABOS", bg: "#fff" },
          ]}
        />
        <Caption lines={["SANTA CAMBIÓ LOS RENOS"]} />
        <Audio src={staticFile("sl_s1.mp3")} />
      </Sequence>

      {/* ===== S2 EL TRINEO: señor atrás del carrito ===== */}
      <Sequence from={185} durationInFrames={410}>
        <OffthreadVideo
          src={staticFile("sl_loop.mp4")}
          volume={0}
          startFrom={185}
          style={{ width: "100%", height: "100%", objectFit: "cover" }}
        />
        <AbsoluteFill style={{ background: gradient }} />
        <ChipsRow
          chips={[
            { text: "DE NOCHE" },
            { text: "ZONA COMERCIAL", bg: "#fff" },
          ]}
        />
        <Caption lines={["UN CARRITO DE SÚPER"]} />
        <Audio src={staticFile("sl_s2.mp3")} />
      </Sequence>

      {/* ===== S3 PASAJEROS VIP: canasta, grisito, garrafón ===== */}
      <Sequence from={595} durationInFrames={324}>
        <OffthreadVideo
          src={staticFile("sl_loop.mp4")}
          volume={0}
          startFrom={595}
          style={{ width: "100%", height: "100%", objectFit: "cover" }}
        />
        <AbsoluteFill style={{ background: gradient }} />
        <ChipsRow
          chips={[
            { text: "🐶 PASAJEROS VIP" },
            { text: "EN LA CANASTA", bg: "#fff" },
          ]}
        />
        <Caption lines={["HASTA UN GARRAFÓN LLEVA"]} />
        <Audio src={staticFile("sl_s3.mp3")} />
      </Sequence>

      {/* ===== S4 SE BAJA Y EMPUJA: loop del empuje ===== */}
      <Sequence from={919} durationInFrames={272}>
        <OffthreadVideo
          src={staticFile("sl_push_loop.mp4")}
          volume={0}
          style={{ width: "100%", height: "100%", objectFit: "cover" }}
        />
        <AbsoluteFill style={{ background: gradient }} />
        <ChipsRow
          chips={[
            { text: "¡A EMPUJAR!" },
            { text: "SE BAJÓ", bg: "#fff" },
          ]}
        />
        <Caption lines={["EMPUJA CORRIENDO"]} />
        <Audio src={staticFile("sl_s4.mp3")} />
      </Sequence>

      {/* ===== S5 EL RUMOR DEL RESCATE: tarjeta centrada ===== */}
      <Sequence from={1191} durationInFrames={369}>
        <OffthreadVideo
          src={staticFile("sl_loop.mp4")}
          volume={0}
          startFrom={919}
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
                color: "#E61A27",
                fontFamily: "Arial Black, sans-serif",
                marginBottom: 16,
              }}
            >
              DICEN QUE RESCATA PERRITOS
            </div>
            <div style={{ fontSize: 54, fontWeight: 900, color: "#111", lineHeight: 1.2 }}>
              PERO NADIE LO HA
              <br />
              CONFIRMADO
            </div>
            <div
              style={{
                fontSize: 40,
                fontWeight: 900,
                color: "#555",
                marginTop: 16,
                fontFamily: "Arial Black, sans-serif",
              }}
            >
              Y NO TODOS ESTÁN DE ACUERDO
            </div>
          </div>
        </div>
        <Caption lines={["EL DEBATE ESTÁ ABIERTO"]} />
        <Audio src={staticFile("sl_s5.mp3")} />
      </Sequence>

      {/* ===== S6 CIERRE: foto fija del empuje — SIN créditos ===== */}
      <Sequence from={1560} durationInFrames={263}>
        <Img
          src={staticFile("sl_still.jpg")}
          style={{ width: "100%", height: "100%", objectFit: "cover" }}
        />
        <AbsoluteFill style={{ background: gradient }} />
        <TopCaption lines={[{ text: "¿RENOS O LOMITOS?", color: "#FFD400" }]} />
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
        <Audio src={staticFile("sl_s6.mp3")} />
      </Sequence>
    </AbsoluteFill>
  );
};
