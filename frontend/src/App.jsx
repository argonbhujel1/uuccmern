import { Suspense, useEffect, useMemo, useRef, useState } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { Float, Html, Sparkles } from "@react-three/drei";
import * as THREE from "three";

const destinations = [
  { id: "company", number: "01", name: "UUCC HQ", subtitle: "The company", position: [-13, 0, -12], color: "#9bbcff" },
  { id: "services", number: "02", name: "SERVICE DISTRICT", subtitle: "What we do", position: [13, 0, -12], color: "#82e0d0" },
  { id: "projects", number: "03", name: "PROJECT GARAGE", subtitle: "Selected work", position: [-13, 0, 13], color: "#c2a5ff" },
  { id: "team", number: "04", name: "PEOPLE PAVILION", subtitle: "The people", position: [13, 0, 13], color: "#ffc58f" },
  { id: "contact", number: "05", name: "CONTACT TERMINAL", subtitle: "Start something", position: [0, 0, -23], color: "#a6d3ff" }
];

const content = {
  company: { kicker: "01 / THE COMPANY", title: "Technology, made useful.", intro: "Universal Utility & Computing Company is a practical technology partner focused on useful digital experiences, dependable systems and solutions that work in the real world.", items: [["Our focus", "Practical software, digital infrastructure and technology services."], ["Our belief", "Good technology should make complex things feel simpler."], ["Our approach", "Understand the real problem, build with intention and stay accountable."]] },
  services: { kicker: "02 / CAPABILITIES", title: "What we make possible.", intro: "From the first sketch to the systems running behind the scenes, we bring software, infrastructure and thoughtful design together.", items: [["Software & platforms", "Purpose-built websites, web applications, business systems and digital products."], ["Digital infrastructure", "Network foundations, cloud deployment, integrations and dependable systems."], ["Technology support", "Technical support, maintenance, troubleshooting and operational problem-solving."], ["Product & experience design", "Clear interfaces and digital experiences built around people."]] },
  projects: { kicker: "03 / PROJECT GARAGE", title: "Built for the real world.", intro: "A growing body of practical digital work across business operations, customer experiences and infrastructure.", items: [["Business platforms", "Websites, booking flows, management dashboards and custom business tools."], ["Digital commerce", "Product discovery, service workflows, online enquiries and customer journeys."], ["Infrastructure tools", "Network visibility, support workflows and operational dashboards."]], note: "Project stories and live case studies are being prepared. Visit again as the garage grows." },
  team: { kicker: "04 / PEOPLE PAVILION", title: "Good work is a team sport.", intro: "A collaborative team combining engineering, design, analysis and business thinking.", items: [["Engineering", "Software architecture, frontend and backend development."], ["Design", "UI/UX thinking and clear, human-centred interfaces."], ["Operations", "Analysis, coordination, marketing and client relationships."]], note: "We believe in clear communication, shared ownership and building things that last." },
  contact: { kicker: "05 / CONTACT TERMINAL", title: "Have a challenge in mind?", intro: "Tell us what you are trying to solve. We would be glad to explore a practical way forward.", items: [["Email", "hello@uucc.org.np"], ["Website", "uucc.org.np"], ["Partnerships", "Technology, digital infrastructure and software collaborations."]] }
};

function Road({ position, size, rotation = 0 }) {
  return <group position={position} rotation={[0, rotation, 0]}>
    <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -0.035, 0]} receiveShadow><planeGeometry args={size} /><meshStandardMaterial color="#18263a" roughness={0.92} /></mesh>
    {Array.from({ length: 18 }, (_, i) => <mesh key={i} position={[0, 0.006, -size[1] / 2 + 1.1 + i * 2.2]}><boxGeometry args={[0.12, 0.012, 1.05]} /><meshBasicMaterial color="#72849e" transparent opacity={0.48} /></mesh>)}
  </group>;
}

function Portal({ item, onOpen }) {
  const c = item.color;
  return <group position={item.position}>
    <mesh position={[0, 2.2, 0]}><boxGeometry args={[5.7, 4.4, 0.35]} /><meshStandardMaterial color="#14243b" metalness={0.65} roughness={0.28} /></mesh>
    <mesh position={[0, 2.2, 0.2]}><boxGeometry args={[5.3, 4, 0.08]} /><meshBasicMaterial color={c} transparent opacity={0.11} /></mesh>
    <mesh position={[0, 4.48, 0]}><boxGeometry args={[6.1, 0.1, 0.55]} /><meshBasicMaterial color={c} /></mesh>
    <mesh position={[-2.8, 2.2, 0]}><boxGeometry args={[0.12, 4.5, 0.6]} /><meshBasicMaterial color={c} /></mesh>
    <mesh position={[2.8, 2.2, 0]}><boxGeometry args={[0.12, 4.5, 0.6]} /><meshBasicMaterial color={c} /></mesh>
    <Html position={[0, 3.5, 0.38]} center distanceFactor={13} style={{ pointerEvents: "none" }}>
      <div className="portal-sign"><small>{item.number} / DISCOVER</small><strong>{item.name}</strong><span>{item.subtitle}</span></div>
    </Html>
    <mesh position={[0, 0.12, 0.55]} onClick={() => onOpen(item.id)}><boxGeometry args={[5.2, 0.2, 1.2]} /><meshBasicMaterial transparent opacity={0} /></mesh>
    <Float speed={1.4} floatIntensity={0.14}><mesh position={[0, 5.1, 0]}><octahedronGeometry args={[0.35, 0]} /><meshBasicMaterial color={c} wireframe /></mesh></Float>
    <pointLight position={[0, 2.4, 1.8]} color={c} intensity={7} distance={9} />
  </group>;
}

function Vehicle({ vehicleRef }) {
  return <group ref={vehicleRef} position={[0, 0.28, 0]}>
    <mesh castShadow position={[0, 0.25, 0]}><boxGeometry args={[1.15, 0.38, 1.95]} /><meshStandardMaterial color="#e5edfa" metalness={0.72} roughness={0.2} /></mesh>
    <mesh castShadow position={[0, 0.55, -0.12]}><boxGeometry args={[0.86, 0.38, 0.92]} /><meshStandardMaterial color="#4775b5" metalness={0.65} roughness={0.16} /></mesh>
    <mesh position={[0, 0.57, -0.12]}><boxGeometry args={[0.78, 0.29, 0.84]} /><meshStandardMaterial color="#172c49" metalness={0.25} roughness={0.12} /></mesh>
    {[[-0.61, 0.16, -0.62], [0.61, 0.16, -0.62], [-0.61, 0.16, 0.62], [0.61, 0.16, 0.62]].map((p, i) => <mesh key={i} position={p} rotation={[0, 0, Math.PI / 2]}><cylinderGeometry args={[0.2, 0.2, 0.13, 20]} /><meshStandardMaterial color="#080d14" roughness={0.9} /></mesh>)}
    <mesh position={[-0.34, 0.28, -0.99]}><boxGeometry args={[0.18, 0.12, 0.04]} /><meshBasicMaterial color="#9dc8ff" /></mesh>
    <mesh position={[0.34, 0.28, -0.99]}><boxGeometry args={[0.18, 0.12, 0.04]} /><meshBasicMaterial color="#9dc8ff" /></mesh>
    <pointLight position={[0, 0.5, -1.2]} color="#91bdff" intensity={2} distance={5} />
  </group>;
}

function World({ drive, started, setNearby, onOpen }) {
  const vehicleRef = useRef();
  const velocity = useRef(0);
  const keys = useRef({});
  const cameraTarget = useRef(new THREE.Vector3());
  const lastNearby = useRef("");
  const wheelThrottle = useRef(0);
  const blocks = useMemo(() => [
    [-22,-13,5,8],[-22,0,5,7],[-22,15,5,7],[22,-13,5,8],[22,0,5,7],[22,15,5,7],
    [-13,-22,7,5],[0,-22,7,5],[13,-22,7,5],[-13,22,7,5],[0,22,7,5],[13,22,7,5]
  ], []);
  useEffect(() => {
    const map = { ArrowUp:"forward", w:"forward", ArrowDown:"back", s:"back", ArrowLeft:"left", a:"left", ArrowRight:"right", d:"right" };
    const down = e => {
      const k = map[e.key];
      if (k) { keys.current[k] = true; e.preventDefault(); }
      if ((e.key === "e" || e.key === "Enter") && started) {
        const p = vehicleRef.current?.position;
        if (p) {
          const nearest = destinations.map(d => ({...d, dist: Math.hypot(p.x-d.position[0], p.z-d.position[2])})).sort((a,b)=>a.dist-b.dist)[0];
          if (nearest && nearest.dist < 7.5) onOpen(nearest.id);
        }
      }
    };
    const up = e => { const k = map[e.key]; if (k) keys.current[k] = false; };
    window.addEventListener("keydown", down);
    window.addEventListener("keyup", up);
    return () => { window.removeEventListener("keydown", down); window.removeEventListener("keyup", up); };
  }, [started, onOpen]);
  useEffect(() => { keys.current = { ...keys.current, ...drive }; }, [drive]);
  useEffect(() => {
    const wheel = event => {
      if (!started) return;
      event.preventDefault();
      wheelThrottle.current = THREE.MathUtils.clamp(wheelThrottle.current + event.deltaY * 0.0025, -1, 1);
    };
    window.addEventListener("wheel", wheel, { passive: false });
    return () => window.removeEventListener("wheel", wheel);
  }, [started]);
  useFrame(({ camera }, delta) => {
    if (!vehicleRef.current) return;
    const dt = Math.min(delta, 0.04);
    const p = vehicleRef.current.position;
    const k = started ? keys.current : {};
    const scrollInput = wheelThrottle.current;
    wheelThrottle.current = THREE.MathUtils.damp(wheelThrottle.current, 0, 2.8, dt);
    const targetSpeed = k.forward ? 10 : k.back ? -4 : scrollInput > 0.025 ? 10 * scrollInput : scrollInput < -0.025 ? 4 * scrollInput : 0;
    velocity.current = THREE.MathUtils.damp(velocity.current, targetSpeed, 2.4, dt);
    const steering = (k.left ? 1 : 0) - (k.right ? 1 : 0);
    vehicleRef.current.rotation.y += steering * dt * (0.9 + Math.abs(velocity.current) * 0.075) * (velocity.current < -0.1 ? -1 : 1);
    const dir = new THREE.Vector3(0, 0, -1).applyQuaternion(vehicleRef.current.quaternion);
    const next = p.clone().addScaledVector(dir, velocity.current * dt);
    const blocked = blocks.some(([x,z,w,d]) => Math.abs(next.x-x) < w/2+0.9 && Math.abs(next.z-z) < d/2+0.9);
    if (!blocked && Math.abs(next.x) < 29 && Math.abs(next.z) < 29) p.copy(next);
    else velocity.current *= -0.18;
    const desired = p.clone().add(new THREE.Vector3(0, 7.2, 11).applyQuaternion(vehicleRef.current.quaternion));
    cameraTarget.current.lerp(desired, 1 - Math.exp(-3.4 * dt));
    camera.position.lerp(cameraTarget.current, 1 - Math.exp(-3 * dt));
    camera.lookAt(p.x, p.y + 0.45, p.z - 1.4);
    const nearest = destinations.map(d => ({...d, dist: Math.hypot(p.x-d.position[0], p.z-d.position[2])})).sort((a,b)=>a.dist-b.dist)[0];
    const found = nearest?.dist < 7.5 ? nearest.id : "";
    if (found !== lastNearby.current) { lastNearby.current = found; setNearby(found); }
  });
  return <>
    <color attach="background" args={["#07111f"]} />
    <fog attach="fog" args={["#07111f", 35, 78]} />
    <ambientLight intensity={1.05} />
    <hemisphereLight args={["#b8d1ff", "#14233a", 1.1]} />
    <directionalLight position={[12, 20, 8]} intensity={2.1} castShadow shadow-mapSize={[1024,1024]} />
    <pointLight position={[-16,7,-14]} color="#457cff" intensity={24} distance={30} />
    <pointLight position={[17,7,15]} color="#4ccbb9" intensity={18} distance={28} />
    <mesh rotation={[-Math.PI/2,0,0]} position={[0,-0.16,0]} receiveShadow><planeGeometry args={[180,180]} /><meshStandardMaterial color="#0e1b2a" roughness={1} /></mesh>
    <Road position={[0,-0.08,0]} size={[12,68]} />
    <Road position={[0,-0.075,0]} size={[68,12]} rotation={Math.PI/2} />
    <Road position={[0,-0.07,-22]} size={[9,20]} />
    <Road position={[0,-0.07,22]} size={[9,20]} />
    <mesh rotation={[-Math.PI/2,0,0]} position={[0,-0.05,0]}><ringGeometry args={[8.5,10.5,96]} /><meshStandardMaterial color="#253d58" metalness={0.4} roughness={0.6} /></mesh>
    <mesh rotation={[-Math.PI/2,0,0]} position={[0,-0.045,0]}><ringGeometry args={[10.55,10.66,96]} /><meshBasicMaterial color="#6f9fff" /></mesh>
    {blocks.map(([x,z,w,d],i)=><group key={i} position={[x,0,z]}>
      <mesh position={[0,1.8,0]} castShadow><boxGeometry args={[w,3.6,d]} /><meshStandardMaterial color={i%2?"#1b3048":"#17283e"} metalness={0.3} roughness={0.72} /></mesh>
      {Array.from({length:3},(_,j)=><mesh key={j} position={[0,0.8+j*0.9,d/2+0.01]}><boxGeometry args={[w*0.58,0.09,0.025]} /><meshBasicMaterial color={i%3===0?"#4c9dff":"#5b9caa"} /></mesh>)}
      <mesh position={[0,3.64,0]}><boxGeometry args={[w*1.08,0.1,d*1.08]} /><meshStandardMaterial color="#30445e" metalness={0.5} /></mesh>
    </group>)}
    {destinations.map(d=><Portal key={d.id} item={d} onOpen={onOpen} />)}
    {Array.from({length:48},(_,i)=>{
      const a=i*2.399, r=31+(i%4)*2, x=Math.cos(a)*r, z=Math.sin(a)*r;
      return <group key={i} position={[x,0,z]}>
        <mesh position={[0,0.65,0]}><cylinderGeometry args={[0.08,0.12,1.3,7]} /><meshStandardMaterial color="#405b51" /></mesh>
        <mesh position={[0,1.65,0]}><coneGeometry args={[0.72,2.1,7]} /><meshStandardMaterial color="#1c493e" roughness={1} /></mesh>
      </group>;
    })}
    <Sparkles count={170} scale={[64,9,64]} size={1.5} speed={0.22} color="#9bbdff" opacity={0.45} />
    <Vehicle vehicleRef={vehicleRef} />
  </>;
}

function DriveButton({ dir, setDrive, children }) {
  return <button className="drive-key" aria-label={dir} onPointerDown={e=>{e.currentTarget.setPointerCapture(e.pointerId);setDrive(v=>({...v,[dir]:true}));}} onPointerUp={()=>setDrive(v=>({...v,[dir]:false}))} onPointerCancel={()=>setDrive(v=>({...v,[dir]:false}))} onPointerLeave={()=>setDrive(v=>({...v,[dir]:false}))}>{children}</button>;
}

export default function App() {
  const [started,setStarted] = useState(false);
  const [drive,setDrive] = useState({forward:false,back:false,left:false,right:false});
  const [nearby,setNearby] = useState("");
  const [panel,setPanel] = useState("");
  const [mapOpen,setMapOpen] = useState(false);
  const swipeStart = useRef(null);
  const openPanel = id => { setPanel(id); setNearby(id); };
  const active = destinations.find(d=>d.id===nearby);
  const data = content[panel];
  useEffect(()=>{ const esc=e=>{if(e.key==="Escape")setPanel("");};window.addEventListener("keydown",esc);return()=>window.removeEventListener("keydown",esc);},[]);
  const handleTouchStart = e => { if (e.pointerType !== "touch" || e.target.closest("button,a")) return; swipeStart.current = { x:e.clientX, y:e.clientY }; };
  const handleTouchMove = e => { if (!swipeStart.current || e.pointerType !== "touch") return; const dx=e.clientX-swipeStart.current.x, dy=e.clientY-swipeStart.current.y; setDrive({ forward:dy < -18, back:dy > 18, left:dx < -22, right:dx > 22 }); };
  const handleTouchEnd = e => { if (e.pointerType !== "touch") return; swipeStart.current=null; setDrive({forward:false,back:false,left:false,right:false}); };
  return <main className="game-shell" onPointerDown={handleTouchStart} onPointerMove={handleTouchMove} onPointerUp={handleTouchEnd} onPointerCancel={handleTouchEnd}>
    <Canvas shadows camera={{position:[0,8,12],fov:48}} dpr={[1,1.5]} gl={{antialias:true,alpha:false}}><Suspense fallback={null}><World drive={drive} started={started} setNearby={setNearby} onOpen={openPanel}/></Suspense></Canvas>
    <div className="game-vignette" />
    <header className="game-header">
      <a className="game-brand" href="#" onClick={e=>{e.preventDefault();setStarted(false);setPanel("");}}><span className="game-mark">U.</span><span>UUCC<small>UNIVERSAL UTILITY & COMPUTING COMPANY</small></span></a>
      <div className="game-header-right"><span className="world-status"><i/> WORLD 001 · LIVE</span><button onClick={()=>setMapOpen(v=>!v)} className="hud-button">WORLD MAP <b>⌖</b></button></div>
    </header>
    <div className="game-title"><span>AN INTERACTIVE COMPANY EXPERIENCE</span><h1>Drive into<br/><em>what's possible.</em></h1><p>Explore the UUCC world. Discover what we do, what we build and the people behind it.</p></div>
    <div className="game-footer"><span>WHEEL / WASD <b>·</b> DRIVE</span><span> E <b>·</b> INTERACT</span><span>UUCC DIGITAL WORLD <b>·</b> 2026</span></div>
    {!started && <div className="start-screen"><div className="start-card"><div className="start-kicker"><i/> WELCOME TO UUCC WORLD</div><div className="start-logo">U<span>.</span></div><h2>A different way<br/>to discover <em>UUCC.</em></h2><p>This isn't a website you scroll through. It's a world you explore. Take the wheel and find your way around.</p><button className="start-button" onClick={()=>setStarted(true)}>START EXPLORING <span>↗</span></button><small>DESKTOP: SCROLL / WASD &nbsp; · &nbsp; MOBILE: SWIPE OR TOUCH CONTROLS</small></div></div>}
    {started && <div className="drive-controls"><div><DriveButton dir="left" setDrive={setDrive}>←</DriveButton><DriveButton dir="right" setDrive={setDrive}>→</DriveButton></div><div><DriveButton dir="forward" setDrive={setDrive}>↑</DriveButton><DriveButton dir="back" setDrive={setDrive}>↓</DriveButton></div></div>}
    {started && active && !panel && <button className="nearby-prompt" onClick={()=>openPanel(active.id)}><small>LOCATION DISCOVERED · {active.number}</small><strong>{active.name}</strong><span>PRESS E OR TAP TO ENTER ↗</span></button>}
    {mapOpen && <div className="map-panel"><div className="panel-top"><span>WORLD NAVIGATION</span><button onClick={()=>setMapOpen(false)}>×</button></div><h3>Choose your destination.</h3>{destinations.map(d=><button key={d.id} className="map-destination" onClick={()=>{setMapOpen(false);openPanel(d.id);}}><span>{d.number}</span><strong>{d.name}</strong><b>↗</b></button>)}</div>}
    {panel && data && <div className="content-overlay" role="dialog" aria-modal="true" aria-label={data.title}><div className="content-panel"><div className="panel-top"><span>{data.kicker}</span><button onClick={()=>setPanel("")} aria-label="Close">×</button></div><h2>{data.title}</h2><p className="panel-intro">{data.intro}</p><div className="panel-items">{data.items.map(([title,desc],i)=><article key={title}><span>0{i+1}</span><div><h3>{title}</h3><p>{desc}</p></div></article>)}</div>{data.note&&<p className="panel-note">{data.note}</p>}{panel==="contact"&&<a className="panel-cta" href="mailto:hello@uucc.org.np?subject=Project%20enquiry%20for%20UUCC">EMAIL THE UUCC TEAM ↗</a>}<div className="panel-bottom"><span>UUCC · UNIVERSAL UTILITY & COMPUTING COMPANY</span><button onClick={()=>setPanel("")}>RETURN TO WORLD ↗</button></div></div></div>}
    <a className="admin-link" href="https://admin.uucc.org.np/" target="_blank" rel="noreferrer">ADMIN ↗</a>
  </main>;
}
