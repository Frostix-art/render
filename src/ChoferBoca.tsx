import React from "react";
import { AbsoluteFill, OffthreadVideo, Sequence, spring, staticFile, useCurrentFrame } from "remotion";
const FPS = 30;
const pop = (frame:number, delay=0) => spring({frame: frame-delay, fps: FPS, config:{damping:12, stiffness:180}});
const Chip: React.FC<{text:string}> = ({text}) => { const frame=useCurrentFrame(); return (
  <div style={{position:"absolute",top:70,left:40,background:"#FFD400",color:"#111",fontWeight:900,fontSize:44,padding:"14px 26px",borderRadius:999,transform:`scale(${pop(frame,10)})`,transformOrigin:"top left",boxShadow:"0 10px 30px rgba(0,0,0,0.45)",fontFamily:"Arial Black, sans-serif",whiteSpace:"nowrap"}}>{text}</div>);};
const Caption: React.FC<{lines:string[];bottom?:number;top?:number}> = ({lines,bottom,top}) => { const frame=useCurrentFrame(); return (
  <div style={{position:"absolute",left:40,right:40,bottom:bottom,top:top,transform:`scale(${pop(frame)})`,transformOrigin:"bottom left"}}>
    {lines.map((l,i)=>(<div key={i} style={{display:"inline-block",background:"rgba(0,0,0,0.82)",color:"#fff",fontSize:56,lineHeight:1.15,fontWeight:900,fontFamily:"Arial Black, sans-serif",padding:"8px 18px",marginBottom:8,borderRadius:12}}>{l}</div>))}
  </div>);};
const Card: React.FC<{title:string;body:string;top:number}> = ({title,body,top}) => { const frame=useCurrentFrame(); return (
  <div style={{position:"absolute",left:60,right:60,top:top,background:"#fff",borderRadius:28,padding:"30px 36px",boxShadow:"0 18px 50px rgba(0,0,0,0.5)",textAlign:"center",transform:`scale(${pop(frame)})`}}>
    <div style={{fontSize:54,fontWeight:900,color:"#8b0000",lineHeight:1.2,fontFamily:"Arial Black, sans-serif"}}>{title}</div>
    <div style={{fontSize:44,fontWeight:700,color:"#111",marginTop:12,lineHeight:1.3,fontFamily:"Arial, sans-serif"}}>{body}</div>
  </div>);};
export const ChoferBoca: React.FC = () => { return (
  <AbsoluteFill style={{background:"#0a0a0a",fontFamily:"Arial, sans-serif"}}>
    <OffthreadVideo src={staticFile("ch_clip.mp4")} style={{width:"100%",height:"100%",objectFit:"cover"}} />
    <Chip text="SE PERDIÓ EN SU PRIMER DÍA 🚌" />
    <Sequence from={0} durationInFrames={497}><Caption lines={["PRIMER DÍA…","Y SE PERDIÓ"]} bottom={110} /></Sequence>
<Sequence from={497} durationInFrames={497}><Card title="BOCA DEL RÍO, VERACRUZ" body="El cierre del bulevar por una carrera lo obligó a desviarse y el chofer, en su primer día, ya no supo por dónde seguir." top={200} /></Sequence>
<Sequence from={994} durationInFrames={497}><Caption lines={["UNA PASAJERA","LO SALVÓ"]} bottom={110} /></Sequence>
<Sequence from={1491} durationInFrames={500}><Card title="«QUE DIOS ME LA BENDIGA»" body="Una pasajera se levantó y lo guio de vuelta a la ruta. Él agradeció y ofreció no cobrarles si vuelven a subir. ¿Empatía o falta de capacitación?" top={200} /></Sequence>
  </AbsoluteFill>);};
