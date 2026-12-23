import React from "react";
import { AbsoluteFill, OffthreadVideo, Sequence, spring, staticFile, useCurrentFrame } from "remotion";
const FPS = 30;
const pop = (frame:number, delay=0) => spring({frame: frame-delay, fps: FPS, config:{damping:12, stiffness:180}});
const Chip: React.FC<{text:string}> = ({text}) => { const frame=useCurrentFrame(); return (
  <div style={{position:"absolute",top:70,left:40,background:"#FFD400",color:"#111",fontWeight:900,fontSize:44,padding:"14px 26px",borderRadius:999,transform:`scale(${pop(frame,10)})`,transformOrigin:"top left",boxShadow:"0 10px 30px rgba(0,0,0,0.45)",fontFamily:"Arial Black, sans-serif",whiteSpace:"nowrap"}}>{text}</div>);};
const Caption: React.FC<{lines:string[];bottom:number}> = ({lines,bottom}) => { const frame=useCurrentFrame(); return (
  <div style={{position:"absolute",left:40,right:40,bottom:bottom,transform:`scale(${pop(frame)})`,transformOrigin:"bottom left"}}>
    {lines.map((l,i)=>(<div key={i} style={{display:"inline-block",background:"rgba(0,0,0,0.82)",color:"#fff",fontSize:56,lineHeight:1.15,fontWeight:900,fontFamily:"Arial Black, sans-serif",padding:"8px 18px",marginBottom:8,borderRadius:12}}>{l}</div>))}
  </div>);};
const Card: React.FC<{title:string;body:string;top:number}> = ({title,body,top}) => { const frame=useCurrentFrame(); return (
  <div style={{position:"absolute",left:60,right:60,top:top,background:"#fff",borderRadius:28,padding:"30px 36px",boxShadow:"0 18px 50px rgba(0,0,0,0.5)",textAlign:"center",transform:`scale(${pop(frame)})`}}>
    <div style={{fontSize:54,fontWeight:900,color:"#8b0000",lineHeight:1.2,fontFamily:"Arial Black, sans-serif"}}>{title}</div>
    <div style={{fontSize:44,fontWeight:700,color:"#111",marginTop:12,lineHeight:1.3,fontFamily:"Arial, sans-serif"}}>{body}</div>
  </div>);};
export const TerrenoPosada: React.FC = () => { const total=2603; const seg=Math.floor(total/3); return (
  <AbsoluteFill style={{background:"#0a0a0a",fontFamily:"Arial, sans-serif"}}>
    <OffthreadVideo src={staticFile("tp_clip.mp4")} style={{width:"100%",height:"100%",objectFit:"cover"}} />
    <Chip text="GANÓ UN TERRENO EN LA POSADA" />
    <Sequence from={0} durationInFrames={seg}><Caption lines={["ERA EL LAVALOZA", "Y SE LLEVÓ EL PREMIO MAYOR"]} bottom={110} /></Sequence>
    <Sequence from={seg*1} durationInFrames={seg}><Card title="FRANCISCO REYES, 5 AÑOS" body="Trabaja en lavaloza en Zihuatanejo, Guerrero. IDC Inmobiliaria rifó un terreno entre su personal… y salió su nombre." top={640} /></Sequence>
    <Sequence from={seg*2} durationInFrames={total-seg*2}><Card title="¿TU POSADA RIFA ASÍ?" body="También hubo pantallas y lavadoras, pero el premio que explotó en redes fue el terreno." top={640} /></Sequence>
  </AbsoluteFill>);};
