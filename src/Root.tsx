import React from "react";
import { Composition } from "remotion";
import { Mueble500 } from "./Mueble500";
import { LordNochebuena } from "./LordNochebuena";
import { LadyOxxo } from "./LadyOxxo";

export const RemotionRoot: React.FC = () => {
  return (
    <>
      <Composition
        id="Mueble500"
        component={Mueble500}
        durationInFrames={2682}
        fps={30}
        width={1080}
        height={1920}
      />
      <Composition
        id="LordNochebuena"
        component={LordNochebuena}
        durationInFrames={2134}
        fps={30}
        width={1080}
        height={1920}
      />
      <Composition
        id="LadyOxxo"
        component={LadyOxxo}
        durationInFrames={2023}
        fps={30}
        width={1080}
        height={1920}
      />
    </>
  );
};
