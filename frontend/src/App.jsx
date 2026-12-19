import { Suspense, useEffect, useRef, useState } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { Html, ContactShadows } from "@react-three/drei";
import * as THREE from "three";

const floors = [
  { id:0, name:"GROUND FLOOR", department:"Reception & Visitor Lounge", detail:"Welcome to UUCC. Start here, meet reception and take the lift to explore the company." },
  { id:1, name:"FIRST FLOOR", department:"Management & Meeting Rooms", detail:"Company leadership, planning, administration and meeting spaces." },
  { id:2, name:"SECOND FLOOR", department:"Our Team", detail:"Meet the people behind UUCC. Each colleague has an individual workstation." },
  { id:3, name:"THIRD FLOOR", department:"Technology & Services", detail:"Software engineering, infrastructure, network solutions and design." },
  { id:4, name:"FOURTH FLOOR", department:"Projects & Client Lounge", detail:"Explore selected work, project discussions and the client lounge." },
  { id:5, name:"FIFTH FLOOR", department:"Contact & Collaboration", detail:"Talk to UUCC, discuss a project or arrange a collaboration." }
];
const members = [
  ["Argon Bhujel","Founder","argon","AB"],["Manzil Bhujel","Frontend Developer · CEO","manzil","MB"],
  ["Nirjala Subedi","Backend Developer · MERN","nirjala","NS"],["Bishal Niraula","Network Engineer","bishal","BN"],
  ["Tularam Limbu","Video Editor · UI/UX","tularam","TL"],["Prasant Gadaily","UI Designer","prasant","PG"],
  ["AD Adesh Dhimal","Network Engineer","adesh","AD"]
];
function Plaque({position,rotation=[0,0,0],title,subtitle,width=3.2}) {
 return <group position={position} rotation={rotation}>
  <mesh><boxGeometry args={[width,.48,.09]}/><meshStandardMaterial color="#26332f" metalness={.15} roughness={.7}/></mesh>
  <Html center transform distanceFactor={8} position={[0,0,.055]}>
   <div style={{width:width*34,padding:"5px 8px",background:"#26332f",border:"1px solid #d8c49f",color:"#f4eee0",textAlign:"center",fontFamily:"Arial,sans-serif",pointerEvents:"none"}}>
    <b style={{display:"block",fontSize:11,letterSpacing:1}}>{title}</b>
    {subtitle&&<small style={{display:"block",fontSize:8,color:"#d8c49f",marginTop:2}}>{subtitle}</small>}
   </div>
  </Html>
 </group>;
}
function Desk({position,wide=false}) {
 return <group position={position}>
  <mesh position={[0,.78,0]} castShadow><boxGeometry args={[wide?2.25:1.7,.14,1.05]}/><meshStandardMaterial color="#74563e" roughness={.76}/></mesh>
  <mesh position={[0,.39,0]}><boxGeometry args={[.12,.72,.12]}/><meshStandardMaterial color="#424b46"/></mesh>
  <mesh position={[0,.16,0]}><boxGeometry args={[1.3,.1,.72]}/><meshStandardMaterial color="#39433e"/></mesh>
  <mesh position={[0,1.23,-.28]}><boxGeometry args={[1.05,.68,.055]}/><meshStandardMaterial color="#172321" emissive="#263c38" emissiveIntensity={.2}/></mesh>
  <mesh position={[0,.87,.52]}><boxGeometry args={[.68,.09,.08]}/><meshStandardMaterial color="#d5c49d"/></mesh>
 </group>;
}
function Seat({position}) {
 return <group position={position}>
  <mesh position={[0,.48,0]}><boxGeometry args={[.72,.12,.68]}/><meshStandardMaterial color="#3b4640"/></mesh>
  <mesh position={[0,.95,.28]}><boxGeometry args={[.74,.9,.13]}/><meshStandardMaterial color="#3b4640"/></mesh>
  <mesh position={[0,.22,0]}><cylinderGeometry args={[.08,.08,.4,10]}/><meshStandardMaterial color="#303a35"/></mesh>
 </group>;
}
function OfficeFloor({floor,onLift,visitorPos,keysRef,yaw,pitch,onNearby,onOpen}) {
 const person=useRef(),cameraPos=useRef(new THREE.Vector3()),velocity=useRef(new THREE.Vector3()),last=useRef("");
 const baseY=floor*4.4;
 useFrame(({camera},delta)=>{
  if(!person.current)return;
  const dt=Math.min(delta,.04),p=person.current.position,k=keysRef.current||{};
  const direction=new THREE.Vector3((k.right?1:0)-(k.left?1:0),0,(k.back?1:0)-(k.forward?1:0));
  if(direction.lengthSq())direction.normalize().applyAxisAngle(new THREE.Vector3(0,1,0),yaw.current);
  velocity.current.lerp(direction.multiplyScalar(4.4),1-Math.exp(-9*dt));
  const next=p.clone().addScaledVector(velocity.current,dt);
  next.x=THREE.MathUtils.clamp(next.x,-8.2,8.2);next.z=THREE.MathUtils.clamp(next.z,-8.2,8.2);p.copy(next);
  const liftDistance=Math.hypot(p.x-6,p.z+5.6),deskDistance=Math.hypot(p.x,p.z-5.2);
  const near=liftDistance<2.2?{kind:"lift",title:"LIFT",detail:"Press E or use the floor buttons to travel between floors."}:floor===0&&deskDistance<2.6?{kind:"reception",title:"Reception",detail:"Welcome to UUCC. Ask reception about our departments, services or how to contact the team."}:null;
  if((near?.kind||"")!==last.current){last.current=near?.kind||"";onNearby(near);}
  const behind=new THREE.Vector3(Math.sin(yaw.current)*5,2.65+pitch.current*1.2,Math.cos(yaw.current)*5);
  cameraPos.current.lerp(new THREE.Vector3(p.x,p.y+baseY,p.z).add(behind),1-Math.exp(-4*dt));
  camera.position.copy(cameraPos.current);camera.lookAt(p.x,baseY+1.1,p.z);
 });
 const wall="#c4c0b3";
 return <group>
  <color attach="background" args={["#aeb9b8"]}/><fog attach="fog" args={["#aeb9b8",24,48]}/>
  <ambientLight intensity={1.25}/><hemisphereLight args={["#e1e7df","#555b52",1.15]}/>
  <directionalLight position={[-8,15,8]} intensity={2.2} castShadow shadow-mapSize={[2048,2048]}/>
  <group position={[0,baseY,0]}>
   <mesh rotation={[-Math.PI/2,0,0]} position={[0,-.12,0]} receiveShadow><planeGeometry args={[18,18]}/><meshStandardMaterial color="#8c897e" roughness={.95}/></mesh>
   <mesh position={[0,4.28,0]}><boxGeometry args={[18,.18,18]}/><meshStandardMaterial color="#414945"/></mesh>
   <mesh position={[0,2.1,-9]}><boxGeometry args={[18,4.2,.2]}/><meshStandardMaterial color={wall}/></mesh>
   <mesh position={[-9,2.1,0]}><boxGeometry args={[.2,4.2,18]}/><meshStandardMaterial color={wall}/></mesh>
   <mesh position={[9,2.1,0]}><boxGeometry args={[.2,4.2,18]}/><meshStandardMaterial color={wall}/></mesh>
   <mesh position={[0,2.1,9]}><boxGeometry args={[18,4.2,.2]}/><meshStandardMaterial color={wall}/></mesh>
   {[-5.5,0,5.5].map((x,i)=><group key={i} position={[x,2.5,-8.87]}><mesh><boxGeometry args={[2.25,1.55,.04]}/><meshStandardMaterial color="#304653" metalness={.2} roughness={.25}/></mesh><mesh position={[0,0,.03]}><boxGeometry args={[2.05,1.35,.025]}/><meshStandardMaterial color="#8ea6a2" emissive="#455b58" emissiveIntensity={.15}/></mesh></group>)}
   <Plaque position={[0,3.35,-8.82]} title={floors[floor].department} subtitle={floors[floor].name} width={5.6}/>
   {/* Lift lobby: a real shaft and landing doors in the same building */}
   <group position={[6,0,-5.6]}>
    <mesh position={[0,2.05,-1.05]}><boxGeometry args={[2.45,4.1,.18]}/><meshStandardMaterial color="#555d59" metalness={.35}/></mesh>
    <mesh position={[-.56,2.05,-.94]}><boxGeometry args={[1.08,3.85,.08]}/><meshStandardMaterial color="#aab5b0" metalness={.65} roughness={.28}/></mesh>
    <mesh position={[.56,2.05,-.94]}><boxGeometry args={[1.08,3.85,.08]}/><meshStandardMaterial color="#aab5b0" metalness={.65} roughness={.28}/></mesh>
    <mesh position={[1.45,1.2,-.65]}><boxGeometry args={[.18,.48,.12]}/><meshStandardMaterial color="#25312e" emissive="#bda979" emissiveIntensity={.25}/></mesh>
    <Plaque position={[0,3.55,-.85]} title="LIFT" subtitle="SELECT A FLOOR" width={2.2}/>
   </group>
   {floor===0&&<group position={[0,0,5.25]}>
    <Desk position={[0,0,-.4]} wide/>
    <Seat position={[-3.1,0,1.4]}/><Seat position={[-1.9,0,1.4]}/><Seat position={[1.9,0,1.4]}/><Seat position={[3.1,0,1.4]}/>
    <mesh position={[0,1.45,-1.05]}><boxGeometry args={[1.7,.85,.07]}/><meshStandardMaterial color="#24332f"/></mesh>
    <Plaque position={[0,1.48,-.99]} title="UUCC RECEPTION" subtitle="VISITOR INFORMATION" width={2.5}/>
   </group>}
   {floor===2&&<group>
    {members.map((m,i)=>{const x=(i%4)*4.1-6.15,z=i<4?-2.1:-6.15;return <group key={m[2]}>
     <Desk position={[x,0,z]} wide/><Seat position={[x,0,z+1.15]}/>
     <mesh position={[x,2.45,z-1.0]}><boxGeometry args={[1.08,1.32,.12]}/><meshStandardMaterial color="#252f2b"/></mesh>
     <mesh position={[x,2.45,z-.925]}><boxGeometry args={[.92,1.16,.025]}/><meshStandardMaterial color="#d7d0bd"/></mesh>
     <Plaque position={[x,.91,z+.58]} title={m[0]} subtitle={m[1]} width={2.0}/>
     <Html position={[x,2.45,z-.89]} center transform distanceFactor={8}><div style={{width:84,height:104,display:"grid",placeItems:"center",background:"linear-gradient(145deg,#c7c1b0,#78847b)",color:"#25312d",font:"bold 25px Arial",border:"3px solid #d5c49d",overflow:"hidden"}}><img src={"/team/"+m[2]+".jpg"} alt={m[0]} style={{width:"100%",height:"100%",objectFit:"cover"}} onError={e=>{e.currentTarget.style.display="none";e.currentTarget.parentElement.textContent=m[3]}}/></div></Html>
    </group>})}
   </group>}
   {floor!==0&&floor!==2&&Array.from({length:4},(_,i)=><group key={i} position={[(i%2)*7-3.5,0,i<2?-2.6:-6.3]}>
    <Desk position={[0,0,0]}/><Seat position={[0,0,1.15]}/>
    <Plaque position={[0,1.2,-.9]} title={floor===1?["MANAGEMENT","ADMINISTRATION","MEETING ROOM","LEADERSHIP"][i]:floor===3?["SOFTWARE","NETWORKS","INFRASTRUCTURE","DESIGN STUDIO"][i]:floor===4?["PROJECTS","CLIENT LOUNGE","CASE STUDIES","COLLABORATION"][i]:["CONTACT","PROJECT BRIEF","PARTNERSHIPS","VISITOR LOUNGE"][i]} width={2.2}/>
   </group>)}
   <group ref={person} position={[0,0,7.1]}>
    <mesh position={[0,1.45,0]} castShadow><capsuleGeometry args={[.29,.65,6,10]}/><meshStandardMaterial color="#e7e5dc"/></mesh>
    <mesh position={[0,1.98,0]} castShadow><sphereGeometry args={[.205,20,16]}/><meshStandardMaterial color="#b98769"/></mesh>
    <mesh position={[0,2.08,-.035]}><sphereGeometry args={[.207,18,12,0,Math.PI*2,0,Math.PI*.48]}/><meshStandardMaterial color="#171513"/></mesh>
   </group>
   <ContactShadows position={[0,-.1,0]} opacity={.28} scale={12} blur={2.5} far={4}/>
  </group>
 </group>;
}
export default function App(){
 const [started,setStarted]=useState(false),[floor,setFloor]=useState(0),[near,setNear]=useState(null),[showLift,setShowLift]=useState(false),[chat,setChat]=useState(false),[stick,setStick]=useState({x:0,y:0});
 const keys=useRef({}),yaw=useRef(0),pitch=useRef(0),drag=useRef(null),stickRef=useRef(null);
 const goFloor=n=>{setFloor(n);setShowLift(false);setNear(null);setChat(false);keys.current={};};
 useEffect(()=>{const map={ArrowUp:"forward",w:"forward",ArrowDown:"back",s:"back",ArrowLeft:"left",a:"left",ArrowRight:"right",d:"right"};const down=e=>{if(map[e.key]){keys.current[map[e.key]]=true;e.preventDefault()}if(e.key.toLowerCase()==="e"&&near?.kind==="lift")setShowLift(true);if(e.key==="Escape"){setShowLift(false);setChat(false)}};const up=e=>{if(map[e.key])keys.current[map[e.key]]=false};window.addEventListener("keydown",down);window.addEventListener("keyup",up);return()=>{window.removeEventListener("keydown",down);window.removeEventListener("keyup",up)}},[near]);
 const down=e=>{if(e.target.closest("button,a,.mobile-controls"))return;drag.current={x:e.clientX,y:e.clientY};e.currentTarget.setPointerCapture(e.pointerId)};
 const move=e=>{if(!drag.current)return;const dx=e.clientX-drag.current.x,dy=e.clientY-drag.current.y;yaw.current-=dx*.004;pitch.current=THREE.MathUtils.clamp(pitch.current-dy*.003,-.35,.35);drag.current={x:e.clientX,y:e.clientY}};
 const up=()=>{drag.current=null};
 const stickMove=e=>{const r=stickRef.current?.getBoundingClientRect();if(!r)return;const dx=e.clientX-(r.left+r.width/2),dy=e.clientY-(r.top+r.height/2),len=Math.hypot(dx,dy),scale=Math.min(1,42/(len||1)),x=dx*scale,y=dy*scale;setStick({x,y});keys.current.forward=y< -10;keys.current.back=y>10;keys.current.left=x< -10;keys.current.right=x>10};
 const release=()=>{setStick({x:0,y:0});keys.current={}};
 return <main className="game-shell" onPointerDown={down} onPointerMove={move} onPointerUp={up} onPointerCancel={up}>
  <Canvas shadows camera={{position:[0,3,12],fov:55}} dpr={[1,1.6]} gl={{antialias:true,alpha:false}}><Suspense fallback={null}><OfficeFloor floor={floor} keysRef={keys} yaw={yaw} pitch={pitch} onNearby={setNear}/></Suspense></Canvas>
  <header className="game-header"><a className="game-brand" href="#" onClick={e=>e.preventDefault()}><span className="game-mark">U.</span><span>UUCC<small>UNIVERSAL UTILITY & COMPUTING COMPANY</small></span></a><div className="game-header-right"><a className="catalog-nav-link" href="/catalog">SERVICES ↗</a><span className="world-status"><i/> ONE BUILDING · {floors[floor].name}</span><button className="hud-button" onClick={()=>setShowLift(true)}>LIFT <b>↕</b></button></div></header>
  <div className="interior-minimal" style={{left:24,right:"auto",top:95}}><span>{floors[floor].department}</span></div>
  {!started&&<div className="start-screen"><div className="start-card"><div className="start-kicker"><i/> UUCC / ONE BUILDING EXPERIENCE</div><div className="start-logo">U<span>.</span></div><h2>Welcome to<br/><em>UUCC.</em></h2><p>Begin at reception. Walk through one connected office building and use the lift to explore every floor.</p><button className="start-button" onClick={()=>setStarted(true)}>ENTER RECEPTION <span>↗</span></button><small>WASD / ARROWS TO WALK · DRAG TO LOOK · E AT THE LIFT</small></div></div>}
  {started&&near?.kind==="reception"&&<button className="nearby-prompt" onClick={()=>setChat(true)}><small>YOU ARE AT RECEPTION</small><strong>Talk to our receptionist</strong><span>PRESS E OR CLICK TO SPEAK</span></button>}
  {started&&near?.kind==="lift"&&<button className="nearby-prompt" onClick={()=>setShowLift(true)}><small>LIFT LOBBY</small><strong>Travel to another floor</strong><span>PRESS E OR CLICK TO OPEN LIFT</span></button>}
  {showLift&&<div className="map-panel"><div className="panel-top"><span>UUCC · LIFT DIRECTORY</span><button onClick={()=>setShowLift(false)}>×</button></div><h3>Select your destination</h3>{floors.map(f=><button key={f.id} className="map-destination" onClick={()=>goFloor(f.id)}><span>0{f.id}</span><strong>{f.name} · {f.department}</strong><b>{floor===f.id?"●":"↗"}</b></button>)}</div>}
  {chat&&<div className="inspect-detail chat-detail" style={{position:"absolute",zIndex:9,left:"50%",bottom:32,transform:"translateX(-50%)"}}><div className="chat-heading"><span className="chat-avatar">U.</span><span><b>UUCC Reception</b><small>Visitor information</small></span></div><div className="chat-bubble"><small>WELCOME</small><p>Welcome to UUCC. We are glad you are here. Use the lift beside the reception area to visit our departments and meet the team.</p></div><div className="chat-options"><button onClick={()=>{setChat(false);setShowLift(true)}}>Explore floors</button><button onClick={()=>setChat(false)}>Close</button></div></div>}
  {started&&<div className="mobile-controls"><div className="move-pad" ref={stickRef} onPointerDown={e=>{e.stopPropagation();e.currentTarget.setPointerCapture(e.pointerId);stickMove(e)}} onPointerMove={e=>{e.stopPropagation();if(e.buttons)stickMove(e)}} onPointerUp={e=>{e.stopPropagation();release()}} onPointerCancel={release}><div className="stick-ring"/><div className="stick-knob" style={{transform:"translate(calc(-50% + "+stick.x+"px),calc(-50% + "+stick.y+"px))"}}/></div><div className="look-hint">DRAG RIGHT SIDE<br/>TO LOOK AROUND</div><button className="mobile-action" onClick={()=>near?.kind==="lift"?setShowLift(true):near?.kind==="reception"?setChat(true):null}>USE</button></div>}
  <a className="admin-link" href="https://admin.uucc.org.np/" target="_blank" rel="noreferrer">ADMIN ↗</a>
 </main>;
}