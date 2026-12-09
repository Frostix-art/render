import React from "react";
import { Composition } from "remotion";
import { Mueble500 } from "./Mueble500";

export const RemotionRoot: React.FC = () => {
  return (
    <>
      <Composition
        id="Mueble500"
        component={Mueble500}
        durationInFrames={2253}
        fps={30}
        width={1080}
        height={1920}
        defaultProps={{}}
      />
    </>
  );
};
