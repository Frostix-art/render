import React from "react";
import { AbsoluteFill, OffthreadVideo, Sequence, spring, staticFile, useCurrentFrame } from "remotion";
const FPS = 30;
const pop = (frame:number, delay=0) => spring({frame: frame-delay, fps: FPS, config:{damping:12, stiffness:180}});
const Chip: React.FC<{text:string}> = ({text}) => { const frame=useCurrentFrame(); return (
  <div style={{position:"absolute",top:70,left:40,background:"#FFD400",color:"#111",fontWeight:900,fontSize:44,padding:"14px 26px",borderRadius:999,transform:`scale(${pop(frame,10)})`,transformOrigin:"top left",boxShadow:"0 10px 30px rgba(0,0,0,0.45)",fontFamily:"Arial Black, sans-serif",whiteSpace:"nowrap"}}>{text}</div>);};
const Caption: React.FC<{lines:string[]}> = ({lines}) => { const frame=useCurrentFrame(); return (
  <div style={{position:"absolute",left:40,right:40,bottom:150,transform:`scale(${pop(frame)})`,transformOrigin:"bottom left"}}>
    {lines.map((l,i)=>(<div key={i} style={{display:"inline-block",background:"rgba(0,0,0,0.82)",color:"#fff",fontSize:56,lineHeight:1.15,fontWeight:900,fontFamily:"Arial Black, sans-serif",padding:"8px 18px",marginBottom:8,borderRadius:12,textShadow:"0 2px 10px rgba(0,0,0,0.6)"}}>{l}</div>))}
  </div>);};
const Card: React.FC<{title:string;body:string}> = ({title,body}) => { const frame=useCurrentFrame(); return (
  <div style={{position:"absolute",left:60,right:60,bottom:350,background:"#fff",borderRadius:28,padding:"30px 36px",boxShadow:"0 18px 50px rgba(0,0,0,0.5)",textAlign:"center",transform:`scale(${pop(frame)})`}}>
    <div style={{fontSize:54,fontWeight:900,color:"#8b0000",lineHeight:1.2,fontFamily:"Arial Black, sans-serif"}}>{title}</div>
    <div style={{fontSize:44,fontWeight:700,color:"#111",marginTop:12,lineHeight:1.3,fontFamily:"Arial, sans-serif"}}>{body}</div>
  </div>);};
export const SantaHospital: React.FC = () => { return (
  <AbsoluteFill style={{background:"#0a0a0a",fontFamily:"Arial, sans-serif"}}>
    <OffthreadVideo src={staticFile("sh_clip.mp4")} style={{width:"100%",height:"100%",objectFit:"cover"}} />
    <Chip text="¡SANTA BAJÓ EN RAPEL!" />
    <Sequence from={0} durationInFrames={240}><Caption lines={["HOSPITAL 33 DEL IMSS", "MONTERREY, NUEVO LEÓN"]} /></Sequence>
    <Sequence from={240} durationInFrames={240}><Caption lines={["NO VINO SOLO:", "¡EL GRINCH TAMBIÉN BAJÓ!"]} /></Sequence>
    <Sequence from={480} durationInFrames={270}><Card title="FRENTE A LAS VENTANAS" body="Saludaron a pacientes y familiares desde la fachada, con globos y confeti." /><Caption lines={["LA NAVIDAD LLEGÓ", "DESDE LAS ALTURAS"]} /></Sequence>
    <Sequence from={750} durationInFrames={284}><Caption lines={["EL GRINCH, ¿HÉROE?", "ESTA VEZ SÍ AYUDÓ"]} /></Sequence>
  </AbsoluteFill>);};
