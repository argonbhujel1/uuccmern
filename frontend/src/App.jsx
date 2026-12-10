import { Suspense, useEffect, useMemo, useRef, useState } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { Html, ContactShadows } from "@react-three/drei";
import * as THREE from "three";

const destinations = [
  {id:"company",number:"01",name:"UUCC OFFICE",subtitle:"Company & purpose",position:[-18,0,-12],color:"#d9c49a"},
  {id:"services",number:"02",name:"SERVICES",subtitle:"What we do",position:[18,0,-12],color:"#9eb9b4"},
  {id:"projects",number:"03",name:"PROJECTS",subtitle:"Work & solutions",position:[-18,0,15],color:"#b6a5ce"},
  {id:"team",number:"04",name:"OUR PEOPLE",subtitle:"The team",position:[18,0,15],color:"#c5a68d"},
  {id:"contact",number:"05",name:"CONTACT",subtitle:"Start a conversation",position:[0,0,-34],color:"#d8c49f"}
];
const content = {
 company:{kicker:"01 / THE COMPANY",title:"Technology, made useful.",intro:"Universal Utility & Computing Company is a practical technology partner focused on useful digital experiences, dependable systems and solutions that work in the real world.",items:[["Our focus","Practical software, digital infrastructure and technology services."],["Our belief","Good technology should make complex things feel simpler."],["Our approach","Understand the real problem, build with intention and stay accountable."]]},
 services:{kicker:"02 / CAPABILITIES",title:"What we make possible.",intro:"From the first sketch to the systems running behind the scenes, we bring software, infrastructure and thoughtful design together.",items:[["Software & platforms","Purpose-built websites, web applications, business systems and digital products."],["Digital infrastructure","Network foundations, cloud deployment, integrations and dependable systems."],["Technology support","Technical support, maintenance, troubleshooting and operational problem-solving."],["Product & experience design","Clear interfaces and digital experiences built around people."]]},
 projects:{kicker:"03 / SELECTED WORK",title:"Built for the real world.",intro:"A growing body of practical digital work across business operations, customer experiences and infrastructure.",items:[["Business platforms","Websites, booking flows, management dashboards and custom business tools."],["Digital commerce","Product discovery, service workflows, online enquiries and customer journeys."],["Infrastructure tools","Network visibility, support workflows and operational dashboards."]],note:"Project stories and live case studies are being prepared."},
 team:{kicker:"04 / THE PEOPLE",title:"Good work is a team sport.",intro:"A collaborative team combining engineering, design, analysis and business thinking.",items:[["Engineering","Software architecture, frontend and backend development."],["Design","UI/UX thinking and clear, human-centred interfaces."],["Operations","Analysis, coordination, marketing and client relationships."]],note:"We believe in clear communication, shared ownership and building things that last."},
 contact:{kicker:"05 / CONTACT",title:"Let's talk about what comes next.",intro:"Tell us what you are trying to solve. We would be glad to explore a practical way forward.",items:[["Email","hello@uucc.org.np"],["Website","uucc.org.np"],["Partnerships","Technology, digital infrastructure and software collaborations."]]}
};
function Building({position,size=[9,9,10],tone="#777d7d",label,detail,onOpen}){
 const [w,h,d]=size;
 return <group position={position}>
  <mesh position={[0,h/2,0]} castShadow receiveShadow><boxGeometry args={[w,h,d]}/><meshStandardMaterial color={tone} roughness={0.82}/></mesh>
  <mesh position={[0,h+0.06,0]} castShadow><boxGeometry args={[w+0.28,.16,d+0.28]}/><meshStandardMaterial color="#343a3b" roughness={.8}/></mesh>
  {Array.from({length:Math.max(1,Math.floor(h/2.8))},(_,floor)=>Array.from({length:Math.max(2,Math.floor(w/1.65))},(_,i)=><group key={floor+"-"+i} position={[-w/2+.85+i*(w-1.7)/Math.max(1,Math.floor(w/1.65)-1),1.5+floor*2.5,d/2+.012]}>
   <mesh><boxGeometry args={[.88,1.25,.035]}/><meshStandardMaterial color="#243b47" metalness={.25} roughness={.25}/></mesh>
   <mesh position={[0,0,.025]}><boxGeometry args={[.72,1.08,.018]}/><meshStandardMaterial color="#aab8b2" emissive="#728b8c" emissiveIntensity={.12} roughness={.3}/></mesh>
  </group>))}
  {label&&<group position={[0,1.9,d/2+.08]}>
   <mesh><boxGeometry args={[Math.min(w-1,5.8),.85,.12]}/><meshStandardMaterial color="#222c2c" roughness={.55}/></mesh>
   <Html center distanceFactor={13} position={[0,0,.09]}><div className="building-sign"><b>{label}</b><small>{detail}</small></div></Html>
   <mesh position={[0,.2,.35]} onClick={onOpen}><boxGeometry args={[w,.25,1]}/><meshBasicMaterial transparent opacity={0}/></mesh>
  </group>}
 </group>
}
function Person({refGroup,walkRef}){
 return <group ref={refGroup} position={[0,0,0]}>
  <group position={[0,0,0]}>
   <mesh position={[0,1.48,0]} castShadow><capsuleGeometry args={[.29,.65,6,10]}/><meshStandardMaterial color="#263c45" roughness={.88}/></mesh>
   <mesh position={[0,1.98,0]} castShadow><sphereGeometry args={[.205,20,16]}/><meshStandardMaterial color="#b98769" roughness={.82}/></mesh>
   <mesh position={[0,2.08,-.035]}><sphereGeometry args={[.207,18,12,0,Math.PI*2,0,Math.PI*.48]}/><meshStandardMaterial color="#282522" roughness={1}/></mesh>
   <mesh position={[0,1.05,0]} castShadow><boxGeometry args={[.48,.18,.31]}/><meshStandardMaterial color="#202d32" roughness={.9}/></mesh>
   {[-1,1].map((s)=><group key={s} position={[s*.36,1.63,0]} ref={el=>{if(el&&walkRef.current)walkRef.current.arms[s===-1?0:1]=el;}}>
    <mesh position={[0,-.28,0]} castShadow><capsuleGeometry args={[.095,.42,5,8]}/><meshStandardMaterial color="#b98769" roughness={.85}/></mesh>
   </group>)}
   {[-1,1].map((s)=><group key={s} position={[s*.14,1.02,0]} ref={el=>{if(el&&walkRef.current)walkRef.current.legs[s===-1?0:1]=el;}}>
    <mesh position={[0,-.42,0]} castShadow><capsuleGeometry args={[.12,.58,5,8]}/><meshStandardMaterial color="#303b43" roughness={.95}/></mesh>
    <mesh position={[0,-.78,-.09]} castShadow><boxGeometry args={[.22,.14,.38]}/><meshStandardMaterial color="#171d20" roughness={.95}/></mesh>
   </group>)}
  </group>
 </group>
}
function World({started,keysRef,cameraYaw,cameraPitch,setNearby,onOpen}){
 const person=useRef(),walk=useRef({legs:[],arms:[]}),velocity=useRef(new THREE.Vector3()),cam=useRef(new THREE.Vector3()),last=useRef("");
 const blocks=useMemo(()=>[
  [-29,-12,9,12,"#777b77"],[29,-12,9,12,"#77746d"],[-29,15,9,12,"#85847a"],[29,15,9,12,"#727b78"],
  [-17,-29,12,8,"#7c817d"],[17,-29,12,8,"#827e75"],[-17,29,12,8,"#747b78"],[17,29,12,8,"#858077"]
 ],[]);
 useFrame(({camera},delta)=>{
  if(!person.current)return; const dt=Math.min(delta,.04), p=person.current.position;
  const k=keysRef.current||{}, forward=(k.forward?1:0)-(k.back?1:0), side=(k.right?1:0)-(k.left?1:0);
  const direction=new THREE.Vector3(side,0,-forward);
  if(direction.lengthSq()>0)direction.normalize().applyAxisAngle(new THREE.Vector3(0,1,0),cameraYaw.current);
  const target=direction.multiplyScalar(started?5.2:0);
  velocity.current.lerp(target,1-Math.exp(-8*dt));
  const next=p.clone().addScaledVector(velocity.current,dt);
  const blocked=blocks.some(([x,z,w,d])=>Math.abs(next.x-x)<w/2+.55&&Math.abs(next.z-z)<d/2+.55);
  if(!blocked&&Math.abs(next.x)<43&&Math.abs(next.z)<47)p.copy(next);
  const moving=velocity.current.length()>.25;
  if(moving){person.current.rotation.y=Math.atan2(-velocity.current.x,-velocity.current.z);const phase=performance.now()*.009;walk.current.legs.forEach((o,i)=>{if(o)o.rotation.x=Math.sin(phase+i*Math.PI)*.55});walk.current.arms.forEach((o,i)=>{if(o)o.rotation.x=-Math.sin(phase+i*Math.PI)*.32});}
  else{walk.current.legs.forEach(o=>{if(o)o.rotation.x=THREE.MathUtils.damp(o.rotation.x,0,8,dt)});walk.current.arms.forEach(o=>{if(o)o.rotation.x=THREE.MathUtils.damp(o.rotation.x,0,8,dt)});}
  const behind=new THREE.Vector3(Math.sin(cameraYaw.current)*7,3.1+cameraPitch.current*2,Math.cos(cameraYaw.current)*7);
  const desired=p.clone().add(behind);cam.current.lerp(desired,1-Math.exp(-4*dt));camera.position.copy(cam.current);camera.lookAt(p.x,p.y+1.2,p.z);
  const nearest=destinations.map(d=>({...d,dist:Math.hypot(p.x-d.position[0],p.z-d.position[2])})).sort((a,b)=>a.dist-b.dist)[0];
  const found=nearest?.dist<8?nearest.id:"";if(found!==last.current){last.current=found;setNearby(found);}
 });
 return <>
  <color attach="background" args={["#aeb9b8"]}/><fog attach="fog" args={["#aeb9b8",65,125]}/>
  <ambientLight intensity={1.5}/><hemisphereLight args={["#dce5e3","#5b5d55",1.4]}/>
  <directionalLight position={[-22,34,12]} intensity={2.6} castShadow shadow-mapSize={[2048,2048]} shadow-camera-far={100}/>
  <mesh rotation={[-Math.PI/2,0,0]} position={[0,-.14,0]} receiveShadow><planeGeometry args={[180,180]}/><meshStandardMaterial color="#657068" roughness={1}/></mesh>
  {[-30,-15,0,15,30].map((x,i)=><mesh key={"roadx"+i} rotation={[-Math.PI/2,0,0]} position={[x,-.1,0]} receiveShadow><planeGeometry args={[i===2?13:10,100]}/><meshStandardMaterial color="#353a3a" roughness={.96}/></mesh>)}
  {[-30,-15,0,15,30].map((z,i)=><mesh key={"roadz"+i} rotation={[-Math.PI/2,0,0]} position={[0,-.095,z]} receiveShadow><planeGeometry args={[100, i===2?13:10]}/><meshStandardMaterial color="#353a3a" roughness={.96}/></mesh>)}
  {Array.from({length:22},(_,i)=><mesh key={"line"+i} rotation={[-Math.PI/2,0,0]} position={[0,-.085,-48+i*4.5]}><planeGeometry args={[.12,1.8]}/><meshBasicMaterial color="#c7c2a8"/></mesh>)}
  {blocks.map(([x,z,w,d,t],i)=><Building key={i} position={[x,0,z]} size={[w, i%3===0?10:7.5,d]} tone={t}/>)}
  {destinations.map((d,i)=><group key={d.id} position={d.position}>
   <Building position={[0,0,0]} size={[10,i===0?8:6,8]} tone={["#777a74","#777e7b","#7b7770","#7d7b76","#747d7a"][i]} label={d.name} detail={d.subtitle} onOpen={()=>onOpen(d.id)}/>
   <mesh position={[0,.02,5.3]} onClick={()=>onOpen(d.id)}><boxGeometry args={[10,.08,2]}/><meshBasicMaterial transparent opacity={0}/></mesh>
  </group>)}
  {Array.from({length:26},(_,i)=>{const x=((i*17)%78)-39,z=((i*29)%86)-43;return <group key={"lamp"+i} position={[x,0,z]}><mesh position={[0,2.6,0]}><cylinderGeometry args={[.055,.08,5.2,8]}/><meshStandardMaterial color="#353a37" metalness={.55}/></mesh><mesh position={[0,5.15,0]}><boxGeometry args={[.5,.12,.2]}/><meshStandardMaterial color="#c6c1a8" emissive="#b9b294" emissiveIntensity={.45}/></mesh></group>})}
  <Person refGroup={person} walkRef={walk}/>
  <ContactShadows position={[0,-.13,0]} opacity={.32} scale={9} blur={2.5} far={4}/>
 </>
}
export default function App(){
 const [started,setStarted]=useState(false),[nearby,setNearby]=useState(""),[panel,setPanel]=useState(""),[mapOpen,setMapOpen]=useState(false);
 const keysRef=useRef({}),cameraYaw=useRef(0),cameraPitch=useRef(0),drag=useRef(null),touchStart=useRef(null);
 const active=destinations.find(d=>d.id===nearby),data=content[panel];
 const openPanel=id=>{setPanel(id);setNearby(id)};
 useEffect(()=>{const map={ArrowUp:"forward",w:"forward",ArrowDown:"back",s:"back",ArrowLeft:"left",a:"left",ArrowRight:"right",d:"right"};const down=e=>{if(map[e.key]){keysRef.current[map[e.key]]=true;e.preventDefault()}if((e.key==="e"||e.key==="Enter")&&active)openPanel(active.id);if(e.key==="Escape")setPanel("")};const up=e=>{if(map[e.key])keysRef.current[map[e.key]]=false};window.addEventListener("keydown",down);window.addEventListener("keyup",up);return()=>{window.removeEventListener("keydown",down);window.removeEventListener("keyup",up)}},[nearby]);
 const pointerDown=e=>{if(e.target.closest("button,a"))return;drag.current={x:e.clientX,y:e.clientY};e.currentTarget.setPointerCapture(e.pointerId)};
 const pointerMove=e=>{if(!drag.current)return;const dx=e.clientX-drag.current.x,dy=e.clientY-drag.current.y;cameraYaw.current-=dx*.004;cameraPitch.current=THREE.MathUtils.clamp(cameraPitch.current-dy*.003,-.45,.45);drag.current={x:e.clientX,y:e.clientY}};
 const pointerUp=()=>{drag.current=null};
 return <main className="game-shell" onPointerDown={pointerDown} onPointerMove={pointerMove} onPointerUp={pointerUp} onPointerCancel={pointerUp}>
  <Canvas shadows camera={{position:[0,3,8],fov:55}} dpr={[1,1.75]} gl={{antialias:true,alpha:false}}><Suspense fallback={null}><World started={started} keysRef={keysRef} cameraYaw={cameraYaw} cameraPitch={cameraPitch} setNearby={setNearby} onOpen={openPanel}/></Suspense></Canvas>
  <div className="world-grain"/><header className="game-header"><a className="game-brand" href="#" onClick={e=>{e.preventDefault();setStarted(false);setPanel("")}}><span className="game-mark">U.</span><span>UUCC<small>UNIVERSAL UTILITY & COMPUTING COMPANY</small></span></a><div className="game-header-right"><span className="world-status"><i/> EXPLORE THE CITY</span><button className="hud-button" onClick={()=>setMapOpen(v=>!v)}>LOCATIONS <b>⌖</b></button></div></header>
  <div className="game-title"><span>UNIVERSAL UTILITY & COMPUTING COMPANY</span><h1>A place to<br/><em>explore ideas.</em></h1><p>Walk the streets. Discover our work, our people and what we can build together.</p></div>
  <div className="game-footer"><span>W A S D / ARROWS · WALK</span><span>DRAG MOUSE · LOOK AROUND</span><span>E · EXPLORE</span></div>
  {!started&&<div className="start-screen"><div className="start-card"><div className="start-kicker"><i/> UUCC / INTERACTIVE EXPERIENCE</div><div className="start-logo">U<span>.</span></div><h2>Explore UUCC<br/>at your <em>own pace.</em></h2><p>Walk through our digital neighbourhood and discover what happens at every stop.</p><button className="start-button" onClick={()=>setStarted(true)}>ENTER THE STREETS <span>↗</span></button><small>WASD / ARROW KEYS TO WALK · DRAG MOUSE TO LOOK AROUND</small></div></div>}
  {started&&active&&!panel&&<button className="nearby-prompt" onClick={()=>openPanel(active.id)}><small>YOU ARE NEAR</small><strong>{active.name}</strong><span>PRESS E OR CLICK TO EXPLORE ↗</span></button>}
  {mapOpen&&<div className="map-panel"><div className="panel-top"><span>PLACES TO DISCOVER</span><button onClick={()=>setMapOpen(false)}>×</button></div><h3>Where would you like to go?</h3>{destinations.map(d=><button key={d.id} className="map-destination" onClick={()=>{setMapOpen(false);openPanel(d.id)}}><span>{d.number}</span><strong>{d.name}</strong><b>↗</b></button>)}</div>}
  {panel&&data&&<div className="content-overlay"><div className="content-panel"><div className="panel-top"><span>{data.kicker}</span><button onClick={()=>setPanel("")}>×</button></div><h2>{data.title}</h2><p className="panel-intro">{data.intro}</p><div className="panel-items">{data.items.map(([t,d],i)=><article key={t}><span>0{i+1}</span><div><h3>{t}</h3><p>{d}</p></div></article>)}</div>{data.note&&<p className="panel-note">{data.note}</p>}{panel==="contact"&&<a className="panel-cta" href="mailto:hello@uucc.org.np?subject=Project%20enquiry%20for%20UUCC">EMAIL THE UUCC TEAM ↗</a>}<div className="panel-bottom"><span>UUCC · UNIVERSAL UTILITY & COMPUTING COMPANY</span><button onClick={()=>setPanel("")}>BACK TO THE STREET ↗</button></div></div></div>}
  <a className="admin-link" href="https://admin.uucc.org.np/" target="_blank" rel="noreferrer">ADMIN ↗</a>
 </main>
}