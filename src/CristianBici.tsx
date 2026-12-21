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
export const CristianBici: React.FC = () => { return (
  <AbsoluteFill style={{background:"#0a0a0a",fontFamily:"Arial, sans-serif"}}>
    <OffthreadVideo src={staticFile("cb_clip.mp4")} style={{width:"100%",height:"100%",objectFit:"cover"}} />
    <Chip text="GANÓ UNA BICI… ¿Y LA RECHAZÓ?" />
    <Sequence from={0} durationInFrames={900}><Caption lines={["RIFA NAVIDEÑA EN LAS MARGARITAS", "EL 339 GANÓ UNA BICICLETA"]} /></Sequence>
    <Sequence from={900} durationInFrames={900}><Caption lines={["CRISTIAN SUBIÓ AL ESCENARIO", "PERO PIDIÓ OTRA COSA"]} /></Sequence>
    <Sequence from={1800} durationInFrames={900}><Card title="PARA SU HERMANITA" body="Pidió cambiar la bici por un juguete, porque «la quiere mucho»." /><Caption lines={["NO PENSÓ EN ÉL"]} /></Sequence>
    <Sequence from={2700} durationInFrames={900}><Caption lines={["ENTRE TANTOS REGALOS", "ELLA ERA SU PRIORIDAD"]} /></Sequence>
    <Sequence from={3600} durationInFrames={900}><Caption lines={["LOS ORGANIZADORES ESCUCHARON", "Y LLEGÓ EL GIRO"]} /></Sequence>
    <Sequence from={4500} durationInFrames={920}><Card title="SE LLEVÓ LOS DOS" body="La bicicleta para él y un regalo para su hermana." /><Caption lines={["¿TÚ LA CAMBIABAS?"]} /></Sequence>
  </AbsoluteFill>);};
