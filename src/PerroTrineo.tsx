import React from "react";
import { AbsoluteFill, OffthreadVideo, Sequence, spring, staticFile, useCurrentFrame } from "remotion";
const FPS = 30;
const pop = (frame:number, delay=0) => spring({frame: frame-delay, fps: FPS, config:{damping:12, stiffness:180}});
const Chip: React.FC<{text:string}> = ({text}) => { const frame=useCurrentFrame(); return (
  <div style={{position:"absolute",top:70,left:40,background:"#FFD400",color:"#111",fontWeight:900,fontSize:44,padding:"14px 26px",borderRadius:999,transform:`scale(${pop(frame,10)})`,transformOrigin:"top left",boxShadow:"0 10px 30px rgba(0,0,0,0.45)",fontFamily:"Arial Black, sans-serif",whiteSpace:"nowrap"}}>{text}</div>);};
const Caption: React.FC<{lines:string[]}> = ({lines}) => { const frame=useCurrentFrame(); return (
  <div style={{position:"absolute",left:40,right:40,bottom:110,transform:`scale(${pop(frame)})`,transformOrigin:"bottom left"}}>
    {lines.map((l,i)=>(<div key={i} style={{display:"inline-block",background:"rgba(0,0,0,0.82)",color:"#fff",fontSize:56,lineHeight:1.15,fontWeight:900,fontFamily:"Arial Black, sans-serif",padding:"8px 18px",marginBottom:8,borderRadius:12}}>{l}</div>))}
  </div>);};
const Card: React.FC<{title:string;body:string;top:number}> = ({title,body,top}) => { const frame=useCurrentFrame(); return (
  <div style={{position:"absolute",left:60,right:60,top:top,background:"#fff",borderRadius:28,padding:"30px 36px",boxShadow:"0 18px 50px rgba(0,0,0,0.5)",textAlign:"center",transform:`scale(${pop(frame)})`}}>
    <div style={{fontSize:54,fontWeight:900,color:"#8b0000",lineHeight:1.2,fontFamily:"Arial Black, sans-serif"}}>{title}</div>
    <div style={{fontSize:44,fontWeight:700,color:"#111",marginTop:12,lineHeight:1.3,fontFamily:"Arial, sans-serif"}}>{body}</div>
  </div>);};
export const PerroTrineo: React.FC = () => { const half=Math.floor(243/2); return (
  <AbsoluteFill style={{background:"#0a0a0a",fontFamily:"Arial, sans-serif"}}>
    <OffthreadVideo src={staticFile("pt_clip.mp4")} style={{width:"100%",height:"100%",objectFit:"cover"}} />
    <Chip text="NO SUBIR AL TRINEO" />
    <Sequence from={0} durationInFrames={half}><Caption lines={["EL LETRERO DECÍA QUE NO", "ÉL SE 243MIÓ IGUAL"]} /></Sequence>
    <Sequence from={half} durationInFrames={243-half}><Card title="EL TRINEO TIENE DUEÑO" body="Un perrito se quedó dormido sobre el trineo navideño, justo junto a los letreros de «No subir al trineo»." top={190} /></Sequence>
  </AbsoluteFill>);};
