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
export const FuneralVirtual: React.FC = () => { return (
  <AbsoluteFill style={{background:"#0a0a0a",fontFamily:"Arial, sans-serif"}}>
    <OffthreadVideo src={staticFile("fv_clip.mp4")} style={{width:"100%",height:"100%",objectFit:"cover"}} />
    <Chip text="¡ESTOY VIVO! ⚰️" />
    <Sequence from={0} durationInFrames={328}><Caption lines={["FINGIÓ SU MUERTE","EL 28 DE DICIEMBRE"]} bottom={110} /></Sequence>
<Sequence from={328} durationInFrames={328}><Card title="FUNERAL VIRTUAL CON PROPINA" body="Jorge Izquierdo publicó una esquela el Día de los Inocentes e invitó a un supuesto funeral virtual: «Llorar es opcional, la propina no»." top={1300} /></Sequence>
<Sequence from={656} durationInFrames={328}><Card title="«DEJEN DE MANDAR TRANSFERENCIAS»" body="El 29 reapareció vivo: dijo que las notificaciones trababan su celular y que algunos mandaban cinco centavos. ¿Broma o se pasó?" top={1300} /></Sequence>
  </AbsoluteFill>);};
