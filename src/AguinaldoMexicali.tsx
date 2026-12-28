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
export const AguinaldoMexicali: React.FC = () => { return (
  <AbsoluteFill style={{background:"#0a0a0a",fontFamily:"Arial, sans-serif"}}>
    <OffthreadVideo src={staticFile("am_clip.mp4")} style={{width:"100%",height:"100%",objectFit:"cover"}} />
    <Chip text="RECLAMÓ SU AGUINALDO…" />
    <Sequence from={0} durationInFrames={840}><Caption lines={["LE DIERON $2,500","Y RECLAMÓ EN VIDEO"]} top={190} /></Sequence>
<Sequence from={840} durationInFrames={840}><Card title="«TENGO 5 AÑOS TRABAJANDO»" body="Carlos, de un restaurante de comida china en Mexicali, denunció que le ofrecieron $2,500 de aguinaldo y que le correspondían $6,600." top={200} /></Sequence>
<Sequence from={1680} durationInFrames={840}><Caption lines={["«NI VACACIONES,","NI SEGURO, NI NADA»"]} top={190} /></Sequence>
<Sequence from={2520} durationInFrames={840}><Card title="EL PATRÓN: «ASÍ, ASÍ»" body="En la grabación, el empleador repite «así, así» y le pregunta si los $2,500 le sirven. Carlos dice que no." top={200} /></Sequence>
<Sequence from={3360} durationInFrames={840}><Caption lines={["Y TERMINÓ","DESPEDIDO"]} top={190} /></Sequence>
<Sequence from={4200} durationInFrames={841}><Card title="¿JUSTICIA O ABUSO?" body="Carlos aseguró que tras reclamar lo despidieron y que buscaría la vía legal. Pidió no generalizar contra la comunidad china de Mexicali." top={200} /></Sequence>
  </AbsoluteFill>);};
