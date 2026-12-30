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
export const LuismiDragonball: React.FC = () => { return (
  <AbsoluteFill style={{background:"#0a0a0a",fontFamily:"Arial, sans-serif"}}>
    <OffthreadVideo src={staticFile("ld_clip.mp4")} style={{width:"100%",height:"100%",objectFit:"cover"}} />
    <Chip text="LUIS MIGUEL × DRAGON BALL 🐉" />
    <Sequence from={0} durationInFrames={599}><Caption lines={["¿EL SOL CANTANDO","EL OPENING?"]} bottom={110} /></Sequence>
<Sequence from={599} durationInFrames={599}><Card title="EVENTO CANÓNICO" body="Un video de Luis Miguel interpretando el tema de Dragon Ball, entre la Kame House y Capsule Corp, explotó en redes desde el 26 de diciembre." top={180} /></Sequence>
<Sequence from={1198} durationInFrames={599}><Caption lines={["SUENA DEMASIADO","REAL…"]} bottom={110} /></Sequence>
<Sequence from={1797} durationInFrames={599}><Card title="EL GIRO: ES IA" body="No es un lanzamiento oficial: es una creación con inteligencia artificial, etiquetada como generada por IA. ¿Te engañó el oído?" top={180} /></Sequence>
  </AbsoluteFill>);};
