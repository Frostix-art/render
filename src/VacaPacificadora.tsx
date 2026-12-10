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

// LA VACA PACIFICADORA "LOLA" — video estilo V2.
// Voz Vos tierna. SIN créditos en pantalla (regla de Zamuel 2026-12-10).
// Fuentes: Azteca Puebla / Bajío / Veracruz, UnoTV, Heraldo de México,
// Minuto30, La Tribuna (Honduras), Reporteros del Sur (X, 7 dic 2026).
// Original: El País Honduras (va.mp4, 54.38s, 360x636) — NO se encontró
// TikTok original limpio tras un intento de búsqueda (solo ediciones de
// noticias y reposts). Clip limpio: SIN marcas de agua, SIN textos ni
// banners en TODO el clip (verificado cuadro por cuadro, 1 por segundo).
// CAVEAT: fuente 360x636, el render 2K se verá suave (honesto al entregar).
// ZONAS DE TEXTO PROPIO DEL CLIP: ninguna. Libre para chips (top 70),
// títulos, tarjetas centradas y captions abajo en todos los segmentos.
// Timeline del clip: 0-20s pelea de los dos hombres; 21-30s la vaca
// embiste (a 21s hay un paneo rápido a la puerta del auto, <1s — S3
// empieza en 22s para evitarlo); 28-36s separación, uno en el pasto;
// 40-54s la vaca se aleja, carretera vacía (mototaxis al final).
// s1: 0-256 (7.92s) | s2: 256-713 (14.60s) | s3: 713-983 (8.39s)
// s4: 983-1230 (7.63s) | s5: 1230-1626 (12.59s) | s6: 1626-1934 (9.67s)
// Total: 1934 frames = 64.5 s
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

export const VacaPacificadora: React.FC = () => {
  const { fps } = useVideoConfig();
  const frame = useCurrentFrame();
  void fps;
  void frame;
  return (
    <AbsoluteFill style={{ background: "#0a0a0a", fontFamily: "Arial, sans-serif" }}>
      {/* ===== S1 HOOK: pelea en la carretera ===== */}
      <Sequence from={0} durationInFrames={256}>
        <OffthreadVideo
          src={staticFile("va.mp4")}
          volume={0}
          style={{ width: "100%", height: "100%", objectFit: "cover" }}
        />
        <AbsoluteFill style={{ background: gradient }} />
        <ChipsRow
          chips={[
            { text: "🐄 LLEGA EL ÁRBITRO" },
            { text: "HONDURAS", bg: "#fff" },
          ]}
        />
        <Caption lines={["SE ESTABAN AGARRANDO A GOLPES…"]} />
        <Audio src={staticFile("va_s1.mp3")} />
      </Sequence>

      {/* ===== S2 EL CONTEXTO: sigue la pelea ===== */}
      <Sequence from={256} durationInFrames={457}>
        <OffthreadVideo
          src={staticFile("va.mp4")}
          volume={0}
          startFrom={256}
          style={{ width: "100%", height: "100%", objectFit: "cover" }}
        />
        <AbsoluteFill style={{ background: gradient }} />
        <ChipsRow
          chips={[
            { text: "6 DIC 2026" },
            { text: "CARRETERA CA-13", bg: "#fff" },
          ]}
        />
        <Caption lines={["LA PELEA PARÓ EL TRÁNSITO"]} />
        <Audio src={staticFile("va_s2.mp3")} />
      </Sequence>

      {/* ===== S3 ENTRA LOLA: bucle desde 22s, la vaca embiste ===== */}
      <Sequence from={713} durationInFrames={270}>
        <OffthreadVideo
          src={staticFile("va_loop.mp4")}
          volume={0}
          startFrom={660}
          style={{ width: "100%", height: "100%", objectFit: "cover" }}
        />
        <AbsoluteFill style={{ background: gradient }} />
        <ChipsRow
          chips={[
            { text: "🐄 LOLA" },
            { text: "SALE DEL MONTE", bg: "#fff" },
          ]}
        />
        <Caption lines={["SE METIÓ EN MEDIO A TOPES"]} />
        <Audio src={staticFile("va_s3.mp3")} />
      </Sequence>

      {/* ===== S4 LA SEPARACIÓN: bucle desde 28s, uno en el pasto ===== */}
      <Sequence from={983} durationInFrames={247}>
        <OffthreadVideo
          src={staticFile("va_loop.mp4")}
          volume={0}
          startFrom={840}
          style={{ width: "100%", height: "100%", objectFit: "cover" }}
        />
        <AbsoluteFill style={{ background: gradient }} />
        <ChipsRow
          chips={[
            { text: "¡A CORNADAS!" },
            { text: "SEPARADOS", bg: "#fff" },
          ]}
        />
        <Caption lines={["UNO TERMINÓ EN EL PASTO"]} />
        <Audio src={staticFile("va_s4.mp3")} />
      </Sequence>

      {/* ===== S5 EL MEME: tarjeta centrada sobre bucle desde 40s ===== */}
      <Sequence from={1230} durationInFrames={396}>
        <OffthreadVideo
          src={staticFile("va_loop.mp4")}
          volume={0}
          startFrom={1200}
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
              LA VACA SE CANSÓ DE LA PELEA
            </div>
            <div style={{ fontSize: 54, fontWeight: 900, color: "#111", lineHeight: 1.2 }}>
              Y PUSO ORDEN
              <br />
              A CORNADAS
            </div>
          </div>
        </div>
        <Caption lines={["EN REDES YA ES LOLA"]} />
        <Audio src={staticFile("va_s5.mp3")} />
      </Sequence>

      {/* ===== S6 CIERRE: foto fija carretera vacía — SIN créditos ===== */}
      <Sequence from={1626} durationInFrames={308}>
        <Img
          src={staticFile("va_still.jpg")}
          style={{ width: "100%", height: "100%", objectFit: "cover" }}
        />
        <AbsoluteFill style={{ background: gradient }} />
        <TopCaption
          lines={[
            { text: "¿QUÉ OTRO ÁRBITRO ANIMAL", color: "#FFD400" },
            { text: "FALTA POR VER?", color: "#fff" },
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
        <Audio src={staticFile("va_s6.mp3")} />
      </Sequence>
    </AbsoluteFill>
  );
};
