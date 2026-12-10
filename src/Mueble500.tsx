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

// V2 REMAKE COMPLETO. Voz Vos tierna, Fish Audio s2.1-pro-free.
// Guion reescrito de cero (GUION-V2.md): hook, contexto, despido, oficiales,
// ola de marcas (Huevo video, Sico, Dragonzitos imagen, Bon o Bon imagen +
// reel), actualización Vollmond, cierre.
// s1: 0-208 (6.32s) | s2: 208-567 (11.34s) | s3: 567-915 (10.97s)
// s4: 915-1255 (10.71s) | s5: 1255-1962 (22.94s) | s6: 1962-2424 (14.79s)
// s7: 2424-2682 (7.97s)
// Total: 2682 frames = 89.4 s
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

const XCard: React.FC<{
  handle: string;
  name: string;
  date: string;
  quote: string;
  tag: string;
  tagBg: string;
  delay: number;
}> = ({ handle, name, date, quote, tag, tagBg, delay }) => {
  const frame = useCurrentFrame();
  const s = pop(frame, FPS, delay);
  const y = interpolate(frame - delay, [0, 20], [60, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  return (
    <div
      style={{
        transform: `scale(${s}) translateY(${y}px)`,
        background: "#fff",
        borderRadius: 28,
        padding: 36,
        margin: "0 40px 28px",
        boxShadow: "0 18px 50px rgba(0,0,0,0.5)",
        fontFamily: "Arial, sans-serif",
      }}
    >
      <div style={{ display: "flex", alignItems: "center", marginBottom: 14 }}>
        <div
          style={{
            width: 64,
            height: 64,
            borderRadius: "50%",
            background: "#111",
            color: "#fff",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            fontSize: 34,
            fontWeight: 900,
            marginRight: 16,
          }}
        >
          X
        </div>
        <div>
          <div style={{ fontSize: 34, fontWeight: 900, color: "#111" }}>
            {name}
          </div>
          <div style={{ fontSize: 28, color: "#536471" }}>
            {handle} · {date}
          </div>
        </div>
        <div
          style={{
            marginLeft: "auto",
            background: tagBg,
            color: "#fff",
            fontWeight: 900,
            fontSize: 28,
            padding: "10px 18px",
            borderRadius: 999,
          }}
        >
          {tag}
        </div>
      </div>
      <div style={{ fontSize: 36, lineHeight: 1.35, color: "#111" }}>
        {quote}
      </div>
    </div>
  );
};

const TimelineCard: React.FC<{ title: string; sub: string; delay: number }> = ({
  title,
  sub,
  delay,
}) => {
  const frame = useCurrentFrame();
  return (
    <div
      style={{
        transform: `scale(${pop(frame, FPS, delay)})`,
        background: "#fff",
        borderRadius: 24,
        margin: "0 50px 24px",
        padding: "26px 32px",
      }}
    >
      <div style={{ fontSize: 42, fontWeight: 900, color: "#111" }}>{title}</div>
      <div style={{ fontSize: 32, color: "#555" }}>{sub}</div>
    </div>
  );
};

const BrandCard: React.FC<{
  title: string;
  titleBg: string;
  lines: string[];
  delay: number;
}> = ({ title, titleBg, lines, delay }) => {
  const frame = useCurrentFrame();
  return (
    <div
      style={{
        transform: `scale(${pop(frame, FPS, delay)})`,
        background: "#fff",
        borderRadius: 24,
        margin: "0 50px 24px",
        padding: "26px 32px",
        boxShadow: "0 18px 50px rgba(0,0,0,0.5)",
      }}
    >
      <div
        style={{
          display: "inline-block",
          background: titleBg,
          color: "#fff",
          fontSize: 32,
          fontWeight: 900,
          padding: "8px 18px",
          borderRadius: 999,
          marginBottom: 10,
        }}
      >
        {title}
      </div>
      {lines.map((l, i) => (
        <div key={i} style={{ fontSize: 36, lineHeight: 1.3, color: "#111", fontWeight: 700 }}>
          {l}
        </div>
      ))}
    </div>
  );
};

export const Mueble500: React.FC = () => {
  const { fps } = useVideoConfig();
  const frame = useCurrentFrame();
  void fps;
  void frame;
  return (
    <AbsoluteFill style={{ background: "#0a0a0a", fontFamily: "Arial, sans-serif" }}>
      {/* ===== S1 HOOK: Paprika, video muteado ===== */}
      <Sequence from={0} durationInFrames={208}>
        <OffthreadVideo
          src={staticFile("paprika.mp4")}
          volume={0}
          style={{ width: "100%", height: "100%", objectFit: "cover" }}
        />
        <AbsoluteFill
          style={{
            background:
              "linear-gradient(to top, rgba(0,0,0,0.9) 0%, rgba(0,0,0,0.15) 55%, rgba(0,0,0,0.55) 100%)",
          }}
        />
        <div style={{ position: "absolute", top: 90, left: 40, right: 40 }}>
          <div
            style={{
              color: "#FFD400",
              fontSize: 46,
              fontWeight: 900,
              fontFamily: "Arial Black, sans-serif",
            }}
          >
            ¡UN CARTÓN DE $500!
          </div>
          <div
            style={{
              color: "#fff",
              fontSize: 72,
              fontWeight: 900,
              lineHeight: 1.05,
              fontFamily: "Arial Black, sans-serif",
            }}
          >
            TUMBÓ A DOS
            <br />
            MARCAS GIGANTES
          </div>
        </div>
        <Caption lines={["¿CÓMO?", "¡CON UN MICHI DE POR MEDIO! 🐱"]} />
        <Audio src={staticFile("s1.mp3")} />
      </Sequence>

      {/* ===== S2 CONTEXTO: Paprika continúa ===== */}
      <Sequence from={208} durationInFrames={359}>
        <OffthreadVideo
          src={staticFile("paprika.mp4")}
          volume={0}
          startFrom={150}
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
          <Chip text="2 DIC 2026" delay={10} />
          <Chip text="EN LA BASURA" bg="#fff" delay={40} />
          <Chip text="$500 PESOS" delay={80} />
          <Chip text="PARA SUS GATOS 🐱" bg="#fff" delay={120} />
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
          20.7M VISTAS
          <div style={{ color: "#fff", fontSize: 44 }}>3.1M LIKES · @paprika_lilith</div>
        </div>
        <Caption lines={["LO VENDE DE BROMA…", "Y EL VIDEO EXPLOTA 💥"]} />
        <Audio src={staticFile("s2.mp3")} />
      </Sequence>

      {/* ===== S3 DESPIDO: timeline, video de Paprika en bucle detrás ===== */}
      <Sequence from={567} durationInFrames={348}>
        <OffthreadVideo
          src={staticFile("paprika_loop.mp4")}
          volume={0}
          startFrom={510}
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
            top: 110,
            left: 40,
            right: 40,
          }}
        >
          <div
            style={{
              color: "#fff",
              fontSize: 66,
              fontWeight: 900,
              textAlign: "center",
              fontFamily: "Arial Black, sans-serif",
              marginBottom: 40,
            }}
          >
            PERO LLEGA EL GIRO 😱
          </div>
          <TimelineCard title="EL PROVEEDOR RECLAMA EL CARTÓN" sub="Furioso, hasta su casa" delay={10} />
          <TimelineCard title="ELLA LO DEVUELVE" sub="Pensó que ahí quedaba" delay={70} />
          <TimelineCard title="3 DIC: “YA NO VENGAS”" sub="Recursos Humanos la da de baja" delay={130} />
          <TimelineCard title="NO LE DICEN QUÉ REGLA ROMPIÓ" sub="Y ella no firma nada" delay={190} />
        </div>
        <Audio src={staticFile("s3.mp3")} />
      </Sequence>

      {/* ===== S4 REACCIONES OFICIALES EN X: Paprika en bucle detrás ===== */}
      <Sequence from={915} durationInFrames={340}>
        <OffthreadVideo
          src={staticFile("paprika_loop.mp4")}
          volume={0}
          startFrom={860}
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
            top: 90,
            left: 40,
            right: 40,
          }}
        >
          <div
            style={{
              color: "#fff",
              fontSize: 60,
              fontWeight: 900,
              textAlign: "center",
              fontFamily: "Arial Black, sans-serif",
              marginBottom: 8,
            }}
          >
            ¿Y LAS MARCAS QUÉ DIJERON?
          </div>
          <div
            style={{
              color: "#FFD400",
              fontSize: 36,
              fontWeight: 900,
              textAlign: "center",
              marginBottom: 36,
            }}
          >
            PRONUNCIAMIENTOS OFICIALES · DIC 2026
          </div>
          <XCard
            handle="@FerreroMexico"
            name="Ferrero de México"
            date="dic 2026"
            quote="“Ferrero no tuvo ninguna participación en la decisión de desvincular a esta persona. Es un asunto que compete exclusivamente al empleador y a su empleado.”"
            tag="YO NO FUI"
            tagBg="#c49a2b"
            delay={20}
          />
          <XCard
            handle="@FarmaciasGdl"
            name="Farmacias Guadalajara"
            date="8 dic 2026 · X"
            quote="“Las situaciones laborales deben analizarse en su contexto integral y no únicamente a partir de una publicación en redes sociales.”"
            tag="CONTEXTO INTEGRAL"
            tagBg="#1d9bf0"
            delay={140}
          />
          <div
            style={{
              color: "#fff",
              fontSize: 44,
              fontWeight: 900,
              textAlign: "center",
              fontFamily: "Arial Black, sans-serif",
            }}
          >
            TRADUCCIÓN: NADIE SE HACE CARGO DEL CARTÓN 🤷
          </div>
        </div>
        <Audio src={staticFile("s4.mp3")} />
      </Sequence>

      {/* ===== S5 LAS MARCAS SE SUBEN A LA OLA (3 tiempos) ===== */}
      <Sequence from={1255} durationInFrames={707}>
        {/* Tiempo 1 (0-240): video Huevo San Juan */}
        <Sequence from={0} durationInFrames={240}>
          <OffthreadVideo
            src={staticFile("huevo.mp4")}
            volume={0}
            style={{ width: "100%", height: "100%", objectFit: "cover" }}
          />
          <AbsoluteFill
            style={{
              background:
                "linear-gradient(to top, rgba(0,0,0,0.94) 0%, rgba(0,0,0,0.1) 45%, rgba(0,0,0,0.55) 100%)",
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
            <Chip text="ESTO NO ES UNA CAJA" delay={10} />
            <Chip text="CASITA PARA MICHIS 🐱" bg="#fff" delay={60} />
          </div>
          <Caption lines={["HUEVO SAN JUAN 🥚", "LE DIO SEGUNDA VIDA A LA CAJA"]} />
        </Sequence>

        {/* Tiempo 2 (240-470): imágenes Dragonzitos + Bon o Bon como tarjetas, franja Sico */}
        <Sequence from={240} durationInFrames={230}>
          <AbsoluteFill style={{ background: "#14101f" }} />
          <div
            style={{
              position: "absolute",
              top: 64,
              left: 40,
              right: 40,
              textAlign: "center",
              color: "#fff",
              fontSize: 58,
              fontWeight: 900,
              fontFamily: "Arial Black, sans-serif",
            }}
          >
            LAS MARCAS SE SUBEN A LA OLA 🌊
          </div>
          <div style={{ position: "absolute", top: 190, left: 40, display: "flex", gap: 20 }}>
            <div style={{ width: 490 }}>
              <Img
                src={staticFile("dragonzitos.jpg")}
                style={{ width: 490, height: 653, objectFit: "cover", borderRadius: 24 }}
              />
              <div style={{ color: "#fff", fontSize: 32, fontWeight: 900, marginTop: 12, textAlign: "center" }}>
                DRAGONZITOS · 7 dic · 180K ♥
              </div>
              <div style={{ color: "#FFD400", fontSize: 30, fontWeight: 900, textAlign: "center" }}>
                “La basura de uno, el tesoro de otros”
              </div>
            </div>
            <div style={{ width: 490 }}>
              <Img
                src={staticFile("bonobon.jpg")}
                style={{ width: 490, height: 653, objectFit: "cover", borderRadius: 24 }}
              />
              <div style={{ color: "#fff", fontSize: 32, fontWeight: 900, marginTop: 12, textAlign: "center" }}>
                BON O BON · 8 dic · 140K ♥
              </div>
              <div style={{ color: "#FFD400", fontSize: 30, fontWeight: 900, textAlign: "center" }}>
                “¡GANA una camita para tu michi!”
              </div>
            </div>
          </div>
          <div
            style={{
              position: "absolute",
              left: 40,
              right: 40,
              bottom: 560,
              background: "#7b2ff7",
              borderRadius: 24,
              padding: "22px 28px",
              color: "#fff",
            }}
          >
            <div style={{ fontSize: 36, fontWeight: 900 }}>
              SICO · @condonessico · 6 dic
            </div>
            <div style={{ fontSize: 40, fontWeight: 900, lineHeight: 1.2 }}>
              “A mí sí me pueden usar de casita para michis” · 142.6K ♥
            </div>
          </div>
          <Caption lines={["DRAGONZITOS DONÓ SUS EXHIBIDORES 🐱", "BON O BON REGALÓ EL DOBLE DE CAMITAS 🎁"]} />
        </Sequence>

        {/* Tiempo 3 (470-707): reel Bon o Bon */}
        <Sequence from={470} durationInFrames={237}>
          <OffthreadVideo
            src={staticFile("bonobon.mp4")}
            volume={0}
            style={{ width: "100%", height: "100%", objectFit: "cover" }}
          />
          <AbsoluteFill
            style={{
              background:
                "linear-gradient(to top, rgba(0,0,0,0.94) 0%, rgba(0,0,0,0.1) 45%, rgba(0,0,0,0.55) 100%)",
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
            <Chip text="BON O BON SUPREME" delay={10} />
            <Chip text="TU MICHI 🐱" bg="#fff" delay={60} />
          </div>
          <Caption lines={["ESO SÍ ES SABER", "HACER MARKETING 😎"]} />
        </Sequence>
        <Audio src={staticFile("s5.mp3")} />
      </Sequence>

      {/* ===== S6 ACTUALIZACIÓN: clip Vollmond muteado ===== */}
      <Sequence from={1962} durationInFrames={462}>
        <OffthreadVideo
          src={staticFile("vollmond.mp4")}
          volume={0}
          style={{ width: "100%", height: "100%", objectFit: "cover" }}
        />
        <AbsoluteFill
          style={{
            background:
              "linear-gradient(to top, rgba(0,0,0,0.92) 0%, rgba(0,0,0,0.15) 50%, rgba(0,0,0,0.6) 100%)",
          }}
        />
        <div
          style={{
            position: "absolute",
            top: 70,
            left: 40,
            right: 40,
          }}
        >
          <div
            style={{
              color: "#FFD400",
              fontSize: 60,
              fontWeight: 900,
              textAlign: "center",
              fontFamily: "Arial Black, sans-serif",
              lineHeight: 1.1,
            }}
          >
            ¡ACTUALIZACIÓN!
            <br />
            <span style={{ color: "#fff", fontSize: 52 }}>
              EL MUEBLE VOLVIÓ… ¡CON CHOCOLATES!
            </span>
          </div>
        </div>
        <div
          style={{
            position: "absolute",
            top: 330,
            left: 40,
            right: 40,
          }}
        >
          <BrandCard
            title="DULCES KALU · 100% MEXICANA"
            titleBg="#8b0000"
            lines={[
              "Exhibidor lleno de chocolates Vollmond",
              "+ bolsa de Pela Frut 🍬",
            ]}
            delay={20}
          />
          <BrandCard
            title="SCRUB DADDY"
            titleBg="#f97316"
            lines={[
              "Exhibidores nuevos para sus gatos",
              "+ comida, arena y premios 🐾",
            ]}
            delay={90}
          />
          <div
            style={{
              background: "rgba(0,0,0,0.75)",
              borderRadius: 20,
              padding: "20px 26px",
              margin: "0 10px",
              color: "#fff",
              fontSize: 33,
              lineHeight: 1.35,
              fontStyle: "italic",
            }}
          >
            “A mí y a los gatitos ya nos permitieron tener nuestro propio
            mueble y esta vez viene con todo y chocolates incluidos”
            <span style={{ display: "block", fontSize: 28, opacity: 0.85, marginTop: 8 }}>
              — Paprika, @paprikalilith · 9 dic 2026
            </span>
          </div>
        </div>
        <Caption lines={["EL CARTÓN QUE LE QUITARON…", "VOLVIÓ MULTIPLICADO 🍫"]} />
        <Audio src={staticFile("s6.mp3")} />
      </Sequence>

      {/* ===== S7 CIERRE ===== */}
      <Sequence from={2424} durationInFrames={258}>
        <Img
          src={staticFile("casita.jpg")}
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
            fontSize: 68,
            fontWeight: 900,
            lineHeight: 1.1,
            fontFamily: "Arial Black, sans-serif",
          }}
        >
          EN MÉXICO, UN CARTÓN
          <br />
          NO ES BASURA…
          <br />
          <span style={{ color: "#fff" }}>¡ES MANSIÓN DE MICHI! 🐱</span>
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
            ¿TÚ QUÉ HUBIERAS HECHO
            <br />
            CON EL MUEBLE?
          </div>
          <div style={{ color: "#FFD400", fontSize: 40, fontWeight: 900, marginTop: 12 }}>
            DÉJALO EN LOS COMENTARIOS 👇
          </div>
          <div style={{ color: "#fff", fontSize: 30, marginTop: 20, opacity: 0.85 }}>
            FROSTIX · Voz: Vos tierna
          </div>
        </div>
        <Audio src={staticFile("s7.mp3")} />
      </Sequence>
    </AbsoluteFill>
  );
};
