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

// CINÉPOLIS "TRAE TU CANASTA" — video estilo V2. Voz Vos tierna. SIN créditos en pantalla
// (regla de Zamuel 2026-12-10: ni FROSTIX ni nombre de voz).
// Clip principal: el TINACO Rotoplas (TikTok @joshuamhanma, 3.9M views, 794.6K likes).
// El tinaco es metraje crudo LIMPIO, sin texto del autor: sin restricción de zona en
// S1/S2/S3/S5/S6. El ataúd (solo S4) es 1080x1440 (3:4); con objectFit cover se escala
// x1.333 y su texto "¿Creen que alguien nos supere? (Pachuca mágico)" queda en
// y ~373-573 en el espacio 1080x1920: en S4 títulos a top 200 y tarjetas a top 620+,
// nunca en 360-590.
// s1: 0-390 (12.38s) | s2: 390-863 (15.15s) | s3: 863-1509 (20.92s)
// s4: 1509-1966 (14.60s) | s5: 1966-2538 (18.44s) | s6: 2538-2720 (5.46s)
// Total: 2720 frames = 90.7 s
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

export const Cinepolis: React.FC = () => {
  const { fps } = useVideoConfig();
  const frame = useCurrentFrame();
  void fps;
  void frame;
  return (
    <AbsoluteFill style={{ background: "#0a0a0a", fontFamily: "Arial, sans-serif" }}>
      {/* ===== S1 HOOK: tinaco cargado por el centro comercial ===== */}
      <Sequence from={0} durationInFrames={390}>
        <OffthreadVideo
          src={staticFile("cp.mp4")}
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
          <Chip text="🛢️ ¿UN TINACO EN EL CINE?" delay={10} />
        </div>
        <Caption lines={["450 LITROS", "POR $169 🍿"]} />
        <Audio src={staticFile("cp_s1.mp3")} />
      </Sequence>

      {/* ===== S2 LA PROMO: bucle del tinaco ===== */}
      <Sequence from={390} durationInFrames={473}>
        <OffthreadVideo
          src={staticFile("cp_loop.mp4")}
          volume={0}
          startFrom={390}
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
          <Chip text="TRAE TU CANASTA" delay={10} />
          <Chip text="$169" bg="#fff" delay={40} />
        </div>
        <div
          style={{
            position: "absolute",
            top: 200,
            left: 40,
            right: 40,
            textAlign: "center",
          }}
        >
          <div
            style={{
              color: "#FFD400",
              fontSize: 56,
              fontWeight: 900,
              fontFamily: "Arial Black, sans-serif",
            }}
          >
            CUALQUIER RECIPIENTE
          </div>
          <div style={{ color: "#fff", fontSize: 44, fontWeight: 900, marginTop: 8 }}>
            25 AL 27 DE NOVIEMBRE
          </div>
        </div>
        <Caption lines={["SOLO TRADICIONAL Y MI CINE", "EN VIP, NO"]} />
        <Audio src={staticFile("cp_s2.mp3")} />
      </Sequence>

      {/* ===== S3 LA ESCALADA: tarjeta con el ranking del caos ===== */}
      <Sequence from={863} durationInFrames={646}>
        <OffthreadVideo
          src={staticFile("cp_loop.mp4")}
          volume={0}
          startFrom={863}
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
            EL RANKING DEL CAOS
          </div>
          <div
            style={{
              background: "#fff",
              borderRadius: 28,
              padding: 36,
              margin: "0 20px 28px",
              boxShadow: "0 18px 50px rgba(0,0,0,0.5)",
            }}
          >
            <div style={{ fontSize: 40, fontWeight: 900, color: "#111", lineHeight: 1.5 }}>
              🌀 TAMBOR DE LAVADORA ROSA
              <br />
              🛒 CARRETILLA
              <br />
              🚽 TAZA DE BAÑO NUEVA
              <br />
              🍲 OLLA TAMALERA 15 L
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
            <Chip text="MAZATLÁN" delay={30} />
            <Chip text="PACHUCA" bg="#fff" delay={70} />
          </div>
        </div>
        <Caption lines={["Y HASTA ESTUCHES", "DE GUITARRA 🎸"]} />
        <Audio src={staticFile("cp_s3.mp3")} />
      </Sequence>

      {/* ===== S4 EL ATAÚD: clip del ataúd (respeta su zona de texto y 373-573) ===== */}
      <Sequence from={1509} durationInFrames={457}>
        <OffthreadVideo
          src={staticFile("cp_ataud.mp4")}
          volume={0}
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
              lineHeight: 1.15,
            }}
          >
            EL ATAÚD SE LLEVÓ
            <br />
            LAS PALMAS
          </div>
        </div>
        <div
          style={{
            position: "absolute",
            top: 620,
            left: 40,
            right: 40,
          }}
        >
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
              81 MIL LIKES
            </div>
            <div style={{ fontSize: 40, fontWeight: 900, color: "#111", marginTop: 16, lineHeight: 1.3 }}>
              ¿CREEN QUE ALGUIEN
              <br />
              NOS SUPERE?
            </div>
          </div>
        </div>
        <Caption lines={["PACHUCA MÁGICO ✨"]} />
        <Audio src={staticFile("cp_s4.mp3")} />
      </Sequence>

      {/* ===== S5 EL GIRO: el tinaco jamás se llenó ===== */}
      <Sequence from={1966} durationInFrames={572}>
        <OffthreadVideo
          src={staticFile("cp_loop.mp4")}
          volume={0}
          startFrom={1966}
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
            top: 70,
            left: 40,
            display: "flex",
            gap: 14,
            flexWrap: "wrap",
            width: 1000,
          }}
        >
          <Chip text="EL GIRO 🤯" delay={10} />
        </div>
        <div
          style={{
            position: "absolute",
            top: 620,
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
            <div style={{ fontSize: 52, fontWeight: 900, color: "#111", lineHeight: 1.25 }}>
              EL TINACO JAMÁS
              <br />
              SE LLENÓ
            </div>
            <div style={{ fontSize: 34, fontWeight: 900, color: "#555", marginTop: 16, lineHeight: 1.35 }}>
              SOLO 2 CANASTAS · ~470 G POR PAGO
            </div>
            <div style={{ fontSize: 34, fontWeight: 900, color: "#8b0000", marginTop: 14, lineHeight: 1.35 }}>
              CINÉPOLIS SUBIÓ SU COMPILADO 📱
              <br />
              127 MIL LIKES
            </div>
          </div>
        </div>
        <Caption lines={["CON $169 NO ALCANZABA"]} />
        <Audio src={staticFile("cp_s5.mp3")} />
      </Sequence>

      {/* ===== S6 CIERRE: foto fija del tinaco en el mostrador — SIN créditos ===== */}
      <Sequence from={2538} durationInFrames={182}>
        <Img
          src={staticFile("cp_still.jpg")}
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
          ¿INGENIO MEXICANO
          <br />
          O ABUSO DE LA PROMO? 🤔
          <br />
          <span style={{ color: "#fff" }}>¿TÚ QUÉ HUBIERAS LLEVADO?</span>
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
          <div style={{ color: "#FFD400", fontSize: 40, fontWeight: 900 }}>
            CUÉNTAME EN LOS COMENTARIOS 👇
          </div>
        </div>
        <Audio src={staticFile("cp_s6.mp3")} />
      </Sequence>
    </AbsoluteFill>
  );
};
