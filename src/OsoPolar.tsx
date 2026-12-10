import React from "react";
import {
  AbsoluteFill,
  Audio,
  OffthreadVideo,
  Sequence,
  spring,
  staticFile,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";

// OSO POLAR CARAVANA COCA-COLA "FARMEANDO AURA" — video estilo V2.
// Voz Vos tierna. SIN créditos en pantalla (regla de Zamuel 2026-12-10).
// Fuentes: Infobae México 8 dic 2026, corroborado por Sin Filtros.
// Originales: Puebla @jou.vergara (op.mp4, 28.57s, 720x1280) — principal;
// Morelia @elixcris (op_mo.mp4, 19.76s, 576x1024) — SEGUNDO ÁNGULO DEL
// MISMO CASO (no es un segundo caso distinto).
// ZONAS DE TEXTO PROPIO DE LOS CLIPS (medido con detector en todo el clip):
// - Puebla: texto del creador "Farmeando aura / el osito coca cola" + emojis,
//   GRANDE y centrado-arriba: x ~110-735, y ~425-660 (espacio 1080x1920),
//   presente TODO el clip (verificado en cuadro a 30s a resolución completa).
//   Se deja visible (caption del creador, en tema, como el "Obvi en
//   Chignahuapan!!" del OVNI). Por eso: chips arriba (top 70), títulos de
//   una línea (top 200), TopCaption S6 a top 170 (termina ~360), tarjetas
//   solo a top 720+ en segmentos Puebla, captions abajo. NADA propio en
//   x 110-735, y 400-680.
// - Morelia: SIN texto propio. Libre; el oso llena el cuadro, así que en
//   S2/S3 solo chips + caption y la tarjeta centrada solo en S5 (donde la
//   tarjeta ES el contenido: el giro CR7).
// s1: 0-156 (4.57s) | s2: 156-657 (16.09s) | s3: 657-951 (9.17s)
// s4: 951-1209 (7.99s) | s5: 1209-1714 (16.22s) | s6: 1714-1885 (5.07s)
// Total: 1885 frames = 62.8 s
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

export const OsoPolar: React.FC = () => {
  const { fps } = useVideoConfig();
  const frame = useCurrentFrame();
  void fps;
  void frame;
  return (
    <AbsoluteFill style={{ background: "#0a0a0a", fontFamily: "Arial, sans-serif" }}>
      {/* ===== S1 HOOK: Puebla, carro alegórico ===== */}
      <Sequence from={0} durationInFrames={156}>
        <OffthreadVideo
          src={staticFile("op.mp4")}
          volume={0}
          style={{ width: "100%", height: "100%", objectFit: "cover" }}
        />
        <AbsoluteFill style={{ background: gradient }} />
        <ChipsRow
          chips={[
            { text: "🐻‍❄️ FARMEANDO AURA" },
            { text: "CARAVANA COCA-COLA", bg: "#fff" },
          ]}
        />
        <Caption lines={["EL OSO DEJÓ DE SALUDAR…"]} />
        <Audio src={staticFile("op_s1.mp3")} />
      </Sequence>

      {/* ===== S2 QUÉ ES FARMEAR AURA: Morelia primer plano ===== */}
      <Sequence from={156} durationInFrames={501}>
        <OffthreadVideo
          src={staticFile("op_mo.mp4")}
          volume={0}
          style={{ width: "100%", height: "100%", objectFit: "cover" }}
        />
        <AbsoluteFill style={{ background: gradient }} />
        <ChipsRow
          chips={[
            { text: "✌️ SIX SEVEN" },
            { text: "🫰 CORAZONES COREANOS", bg: "#fff" },
          ]}
        />
        <Caption lines={["SIN ESFUERZO, PURA PRESENCIA"]} />
        <Audio src={staticFile("op_s2.mp3")} />
      </Sequence>

      {/* ===== S3 MORELIA 29 NOV: bucle Morelia ===== */}
      <Sequence from={657} durationInFrames={294}>
        <OffthreadVideo
          src={staticFile("op_mo_loop.mp4")}
          volume={0}
          startFrom={501}
          style={{ width: "100%", height: "100%", objectFit: "cover" }}
        />
        <AbsoluteFill style={{ background: gradient }} />
        <ChipsRow
          chips={[
            { text: "29 NOV 2026" },
            { text: "MORELIA, MICHOACÁN", bg: "#fff" },
          ]}
        />
        <Caption lines={["EL PRIMER CLIP MILLONARIO"]} />
        <Audio src={staticFile("op_s3.mp3")} />
      </Sequence>

      {/* ===== S4 PUEBLA 2 DIC: bucle Puebla ===== */}
      <Sequence from={951} durationInFrames={258}>
        <OffthreadVideo
          src={staticFile("op_loop.mp4")}
          volume={0}
          startFrom={156}
          style={{ width: "100%", height: "100%", objectFit: "cover" }}
        />
        <AbsoluteFill style={{ background: gradient }} />
        <ChipsRow
          chips={[
            { text: "2 DIC 2026" },
            { text: "PUEBLA", bg: "#fff" },
          ]}
        />
        <Caption lines={["MILES LO VIERON EN VIVO"]} />
        <Audio src={staticFile("op_s4.mp3")} />
      </Sequence>

      {/* ===== S5 EL GIRO CR7: tarjeta centrada sobre bucle Morelia ===== */}
      <Sequence from={1209} durationInFrames={505}>
        <OffthreadVideo
          src={staticFile("op_mo_loop.mp4")}
          volume={0}
          startFrom={795}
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
              EN 2021, CR7 APARTÓ LA COCA
            </div>
            <div style={{ fontSize: 54, fontWeight: 900, color: "#111", lineHeight: 1.2 }}>
              HOY LA MASCOTA
              <br />
              COPIA SUS POSES
            </div>
          </div>
        </div>
        <Caption lines={["LAS FAMOSAS BATALLAS DE AURA"]} />
        <Audio src={staticFile("op_s5.mp3")} />
      </Sequence>

      {/* ===== S6 CIERRE: bucle Puebla — SIN créditos ===== */}
      <Sequence from={1714} durationInFrames={171}>
        <OffthreadVideo
          src={staticFile("op_loop.mp4")}
          volume={0}
          startFrom={414}
          style={{ width: "100%", height: "100%", objectFit: "cover" }}
        />
        <AbsoluteFill style={{ background: gradient }} />
        <TopCaption
          lines={[
            { text: "LA CARAVANA SIGUE DE GIRA", color: "#FFD400" },
            { text: "¿QUÉ HARÁ EL OSITO AHORA?", color: "#fff" },
          ]}
        />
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
        <Audio src={staticFile("op_s6.mp3")} />
      </Sequence>
    </AbsoluteFill>
  );
};
