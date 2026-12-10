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

// "EL BORREGO" NAVA VS LOS MONTACHOQUES — video estilo V2. Voz Vos tierna.
// SIN créditos en pantalla (regla de Zamuel 2026-12-10: ni FROSTIX ni nombre de voz).
// DEBATE NEUTRAL: se presentan LAS DOS versiones, nadie es declarado culpable.
// El repost trae branding propio (en espacio 1080x1920): logo "MALLORCA TE
// INFORMA" arriba a la izquierda (x 0-540, y 0-630), pastilla "Crédito: Brenda
// Angel" arriba a la derecha (y ~195-255, SE CONSERVA: atribuye a la autora),
// caja de texto con la acusación abajo (y ~1545-1770, presente en el clip 0-~20s).
// DECISIÓN: no se recorta (un crop limpio es imposible; el zoom 2.5x destruiría
// la calidad). Los overlays propios cubren lo peor: chips arriba, tarjetas
// grandes centradas (tapan el centro y la parte baja del logo) y captions
// opacos abajo (tapan la caja de acusación, que es parcial). El logo asoma
// parcialmente en las esquinas: aceptable, es la marca de agua del repost.
// s1: 0-188 (5.64s) | s2: 188-711 (16.82s) | s3: 711-1220 (16.35s)
// s4: 1220-1721 (16.09s) | s5: 1721-2230 (16.35s) | s6: 2230-2461 (7.08s)
// Total: 2461 frames = 82.0 s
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

// Banda opaca inferior: tapa la caja de acusación del repost, que es un bloque
// de texto que CAMBIA por escena ("ACUSAN A 'EL BORREGO' NAVA...", "LA MUJER
// SEÑALÓ QUE SE DIO A LA FUGA...", "LE PEGÓ A NUESTRO COCHE..."). MEDIDO con
// detector de grises en los 30 s del clip fuente: el bloque llega hasta
// y ~1282 (caption "LA MUJER SEÑALÓ", t=14-19 s) y hasta y ~1383 (caption
// "ACUSAN...", t=0-11 s); desaparece a partir de t~20 s. Por eso la banda va
// de y 1220 a 1770 (60 px de margen sobre el punto más alto) y es NEGRO
// SÓLIDO. Las dos bandas anteriores fallaron por medir un solo cuadro
// (1490 y 1350). Va en S1-S5 (clip con bucle); S6 usa foto fija sin caja,
// así que no la lleva. Los captions se dibujan ENCIMA.
const BottomBand: React.FC = () => (
  <div
    style={{
      position: "absolute",
      left: 0,
      right: 0,
      bottom: 150,
      height: 550,
      background: "#000",
    }}
  />
);

// Caja opaca arriba (mismo estilo que Caption) para tapar el logo del repost
// en el cierre, donde la foto fija deja el logo muy visible.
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
        top: 200,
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

export const BorregoNava: React.FC = () => {
  const { fps } = useVideoConfig();
  const frame = useCurrentFrame();
  void fps;
  void frame;
  return (
    <AbsoluteFill style={{ background: "#0a0a0a", fontFamily: "Arial, sans-serif" }}>
      {/* ===== S1 HOOK: clip original muteado ===== */}
      <Sequence from={0} durationInFrames={188}>
        <OffthreadVideo
          src={staticFile("bn.mp4")}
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
          <Chip text="🤔 ¿A QUIÉN LE CREES?" delay={10} />
        </div>
        <BottomBand />
        <Caption lines={["UN FAMOSO, UN RASPÓN", "Y DOS VERSIONES"]} />
        <Audio src={staticFile("bn_s1.mp3")} />
      </Sequence>

      {/* ===== S2 VERSIÓN BRENDA (tarjeta roja): clip continúa ===== */}
      <Sequence from={188} durationInFrames={523}>
        <OffthreadVideo
          src={staticFile("bn.mp4")}
          volume={0}
          startFrom={188}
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
          <Chip text="VIADUCTO TLALPAN" bg="#fff" delay={40} />
        </div>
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
                color: "#c62828",
                fontFamily: "Arial Black, sans-serif",
                marginBottom: 16,
              }}
            >
              VERSIÓN BRENDA
            </div>
            <div style={{ fontSize: 54, fontWeight: 900, color: "#111", lineHeight: 1.2 }}>
              LE PEGÓ A MI CARRO
              <br />
              Y NO SE QUIERE BAJAR
            </div>
          </div>
        </div>
        <BottomBand />
        <Caption lines={["SE VA DANDO A LA FUGA, DICE ELLA"]} />
        <Audio src={staticFile("bn_s2.mp3")} />
      </Sequence>

      {/* ===== S3 VERSIÓN NAVA (tarjeta azul): bucle detrás ===== */}
      <Sequence from={711} durationInFrames={509}>
        <OffthreadVideo
          src={staticFile("bn_loop.mp4")}
          volume={0}
          startFrom={701}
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
              margin: "0 20px 28px",
              boxShadow: "0 18px 50px rgba(0,0,0,0.5)",
              textAlign: "center",
            }}
          >
            <div
              style={{
                fontSize: 48,
                fontWeight: 900,
                color: "#1565c0",
                fontFamily: "Arial Black, sans-serif",
                marginBottom: 16,
              }}
            >
              VERSIÓN NAVA
            </div>
            <div style={{ fontSize: 54, fontWeight: 900, color: "#111", lineHeight: 1.2 }}>
              NO HUBO CONTACTO
              <br />
              SON MONTACHOQUES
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
            <Chip text="VOLANTAZO" delay={30} />
            <Chip text="600 M DE PERSECUCIÓN" bg="#fff" delay={70} />
          </div>
        </div>
        <BottomBand />
        <Caption lines={["ÉL DICE QUE LO QUERÍAN EXTORSIONAR"]} />
        <Audio src={staticFile("bn_s3.mp3")} />
      </Sequence>

      {/* ===== S4 LOS HUECOS: tarjeta comparativa ===== */}
      <Sequence from={1220} durationInFrames={501}>
        <OffthreadVideo
          src={staticFile("bn_loop.mp4")}
          volume={0}
          startFrom={1210}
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
              margin: "0 40px 28px",
              boxShadow: "0 18px 50px rgba(0,0,0,0.5)",
              textAlign: "center",
            }}
          >
            <div style={{ fontSize: 80, fontWeight: 900, color: "#111", lineHeight: 1.1 }}>
              11:00 <span style={{ color: "#c62828" }}>VS</span> 1:30 PM
            </div>
            <div style={{ fontSize: 40, fontWeight: 900, color: "#555", marginTop: 16 }}>
              NADA <span style={{ color: "#c62828" }}>VS</span> RASPÓN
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
            <Chip text="¿HORA DISTINTA?" delay={30} />
            <Chip text="¿GOLPE O NO?" bg="#fff" delay={70} />
          </div>
        </div>
        <BottomBand />
        <Caption lines={["EL ÚNICO GOLPE VISIBLE:", "EL DEL ESPEJO"]} />
        <Audio src={staticFile("bn_s4.mp3")} />
      </Sequence>

      {/* ===== S5 LOS DATOS: tarjeta REPUVE ===== */}
      <Sequence from={1721} durationInFrames={509}>
        <OffthreadVideo
          src={staticFile("bn_loop.mp4")}
          volume={0}
          startFrom={1711}
          style={{ width: "100%", height: "100%", objectFit: "cover" }}
        />
        <AbsoluteFill
          style={{
            background:
              "linear-gradient(to top, rgba(0,0,0,0.9) 0%, rgba(0,0,0,0.4) 50%, rgba(0,0,0,0.6) 100%)",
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
              margin: "0 40px 28px",
              boxShadow: "0 18px 50px rgba(0,0,0,0.5)",
              textAlign: "center",
            }}
          >
            <div
              style={{
                fontSize: 56,
                fontWeight: 900,
                color: "#2e7d32",
                fontFamily: "Arial Black, sans-serif",
                marginBottom: 16,
              }}
            >
              REPUVE LIMPIO
            </div>
            <div style={{ fontSize: 32, fontWeight: 900, color: "#111", lineHeight: 1.4 }}>
              CHEVY 1994 · SIN ROBO NI DELITOS
            </div>
            <div style={{ fontSize: 30, color: "#555", marginTop: 14, lineHeight: 1.4 }}>
              IBAN AL HOSPITAL DE TRAUMATOLOGÍA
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
            <Chip text="SIN ANTECEDENTES" delay={30} />
            <Chip text="NADIE LO VIO" bg="#fff" delay={70} />
          </div>
        </div>
        <BottomBand />
        <Caption lines={["NADIE HA PROBADO", "QUIÉN MIENTE"]} />
        <Audio src={staticFile("bn_s5.mp3")} />
      </Sequence>

      {/* ===== S6 CIERRE: foto fija de Nava grabando — SIN créditos ===== */}
      <Sequence from={2230} durationInFrames={231}>
        <Img
          src={staticFile("bn_still.jpg")}
          style={{ width: "100%", height: "100%", objectFit: "cover" }}
        />
        <AbsoluteFill
          style={{
            background:
              "linear-gradient(to top, rgba(0,0,0,0.95) 0%, rgba(0,0,0,0.15) 55%, rgba(0,0,0,0.6) 100%)",
          }}
        />
        <TopCaption
          lines={[
            { text: "CHOQUE O MONTACHOQUES", color: "#FFD400" },
            { text: "¿TÚ A QUIÉN LE CREES?", color: "#fff" },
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
        <Audio src={staticFile("bn_s6.mp3")} />
      </Sequence>
    </AbsoluteFill>
  );
};
